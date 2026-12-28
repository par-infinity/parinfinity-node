# RCSApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**listRcsAgents**](RCSApi.md#listrcsagents) | **GET** /rcs/agents/ | List your RCS agents |
| [**listRcsTemplates**](RCSApi.md#listrcstemplates) | **GET** /rcs/templates/ | List your RCS templates |
| [**rcsCapabilities**](RCSApi.md#rcscapabilities) | **GET** /rcs/capabilities/ | Check if a number can receive RCS |
| [**rcsMessageStatus**](RCSApi.md#rcsmessagestatus) | **GET** /rcs/status/ | Get the status of an RCS message |
| [**revokeRcsMessage**](RCSApi.md#revokercsmessageoperation) | **POST** /rcs/revoke/ | Take back an RCS message |
| [**sendRcsMessage**](RCSApi.md#sendrcsmessageoperation) | **POST** /rcs/send/ | Send an RCS message |



## listRcsAgents

> ListRcsAgentsResponse listRcsAgents()

List your RCS agents

The API key needs the **rcs** scope and RCS must be active on your account. 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { ListRcsAgentsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  try {
    const data = await api.listRcsAgents();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**ListRcsAgentsResponse**](ListRcsAgentsResponse.md)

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
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listRcsTemplates

> ListRcsTemplatesResponse listRcsTemplates()

List your RCS templates

The API key needs the **rcs** scope and RCS must be active on your account. 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { ListRcsTemplatesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  try {
    const data = await api.listRcsTemplates();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**ListRcsTemplatesResponse**](ListRcsTemplatesResponse.md)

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
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## rcsCapabilities

> RcsCapabilitiesResponse rcsCapabilities(from, to)

Check if a number can receive RCS

The API key needs the **rcs** scope and RCS must be active on your account.  &#x60;reachable&#x60; is &#x60;false&#x60; when the phone has no RCS, or when your agent is not launched on its network. &#x60;features&#x60; lists what the phone supports. 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { RcsCapabilitiesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  const body = {
    // string | Agent ID
    from: my-agent,
    // string | Number in international format
    to: 12025550123,
  } satisfies RcsCapabilitiesRequest;

  try {
    const data = await api.rcsCapabilities(body);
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
| **from** | `string` | Agent ID | [Defaults to `undefined`] |
| **to** | `string` | Number in international format | [Defaults to `undefined`] |

### Return type

[**RcsCapabilitiesResponse**](RcsCapabilitiesResponse.md)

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
| **502** | Bad Gateway |  -  |
| **503** | Service Unavailable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## rcsMessageStatus

> RcsMessageStatusResponse rcsMessageStatus(messageId)

Get the status of an RCS message

The API key needs the **rcs** scope and RCS must be active on your account.  &#x60;status&#x60; is &#x60;queued&#x60;, &#x60;sent&#x60;, &#x60;delivered&#x60;, &#x60;read&#x60;, &#x60;failed&#x60;, &#x60;revoked&#x60;, or &#x60;expired&#x60; (its &#x60;ttl&#x60; ended before it was delivered). 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { RcsMessageStatusRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  const body = {
    // string | `id` from **Send an RCS message**
    messageId: 0b7f2c3e-6a41-4c2d-9d55-2f1e8a7b9c10,
  } satisfies RcsMessageStatusRequest;

  try {
    const data = await api.rcsMessageStatus(body);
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
| **messageId** | `string` | &#x60;id&#x60; from **Send an RCS message** | [Defaults to `undefined`] |

### Return type

[**RcsMessageStatusResponse**](RcsMessageStatusResponse.md)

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
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## revokeRcsMessage

> RevokeRcsMessageResponse revokeRcsMessage(revokeRcsMessageRequest)

Take back an RCS message

The API key needs the **rcs** scope and RCS must be active on your account.  Works while the message is &#x60;sent&#x60; and not delivered yet. &#x60;revoked&#x60; is &#x60;false&#x60; when it was too late. 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { RevokeRcsMessageOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  const body = {
    // RevokeRcsMessageRequest
    revokeRcsMessageRequest: {"message_id":"0b7f2c3e-6a41-4c2d-9d55-2f1e8a7b9c10"},
  } satisfies RevokeRcsMessageOperationRequest;

  try {
    const data = await api.revokeRcsMessage(body);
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
| **revokeRcsMessageRequest** | [RevokeRcsMessageRequest](RevokeRcsMessageRequest.md) |  | |

### Return type

[**RevokeRcsMessageResponse**](RevokeRcsMessageResponse.md)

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
| **502** | Bad Gateway |  -  |
| **503** | Service Unavailable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendRcsMessage

> SendRcsMessageResponse sendRcsMessage(sendRcsMessageRequest)

Send an RCS message

The API key needs the **rcs** scope and RCS must be active on your account. Your main KYC must be completed.  What to send depends on &#x60;message_type&#x60;:  - &#x60;text&#x60;: &#x60;message&#x60; (up to 3072 characters). - &#x60;file&#x60;: &#x60;media_id&#x60; (from **Media**) or &#x60;link&#x60;, and optionally &#x60;thumbnail&#x60;. Links must be public and must not redirect. - &#x60;card&#x60;: &#x60;card&#x60;, one rich card. - &#x60;carousel&#x60;: &#x60;cards&#x60;, 2 to 10 rich cards, and optionally &#x60;card_width&#x60;. - &#x60;template&#x60;: &#x60;template_id&#x60; and its &#x60;variables&#x60;. Templates are made on **RCS → Templates**.  &#x60;suggestions&#x60; adds up to 11 buttons below the message (reply, open a link, call, show or share a location, calendar event, copy text). A card has up to 4 of its own.  The answer is &#x60;200&#x60; also when Google refused the message: check &#x60;status&#x60; (&#x60;sent&#x60; or &#x60;failed&#x60;). &#x60;error_code&#x60; &#x60;404&#x60; means that the number cannot be reached by RCS with this agent: send it another way, for example by SMS. &#x60;503&#x60; in &#x60;error_code&#x60; means Google was busy and did not take the message.  A message is charged when it is delivered: the text rate of your RCS rate plan for &#x60;text&#x60;, the rich rate for everything else. If RCS is blocked in your rate plan, the answer is &#x60;403&#x60;.  A number on your opt-out list for RCS answers &#x60;403&#x60;. After a user taps **Unsubscribe** in Google Messages, only messages with &#x60;traffic_type&#x60; &#x60;authentication&#x60;, &#x60;service_request&#x60; or &#x60;acknowledgement&#x60; can be sent to them. 

### Example

```ts
import {
  Configuration,
  RCSApi,
} from 'parinfinity';
import type { SendRcsMessageOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new RCSApi(config);

  const body = {
    // SendRcsMessageRequest
    sendRcsMessageRequest: {"from":"my-agent","to":"12025550123","message_type":"text","traffic_type":"transaction","message":"Your order has been shipped"},
  } satisfies SendRcsMessageOperationRequest;

  try {
    const data = await api.sendRcsMessage(body);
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
| **sendRcsMessageRequest** | [SendRcsMessageRequest](SendRcsMessageRequest.md) |  | |

### Return type

[**SendRcsMessageResponse**](SendRcsMessageResponse.md)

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
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

