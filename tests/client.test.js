const test = require('node:test');
const assert = require('node:assert/strict');
const { createHmac } = require('node:crypto');
const net = require('node:net');
const sdk = require('../dist/index.js');

const API = process.env.FAKE_API || 'http://127.0.0.1:8099';
const run = 'node' + Date.now();
const make = (scenario, options) => new sdk.Client('test-key', { host: `${API}/${run}/${scenario}/api/v1`, ...options });
const calls = async (scenario) => (await fetch(`${API}/${run}/${scenario}/_calls`)).json();
const sms = { to: '12025550123', message: 'Hi', bindName: 'b', from: '12345' };
const camel = (s) => s.replace(/[-_](\w)/g, (_, c) => c.toUpperCase()).replace(/^\w/, (c) => c.toLowerCase());
const upper = (s) => s[0].toUpperCase() + s.slice(1);

test('sends the documented request', async () => {
    const sent = await make('reused-drop').sendSms(sms);
    assert.equal(sent.originationMessageId, 'acba1293an');
    const [c] = await calls('reused-drop');
    assert.deepEqual([c.method, c.path, c.auth, c.agent], ['POST', '/api/v1/sms/send/', 'test-key', 'parinfinity-node/0.2.0']);
    assert.deepEqual(JSON.parse(c.body), { from: '12345', to: '12025550123', message: 'Hi', bind_name: 'b' });
});

test('every endpoint', async (t) => {
    const client = make('ok');
    const areas = [client.sms, client.account, client.numbers, client.voice, client.email, client.whatsapp, client.rcs, client.media, client.flow, client.ai];
    const ops = await (await fetch(API + '/_ops')).json();
    assert.equal(ops.length, 61);
    for (const op of ops) await t.test(op.id, async () => {
        const area = areas.find((a) => typeof a[op.id] === 'function');
        assert.ok(area, 'no SDK method');
        const args = {};
        for (const p of op.params) args[camel(p.name)] = p.value;
        if (op.schema) args[op.schema === 'ExecuteFlowRequest' ? 'requestBody' : camel(op.schema)] = op.schema === 'ExecuteFlowRequest' ? op.body : sdk[upper(op.schema) + 'FromJSON'](op.body);
        for (const f of op.form || []) args[camel(f.name)] = f.file ? new Blob(['file-content']) : f.value;
        const result = await area[op.id](args);
        if (op.answer) for (const [k, v] of Object.entries(op.answer)) if (v !== null) assert.notEqual(result[camel(k)] ?? result[k], undefined, k);
    });
});

