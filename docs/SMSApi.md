# SMSApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**send3CX**](SMSApi.md#send3cxoperation) | **POST** /sms/3cx/ | 3CX SMS provider |
| [**sendSMS**](SMSApi.md#sendsms) | **POST** /sms/send/ | Send a SMS |
| [**sendSMSBatch**](SMSApi.md#sendsmsbatch) | **POST** /sms/send/batch/ | Send Bulk SMS |
| [**smsStatus**](SMSApi.md#smsstatus) | **GET** /sms/status/ | SMS Status |



## send3CX

> Send3CXResponse send3CX(send3CXRequest)

3CX SMS provider

The SMS provider URL for 3CX. In 3CX add an SMS provider of type \&quot;generic\&quot; with the URL &#x60;https://api.par-infinity.com/api/v1/sms/3cx/&#x60; and your API key as the Bearer token. 3CX then sends your users\&#39; outgoing SMS here. To send SMS from your own systems, use **Send a SMS** (&#x60;/sms/send&#x60;).  - &#x60;from&#x60; must be one of your numbers whose SMS forwarding is **Webhook → 3CX webhook URL**. That number\&#39;s   incoming SMS go to the same 3CX URL. - The message goes out through your account\&#39;s **2-way SMS account**; billing is that SMS account\&#39;s. - Long text is sent as one concatenated SMS with one &#x60;id&#x60;: up to 765 GSM characters, or 335 when any character   is Unicode (UCS-2). Longer text is refused. MMS (&#x60;media_urls&#x60;, &#x60;subject&#x60;) is not supported. - Delivery reports (&#x60;message.sent&#x60;, &#x60;message.finalized&#x60;) are sent to the number\&#39;s 3CX webhook URL.  **Setup** 1. In 3CX add an SMS provider of type \&quot;generic\&quot;: URL &#x60;https://api.par-infinity.com/api/v1/sms/3cx/&#x60;, your API    key (with the &#x60;sms&#x60; scope) as the Bearer token. Copy the **webhook URL** 3CX shows for it. 2. In the portal open **Numbers**, edit the number\&#39;s settings: **Send SMS to** &#x3D; Webhook, target **3CX webhook    URL**, and paste that 3CX webhook URL (https). 3. In 3CX assign the number (E.164 with &#x60;+&#x60;, e.g. &#x60;+12025550100&#x60;) to the users or queues that send and receive SMS.  Numbers are always sent to 3CX as E.164 with &#x60;+&#x60;. 3CX keeps a separate chat per number format, so type destinations in 3CX with &#x60;+&#x60; (e.g. &#x60;+12025550123&#x60;) to keep replies in the same chat.  **Events POSTed to the 3CX webhook URL** (JSON, &#x60;User-Agent: telcos-webhook-sender/1&#x60;). &#x60;data.id&#x60; is stable, so a retried event has the same id. - &#x60;message.received&#x60;: an SMS received on the number (long SMS joined; &#x60;payload.parts&#x60; &#x3D; number of parts). - &#x60;message.sent&#x60;: the operator accepted your message (&#x60;payload.to[0].status&#x60; &#x3D; &#x60;sent&#x60;). - &#x60;message.finalized&#x60;: the final result, &#x60;payload.to[0].status&#x60; &#x3D; &#x60;delivered&#x60;, &#x60;delivery_failed&#x60; (receipt   UNDELIV, EXPIRED, REJECTD, DELETED or UNKNOWN) or &#x60;sending_failed&#x60; (refused when it was submitted).   Intermediate receipts (ENROUTE, ACCEPTD) are not sent.  &#x60;&#x60;&#x60;json {\&quot;data\&quot;: {\&quot;event_type\&quot;: \&quot;message.received\&quot;, \&quot;id\&quot;: \&quot;5f0c…\&quot;, \&quot;occurred_at\&quot;: \&quot;2026-12-18T10:15:02.000Z\&quot;,   \&quot;record_type\&quot;: \&quot;event\&quot;,   \&quot;payload\&quot;: {\&quot;id\&quot;: \&quot;0dedc2c0-…\&quot;, \&quot;direction\&quot;: \&quot;inbound\&quot;, \&quot;type\&quot;: \&quot;SMS\&quot;,     \&quot;from\&quot;: {\&quot;phone_number\&quot;: \&quot;+12025550123\&quot;}, \&quot;to\&quot;: [{\&quot;phone_number\&quot;: \&quot;+12025550100\&quot;}],     \&quot;text\&quot;: \&quot;Hello\&quot;, \&quot;received_at\&quot;: \&quot;2026-12-18T10:15:01.000Z\&quot;, \&quot;parts\&quot;: 1}},  \&quot;meta\&quot;: {}} &#x60;&#x60;&#x60; 

### Example

```ts
import {
  Configuration,
  SMSApi,
} from 'parinfinity';
import type { Send3CXOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new SMSApi(config);

  const body = {
    // Send3CXRequest
    send3CXRequest: ...,
  } satisfies Send3CXOperationRequest;

  try {
    const data = await api.send3CX(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **send3CXRequest** | [Send3CXRequest](Send3CXRequest.md) |  | |

### Return type

[**Send3CXResponse**](Send3CXResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Accepted. &#x60;id&#x60; is the message ID used in the delivery reports. |  -  |
| **400** | Invalid &#x60;from&#x60; / &#x60;to&#x60; (E.164 expected), empty or too long text, or MMS fields. |  -  |
| **401** | Unauthorized |  -  |
| **403** | Scope not allowed, the number is not forwarded to 3CX, or the destination opted out. |  -  |
| **429** | Too many messages per second for your SMS account; try again. |  -  |
| **404** | The account has no 2-way SMS account. |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Not sent: &#x60;Could Not send the Message&#x60; when there is no route for the destination on your SMS account, or &#x60;Could not process your request&#x60;. Details are in the SMS report.  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendSMS

> SmsSendResponse sendSMS(smsSend)

Send a SMS

Send an SMS to any number in the world.  **Encoding:** GSM 03.38 text is sent as is. Any other character (for example Arabic, Hindi or emoji) sends the whole message as Unicode (UCS-2), so a part holds fewer characters.  **Sender ID by country:** you can save a sender ID per country in the portal (**SMS → Sender IDs**). It is used when &#x60;from&#x60; is left out; if none is saved for the country of the number, the answer is &#x60;422&#x60;.  **Long messages:** a long message is delivered as one joined SMS and charged per part: over 160 GSM characters, each part holds 153; over 70 Unicode characters, each part holds 67. For a message longer than 159 characters &#x60;origination_message_id&#x60; is a list with one ID per joined SMS (each has up to 5 parts). If only some of them could be sent, the answer is an error with the IDs already sent in &#x60;origination_message_id&#x60;.  &#x60;pe_id&#x60; and &#x60;template_id&#x60; are optional. Send them together; they are passed to the operator with the message. PAR Infinity does not offer domestic SMS service in India.  **Delivery reports:** if the SMS account (&#x60;bind_name&#x60;) has an **HTTP DLR URL**, an &#x60;sms_status&#x60; event is POSTed there for this message: &#x60;sent&#x60; when the operator accepts it, then &#x60;delivered&#x60; or &#x60;failed&#x60;. &#x60;message_id&#x60; in the event is the &#x60;origination_message_id&#x60; of this response. Set the URL and its auth token on the SMS account (**HTTP DLR URL**, **HTTP DLR auth**). See **Webhooks → sms_status**. 

### Example

```ts
import {
  Configuration,
  SMSApi,
} from 'parinfinity';
import type { SendSMSRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new SMSApi(config);

  const body = {
    // SmsSend
    smsSend: {"from":"12345","to":"12025550123","message":"This is a test message","bind_name":"bind1"},
  } satisfies SendSMSRequest;

  try {
    const data = await api.sendSMS(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **smsSend** | [SmsSend](SmsSend.md) |  | |

### Return type

[**SmsSendResponse**](SmsSendResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendSMSBatch

> SmsSendResponseBatch sendSMSBatch(smsSendBatch)

Send Bulk SMS

Send an SMS to multiple numbers. The messages are queued and sent at the SMS account\&#39;s throughput; the response returns a &#x60;batch_id&#x60;.  **Sender ID by country:** you can save a sender ID per country in the portal (**SMS → Sender IDs**). Send &#x60;sender_by_country: true&#x60; to use them, with &#x60;from&#x60; for the other countries. Without &#x60;from&#x60;, every number needs a saved sender ID, else the answer is &#x60;422&#x60; and nothing is sent.  &#x60;pe_id&#x60; and &#x60;template_id&#x60; are optional. Send them together; they are sent with every message. PAR Infinity does not offer domestic SMS service in India.  **Delivery reports:** if the SMS account (&#x60;bind_name&#x60;) has an **HTTP DLR URL**, &#x60;sms_status&#x60; events are POSTed there with this &#x60;batch_id&#x60;, &#x60;campaign_name&#x60; and the number (&#x60;to&#x60;): one &#x60;sent&#x60; or &#x60;failed&#x60; per number when it is submitted, then &#x60;delivered&#x60; or &#x60;failed&#x60; for each message part (&#x60;part&#x60; of &#x60;parts&#x60;; a long message has one event per part). See **Webhooks → sms_status**. 

### Example

```ts
import {
  Configuration,
  SMSApi,
} from 'parinfinity';
import type { SendSMSBatchRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new SMSApi(config);

  const body = {
    // SmsSendBatch
    smsSendBatch: {"from":"12345","phone_numbers":["12025550123","12025550124"],"message":"This is a test message","bind_name":"bind1","campaign_name":"Test Campaign"},
  } satisfies SendSMSBatchRequest;

  try {
    const data = await api.sendSMSBatch(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **smsSendBatch** | [SmsSendBatch](SmsSendBatch.md) |  | |

### Return type

[**SmsSendResponseBatch**](SmsSendResponseBatch.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## smsStatus

> SmsStatusResponse smsStatus(messageId, date)

SMS Status

The delivery status of messages you sent, by the &#x60;origination_message_id&#x60; that &#x60;POST /sms/send&#x60; returned (a long message returns a list, one ID per joined SMS of up to 5 parts). Up to 10 IDs per request, all sent on the same UTC day given in &#x60;date&#x60;. IDs not found for your account on that day are listed in &#x60;not_found&#x60; (a message can take a few seconds to appear). 

### Example

```ts
import {
  Configuration,
  SMSApi,
} from 'parinfinity';
import type { SmsStatusRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new SMSApi(config);

  const body = {
    // string | One message ID, or up to 10 separated by commas.
    messageId: a1b2c3d4-e5f6-7890-abcd-ef1234567890,
    // string | The UTC day the message was sent, DD-MM-YYYY.
    date: 06-12-2026,
  } satisfies SmsStatusRequest;

  try {
    const data = await api.smsStatus(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **messageId** | `string` | One message ID, or up to 10 separated by commas. | [Defaults to `undefined`] |
| **date** | `string` | The UTC day the message was sent, DD-MM-YYYY. | [Defaults to `undefined`] |

### Return type

[**SmsStatusResponse**](SmsStatusResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

