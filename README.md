# PAR Infinity Node.js SDK

For Node.js 18 or newer, with TypeScript types.

[SDK page](https://par-infinity.com/developers/sdks/) | [API reference](https://par-infinity.com/developers/api/)

## Install

```bash
npm install parinfinity
```

## Use

```js
const { Client, ApiError, ResultUnknown, verifyWebhook } = require('parinfinity'); // or import

const client = new Client(process.env.PARINFINITY_API_KEY); // portal: System > API Keys

const sent = await client.sendSms({ to: '12025550123', message: 'Hello', bindName: 'my-sms-account' });
console.log(sent.originationMessageId); // a list for messages over 159 characters

const orders = await client.numbers.inboundOrders({ pageNumber: 1, pageSize: 50 });
```

Areas: `sms`, `account`, `numbers`, `voice`, `email`, `whatsapp`, `rcs`, `media`, `flow`, `ai`.

Errors: `ApiError` (`status`, `reason`), `NotFoundError`, `ConnectionFailed`, `ResultUnknown`, `InvalidSignature`.

Webhooks: `verifyWebhook(secret, request.headers, rawBody)` with the raw body, before parsing JSON.

## Good to know

- **Errors after a timeout:** "result unknown" means the request was sent but no answer came. It may have been processed: check before repeating a send, a call or an order, or you can be charged twice. "Connection failed" means it was never sent, so trying again is safe.
- **Rate limit:** on 429 the SDK waits as long as the API says and tries again, up to 3 times. It repeats nothing else that was sent.
- **Unknown IDs** give a 404 error.
- **Response signatures** are checked automatically.
- **Webhooks** can arrive more than once: ignore an `event_id` you already processed.
- Keep the API key on your server, never in an app or web page.

`bind_name` / `bindName` is the name of your SMS account in the portal. Every method is described in [docs](docs).

## AI

- Do not set `stream`, and do not use the plain text format for transcriptions: the SDK reads JSON answers only. The call raises an error after the API did the work, so it can be charged. To stream, use a library made for OpenAI with the base URL `https://api.par-infinity.com/api/v1/ai/openai`.
- An answer can take longer than the usual 30 seconds: set `timeout` (milliseconds) when you make the client.

## Changed in 0.2.0

- New: RCS messages, and the AI endpoints in the OpenAI format.
- `idempotencyKey` of AI requests is optional now. The content of a chat message can be text or a list of parts.

## License

MIT, see [LICENSE](LICENSE).
