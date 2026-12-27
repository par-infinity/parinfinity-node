/** Handwritten client on top of the generated code; not changed by regenerating. For servers only: never ship the API key to a browser. */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { AIApi, AccountApi, EmailApi, FlowApi, MediaApi, NumbersApi, RCSApi, SMSApi, VoiceApi, WhatsAppApi } from './apis/index.js';
import type { Balance, SmsSend, SmsSendResponse } from './models/index.js';
import { Configuration } from './runtime.js';

export const DEFAULT_HOST = 'https://api.par-infinity.com/api/v1';
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
/** Errors raised before anything was sent. */
const NOT_SENT = ['ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN', 'EHOSTUNREACH', 'ENETUNREACH', 'UND_ERR_CONNECT_TIMEOUT'];
/** GET paths for one item. The API answers an unknown ID with 200 and empty `data`. */
const SINGLE_ITEM = new RegExp(
    '/(?:kyc/(?!types/|documents/)[^/]+' +
    '|inbound/(?:countries|destinations|packages|orders|numbers|trunks)/[^/]+' +
    '|whatsapp/(?:business|number|template|interactive)/[^/]+)/$');

/** The API refused the request. `reason` says why. */
export class ApiError extends Error {
    constructor(readonly status: number, readonly reason: string, readonly body: string) {
        super(`${status}: ${reason}`);
        this.name = new.target.name;
    }
}
/** No item has this ID. */
export class NotFoundError extends ApiError {}
/** The API could not be reached. The request was not sent, so it is safe to try again. */
export class ConnectionFailed extends Error {
    constructor(message: string, readonly cause?: unknown) { super(message); this.name = 'ConnectionFailed'; }
}
/**
 * The connection broke or timed out after the request was sent: the API may have processed it. Check before
 * repeating a send, a call or an order, or you can be charged twice.
 */
export class ResultUnknown extends Error {
    constructor(message: string, readonly cause?: unknown) { super(message); this.name = 'ResultUnknown'; }
}
/** X-Signature-SHA256 does not match the response. */
export class InvalidSignature extends Error {
    constructor() { super('The response signature is wrong: the response was changed on the way.'); this.name = 'InvalidSignature'; }
}

export interface ClientOptions {
    host?: string;
    /** Milliseconds per request. Default 30000. */
    timeout?: number;
    /** Retries after 429 only. Default 3. */
    maxRetries?: number;
    /** Longest wait for the rate limit in milliseconds; a longer one is raised as an ApiError. Default 60000. */
    maxWait?: number;
}

/** All API areas with one API key (portal: System > API Keys). */
export class Client {
    readonly sms: SMSApi;
    readonly account: AccountApi;
    readonly numbers: NumbersApi;
    readonly voice: VoiceApi;
    readonly email: EmailApi;
    readonly whatsapp: WhatsAppApi;
    readonly rcs: RCSApi;
    readonly media: MediaApi;
    readonly flow: FlowApi;
    readonly ai: AIApi;

    constructor(apiKey: string, options: ClientOptions = {}) {
        const key = (apiKey ?? '').trim();
        if (!key) throw new TypeError('apiKey is required');
        const host = (options.host ?? DEFAULT_HOST).replace(/\/+$/, '');
        const url = new URL(host);
        if (url.protocol !== 'https:' && !LOCAL_HOSTS.includes(url.hostname)) {
            throw new TypeError('host must start with https://, or the API key would be sent unencrypted');
        }
        const configuration = new Configuration({
            basePath: host,
            apiKey: key,
            headers: { 'User-Agent': 'parinfinity-node/0.2.0' },
            fetchApi: transport(key, options.timeout ?? 30000, options.maxRetries ?? 3, options.maxWait ?? 60000),
            middleware: [{ onError: async ({ error }) => { throw error; } }],  // our errors, not wrapped in FetchError
        });
        this.sms = new SMSApi(configuration);
        this.account = new AccountApi(configuration);
        this.numbers = new NumbersApi(configuration);
        this.voice = new VoiceApi(configuration);
        this.email = new EmailApi(configuration);
        this.whatsapp = new WhatsAppApi(configuration);
        this.rcs = new RCSApi(configuration);
        this.media = new MediaApi(configuration);
        this.flow = new FlowApi(configuration);
        this.ai = new AIApi(configuration);
    }

    /** Send one SMS. `bindName` is your SMS account; without `from` the saved sender ID is used. */
    sendSms(message: SmsSend): Promise<SmsSendResponse> {
        return this.sms.sendSMS({ smsSend: message });
    }

    /** Balance, overdraft and currency of the account. */
    balance(): Promise<Balance> {
        return this.account.clientBalance();
    }
}

function transport(key: string, timeout: number, maxRetries: number, maxWait: number) {
    return async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
        for (let attempt = 0; ; attempt++) {
            let response: Response;
            let content: Buffer;
            try {
                response = await fetch(input, { ...init, redirect: 'manual', signal: AbortSignal.timeout(timeout) });
                content = Buffer.from(await response.arrayBuffer());
            } catch (e: any) {
                const code = e?.cause?.code ?? e?.cause?.errors?.[0]?.code;
                if (NOT_SENT.includes(code)) throw new ConnectionFailed(`Could not connect to the API (${code})`, e);
                throw new ResultUnknown(`No complete answer from the API (${code ?? e?.name}). The request may have been processed.`, e);
            }
            // The API sends 429 before it processes anything, so a retry never repeats a send.
            if (response.status === 429 && attempt < maxRetries) {
                const reset = Number(response.headers.get('X-RateLimit-Reset'));
                const wait = (reset > 0 ? reset : 2 ** attempt) * 1000;
                if (wait <= maxWait) {
                    await new Promise((done) => setTimeout(done, wait));
                    continue;
                }
            }
            // Not every answer is signed: refused keys and streamed recordings are not.
            const signature = response.headers.get('X-Signature-SHA256');
            if (signature) {
                const expected = Buffer.from(createHmac('sha256', key).update(content).digest('hex'));
                const sent = Buffer.from(signature.trim().toLowerCase());
                if (sent.length !== expected.length || !timingSafeEqual(sent, expected)) throw new InvalidSignature();
            }
            if (!response.ok) throw apiError(response.status, content.toString());
            if ((init?.method ?? 'GET') === 'GET' && response.status === 200 && SINGLE_ITEM.test(new URL(String(input)).pathname)) {
                const data = parse(content.toString())?.data;
                if (data !== undefined && (data === null || Object.keys(data).length === 0)) {
                    throw new NotFoundError(404, 'No item has this ID', content.toString());
                }
            }
            return new Response(new Uint8Array(content), { status: response.status, headers: response.headers });
        }
    };
}

function apiError(status: number, body: string): ApiError {
    const reason = parse(body)?.error?.reason ?? parse(body)?.error?.message ?? 'The API answered with an error';
    return status === 404 ? new NotFoundError(status, reason, body) : new ApiError(status, reason, body);
}

function parse(text: string): any {
    try { return JSON.parse(text); } catch { return undefined; }
}