test('429 is retried after the given wait', async () => {
    assert.equal((await make('limited').sendSms(sms)).status, 'ok');
    assert.equal((await calls('limited')).length, 2);
});
test('an upload is repeated whole after 429', async () => {
    const c = new sdk.Client('test-key', { host: `${API}/${run}u/limited/api/v1` });
    await c.ai.createTranscription({ idempotencyKey: 'order-1042-summary', file: new Blob(['file-content']), model: 'your-model' });
});
test('429 gives up', async () => {
    await assert.rejects(make('limited-always', { maxRetries: 1 }).sendSms(sms), (e) => e instanceof sdk.ApiError && e.status === 429);
    await assert.rejects(make('limited-long').sendSms(sms), { status: 429 });
    assert.deepEqual([(await calls('limited-always')).length, (await calls('limited-long')).length], [2, 1]);
});
for (const s of ['slow', 'drop']) test(`never repeats a send: ${s}`, async () => {
    await assert.rejects(make(s, { timeout: 700 }).sendSms(sms), sdk.ResultUnknown);
    assert.equal((await calls(s)).length, 1);
});
test('never repeats a send on a reused connection', async () => {
    const client = new sdk.Client('test-key', { host: `${API}/${run}b/reused-drop/api/v1` });
    await client.sendSms(sms);
    await assert.rejects(client.sendSms(sms), sdk.ResultUnknown);
    assert.equal((await (await fetch(`${API}/${run}b/reused-drop/_calls`)).json()).length, 2);
});
test('errors', async () => {
    await assert.rejects(make('e500').sendSms(sms), { status: 500 });
    assert.equal((await calls('e500')).length, 1);
    await assert.rejects(make('e401').balance(), (e) => e.status === 401 && e.reason === 'Invalid token' && !JSON.stringify([e.message, e.body]).includes('test-key'));
    await assert.rejects(make('bad-signature').balance(), sdk.InvalidSignature);
    await assert.rejects(make('redirect').balance(), { status: 302 });
    assert.equal((await calls('stolen')).length, 0);
});
test('no connection', async () => {
    const s = net.createServer(); await new Promise((r) => s.listen(0, '127.0.0.1', r));
    const { port } = s.address(); await new Promise((r) => s.close(r));
    await assert.rejects(new sdk.Client('k', { host: `http://127.0.0.1:${port}` }).balance(), sdk.ConnectionFailed);
});
test('unknown IDs are not found, empty lists are fine', async () => {
    const c = make('empty');
    await assert.rejects(c.numbers.inboundOrder({ orderId: 'x' }), sdk.NotFoundError);
    await assert.rejects(c.whatsapp.whatsappTemplate({ templateId: 'x' }), sdk.NotFoundError);
    assert.deepEqual((await c.numbers.inboundOrders()).data, []);
    assert.deepEqual((await c.account.kycTypes()).data, []);
});
test('trunk update sends only what was set', async () => {
    const n = make('update').numbers;
    await n.inboundTrunkUpdate({ trunkId: 't', updateInboundTrunkRequest: { label: 'New' } });
    await n.inboundTrunkUpdate({ trunkId: 't', updateInboundTrunkRequest: { strip: 0, prefix: '' } });
    assert.deepEqual((await calls('update')).map((c) => JSON.parse(c.body)), [{ label: 'New' }, { strip: 0, prefix: '' }]);
});
test('recording keeps its bytes', async () => {
    const file = await make('recording').voice.getCallRecording({ callId: 'call-123' });
    assert.deepEqual([...new Uint8Array(await new Response(file.blob ?? file).arrayBuffer())], [73, 68, 51, 0, 255, 13, 10]);
});
test('settings', () => {
    assert.throws(() => new sdk.Client(' ')); assert.throws(() => new sdk.Client('k', { host: 'http://api.par-infinity.com/api/v1' }));
});
test('webhook', () => {
    const body = '{"event_id":"1"}', now = Math.floor(Date.now() / 1000);
    const h = (ts) => ({ 'x-webhook-timestamp': String(ts), 'X-Webhook-Signature': 'sha256=' + createHmac('sha256', 's').update(`${ts}.${body}`).digest('hex') });
    assert.ok(sdk.verifyWebhook('s', h(now), body)); assert.ok(sdk.verifyWebhook('s', new Headers(h(now)), Buffer.from(body)));
    for (const [secret, headers, b] of [['x', h(now), body], ['s', h(now), body + ' '], ['s', h(now - 400), body], ['s', {}, body]]) assert.ok(!sdk.verifyWebhook(secret, headers, b));
});
test('chat: text, images and AI errors', async () => {
    const chat = (scenario, content, more) => make(scenario).ai.createOpenAIChatCompletion({ openAIChatRequest: { model: 'm', messages: [{ role: 'user', content }], ...more } });
    await chat('chat', 'Hello');
    await chat('chat', [{ type: 'text', text: 'What is this?' }, { type: 'image_url', imageUrl: { url: 'https://example.com/a.png' } }]);
    assert.deepEqual((await calls('chat')).map((c) => JSON.parse(c.body).messages[0].content), ['Hello', [{"type": "text", "text": "What is this?"}, {"type": "image_url", "image_url": {"url": "https://example.com/a.png"}}]]);
    await assert.rejects(chat('ai-error', 'Hello'), { status: 404, reason: 'This model does not exist' });
    // The README says that these do not work. When this fails, they do: change the README.
    const messages = [{ role: 'user', content: 'Hello' }];
    await assert.rejects(make('stream').ai.createOpenAIChatCompletion({ openAIChatRequest: { model: 'm', stream: true, messages } }));
    await assert.rejects(make('stream').ai.createChatCompletion({ chatCompletionRequest: { model: 'm', stream: true, messages } }));
    await assert.rejects(make('text').ai.createOpenAITranscription({ file: new Blob(['x']), model: 'm', responseFormat: 'text' }));
});
