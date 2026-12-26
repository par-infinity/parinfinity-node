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

Areas: `sms`, `account`, `numbers`, `voice`, `email`, `whatsapp`, `media`, `flow`, `ai`.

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

## License

MIT, see [LICENSE](LICENSE).
