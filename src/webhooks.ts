/** Handwritten; not changed by regenerating. */
import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * True when a webhook request really comes from PAR Infinity and is at most `tolerance` seconds old.
 *
 * `rawBody` is the body as received, before parsing JSON. Events can arrive more than once: ignore an `event_id`
 * you already processed.
 */
export function verifyWebhook(
    secret: string,
    headers: Headers | Record<string, string | string[] | undefined>,
    rawBody: string | Uint8Array,
    tolerance = 300,
): boolean {
    if (!secret) throw new TypeError('secret is required');
    const found: Record<string, string> = {};
    const entries: Iterable<[string, unknown]> = headers instanceof Headers ? headers.entries() : Object.entries(headers);
    for (const [name, value] of entries) found[name.toLowerCase()] = String(value);
    const timestamp = found['x-webhook-timestamp'] ?? '';
    const signature = found['x-webhook-signature'] ?? '';
    if (!/^[0-9]+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > tolerance) return false;
    const expected = Buffer.from('sha256=' + createHmac('sha256', secret).update(timestamp + '.').update(rawBody).digest('hex'));
    const sent = Buffer.from(signature);
    return sent.length === expected.length && timingSafeEqual(sent, expected);
}
