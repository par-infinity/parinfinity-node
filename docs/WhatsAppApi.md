# WhatsAppApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**sendWhatsappMessage**](WhatsAppApi.md#sendwhatsappmessageoperation) | **POST** /whatsapp/send/ | Send a WhatsApp message |
| [**whatsappBusiness**](WhatsAppApi.md#whatsappbusiness) | **GET** /whatsapp/business/{business_id}/ | Get a WhatsApp business |
| [**whatsappBusinesses**](WhatsAppApi.md#whatsappbusinesses) | **GET** /whatsapp/business/ | List WhatsApp businesses |
| [**whatsappInteractive**](WhatsAppApi.md#whatsappinteractive) | **GET** /whatsapp/interactive/{interactive_id}/ | Get an interactive message |
| [**whatsappInteractives**](WhatsAppApi.md#whatsappinteractives) | **GET** /whatsapp/interactives/ | List interactive messages |
| [**whatsappMessageStatus**](WhatsAppApi.md#whatsappmessagestatus) | **GET** /whatsapp/status/ | Get the status of a WhatsApp message |
| [**whatsappNumber**](WhatsAppApi.md#whatsappnumber) | **GET** /whatsapp/number/{number_id}/ | Get a WhatsApp number |
| [**whatsappNumbers**](WhatsAppApi.md#whatsappnumbers) | **GET** /whatsapp/numbers/ | List WhatsApp numbers |
| [**whatsappTemplate**](WhatsAppApi.md#whatsapptemplate) | **GET** /whatsapp/template/{template_id}/ | Get a WhatsApp template |
| [**whatsappTemplates**](WhatsAppApi.md#whatsapptemplates) | **GET** /whatsapp/templates/ | List WhatsApp templates |



## sendWhatsappMessage

> SendWhatsappMessageResponse sendWhatsappMessage(sendWhatsappMessageRequest)

Send a WhatsApp message

Send one WhatsApp message from one of your WhatsApp numbers. The API key needs the **whatsapp** scope, and your main KYC must be completed.  What to send depends on &#x60;message_type&#x60;:  - &#x60;text&#x60;: &#x60;message&#x60;, and optionally &#x60;preview_url&#x60;. - &#x60;location&#x60;: &#x60;longitude&#x60; and &#x60;latitude&#x60;, and optionally &#x60;location_name&#x60; and &#x60;location_address&#x60;. - &#x60;image&#x60;, &#x60;video&#x60;, &#x60;document&#x60;, &#x60;audio&#x60;, &#x60;sticker&#x60;: &#x60;media_id&#x60; or &#x60;link&#x60;, and for a document optionally &#x60;filename&#x60;. - &#x60;template&#x60;: &#x60;template_id&#x60;, and what the template needs: &#x60;header_variable&#x60; (text header with a variable), &#x60;media_id&#x60; or &#x60;link&#x60; (image, video or document header) and optionally &#x60;filename&#x60; (document), &#x60;longitude&#x60; and &#x60;latitude&#x60; and optionally &#x60;location_name&#x60; and &#x60;location_address&#x60; (location header), &#x60;body_variables&#x60;, &#x60;url_variable&#x60; (button link with a variable). - &#x60;interactive&#x60;: &#x60;interactive_id&#x60;.  The answer is &#x60;200&#x60; also when WhatsApp refused the message: check &#x60;status&#x60; (&#x60;sent&#x60; or &#x60;failed&#x60;). A number that opted out of your WhatsApp messages, a country blocked in your WhatsApp rates, an account without active WhatsApp and a reached spending limit answer &#x60;403&#x60;. An unknown &#x60;from&#x60; number answers &#x60;405&#x60;. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { SendWhatsappMessageOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // SendWhatsappMessageRequest
    sendWhatsappMessageRequest: {"message_type":"text","from":"15551234567","to":"12025550123","message":"Hello"},
  } satisfies SendWhatsappMessageOperationRequest;

  try {
    const data = await api.sendWhatsappMessage(body);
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
| **sendWhatsappMessageRequest** | [SendWhatsappMessageRequest](SendWhatsappMessageRequest.md) |  | |

### Return type

[**SendWhatsappMessageResponse**](SendWhatsappMessageResponse.md)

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


## whatsappBusiness

> ListWhatsappBusinessesResponse whatsappBusiness(businessId)

Get a WhatsApp business

Returns one WhatsApp Business account, as a list with one entry. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; list. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappBusinessRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // string | `business_id` from **List WhatsApp businesses**
    businessId: businessId_example,
  } satisfies WhatsappBusinessRequest;

  try {
    const data = await api.whatsappBusiness(body);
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
| **businessId** | `string` | &#x60;business_id&#x60; from **List WhatsApp businesses** | [Defaults to `undefined`] |

### Return type

[**ListWhatsappBusinessesResponse**](ListWhatsappBusinessesResponse.md)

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


## whatsappBusinesses

> ListWhatsappBusinessesResponse whatsappBusinesses()

List WhatsApp businesses

Returns your WhatsApp Business accounts. The API key needs the **whatsapp** scope. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappBusinessesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  try {
    const data = await api.whatsappBusinesses();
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

[**ListWhatsappBusinessesResponse**](ListWhatsappBusinessesResponse.md)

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


## whatsappInteractive

> GetWhatsappInteractiveResponse whatsappInteractive(interactiveId)

Get an interactive message

Returns one interactive message with its content (&#x60;interactive&#x60;), as a list with one entry. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; list. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappInteractiveRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // string | `interactive_id` from **List interactive messages**
    interactiveId: interactiveId_example,
  } satisfies WhatsappInteractiveRequest;

  try {
    const data = await api.whatsappInteractive(body);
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
| **interactiveId** | `string` | &#x60;interactive_id&#x60; from **List interactive messages** | [Defaults to `undefined`] |

### Return type

[**GetWhatsappInteractiveResponse**](GetWhatsappInteractiveResponse.md)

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


## whatsappInteractives

> ListWhatsappInteractivesResponse whatsappInteractives()

List interactive messages

Returns your saved interactive messages, without their content. The API key needs the **whatsapp** scope. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappInteractivesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  try {
    const data = await api.whatsappInteractives();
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

[**ListWhatsappInteractivesResponse**](ListWhatsappInteractivesResponse.md)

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


## whatsappMessageStatus

> GetWhatsappMessageStatusResponse whatsappMessageStatus(messageId)

Get the status of a WhatsApp message

Returns one message, as a list with one entry. The API key needs the **whatsapp** or the **sms** scope. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappMessageStatusRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // string | `id` or `wa_id` from **Send a WhatsApp message**
    messageId: 0b7f2c3e-6a41-4c2d-9d55-2f1e8a7b9c10,
  } satisfies WhatsappMessageStatusRequest;

  try {
    const data = await api.whatsappMessageStatus(body);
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
| **messageId** | `string` | &#x60;id&#x60; or &#x60;wa_id&#x60; from **Send a WhatsApp message** | [Defaults to `undefined`] |

### Return type

[**GetWhatsappMessageStatusResponse**](GetWhatsappMessageStatusResponse.md)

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


## whatsappNumber

> ListWhatsappNumbersResponse whatsappNumber(numberId)

Get a WhatsApp number

Returns one WhatsApp number, as a list with one entry. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; list. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappNumberRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // string | `phone_number_id` from **List WhatsApp numbers**
    numberId: numberId_example,
  } satisfies WhatsappNumberRequest;

  try {
    const data = await api.whatsappNumber(body);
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
| **numberId** | `string` | &#x60;phone_number_id&#x60; from **List WhatsApp numbers** | [Defaults to `undefined`] |

### Return type

[**ListWhatsappNumbersResponse**](ListWhatsappNumbersResponse.md)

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


## whatsappNumbers

> ListWhatsappNumbersResponse whatsappNumbers()

List WhatsApp numbers

Returns your WhatsApp numbers. The API key needs the **whatsapp** scope. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappNumbersRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  try {
    const data = await api.whatsappNumbers();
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

[**ListWhatsappNumbersResponse**](ListWhatsappNumbersResponse.md)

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


## whatsappTemplate

> GetWhatsappTemplateResponse whatsappTemplate(templateId)

Get a WhatsApp template

Returns one template with its content (&#x60;components&#x60;), as a list with one entry. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; list. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappTemplateRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  const body = {
    // string | `template_id` from **List WhatsApp templates**
    templateId: templateId_example,
  } satisfies WhatsappTemplateRequest;

  try {
    const data = await api.whatsappTemplate(body);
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
| **templateId** | `string` | &#x60;template_id&#x60; from **List WhatsApp templates** | [Defaults to `undefined`] |

### Return type

[**GetWhatsappTemplateResponse**](GetWhatsappTemplateResponse.md)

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


## whatsappTemplates

> ListWhatsappTemplatesResponse whatsappTemplates()

List WhatsApp templates

Returns your WhatsApp message templates, without their content. The API key needs the **whatsapp** scope. 

### Example

```ts
import {
  Configuration,
  WhatsAppApi,
} from 'parinfinity';
import type { WhatsappTemplatesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new WhatsAppApi(config);

  try {
    const data = await api.whatsappTemplates();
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

[**ListWhatsappTemplatesResponse**](ListWhatsappTemplatesResponse.md)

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

