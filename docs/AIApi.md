# AIApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createChatCompletion**](AIApi.md#createchatcompletion) | **POST** /ai/chat/completions/ | Chat completion |
| [**createTranscription**](AIApi.md#createtranscription) | **POST** /ai/audio/transcriptions/ | Transcribe audio |
| [**getAIRequest**](AIApi.md#getairequest) | **GET** /ai/requests/{request_id}/ | Get an AI request |



## createChatCompletion

> AIRequest createChatCompletion(idempotencyKey, chatCompletionRequest)

Chat completion

Send a conversation to a model and get its answer. The answer is in &#x60;result&#x60;.  Tools are never run by us: when the model wants one, &#x60;result&#x60; has the tool call for you to run. Streaming is not available: leave &#x60;stream&#x60; out. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { CreateChatCompletionRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // string | 8 to 128 characters, different for each new request.
    idempotencyKey: order-1042-summary,
    // ChatCompletionRequest
    chatCompletionRequest: ...,
  } satisfies CreateChatCompletionRequest;

  try {
    const data = await api.createChatCompletion(body);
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
| **idempotencyKey** | `string` | 8 to 128 characters, different for each new request. | [Defaults to `undefined`] |
| **chatCompletionRequest** | [ChatCompletionRequest](ChatCompletionRequest.md) |  | |

### Return type

[**AIRequest**](AIRequest.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Completed |  -  |
| **202** | Not finished yet, or the charge is still being settled; ask again with **Get an AI request** |  -  |
| **400** | The request is not valid |  -  |
| **401** | Missing or invalid API key |  -  |
| **402** | Balance not available |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **405** | Method Not Allowed |  -  |
| **409** | The Idempotency-Key was used for a different request, or the account changed meanwhile; try again |  -  |
| **413** | The request is too large |  -  |
| **415** | Unsupported Media Type |  -  |
| **429** | A limit of your account or API key was reached |  -  |
| **501** | Streaming is not available |  -  |
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createTranscription

> AIRequest createTranscription(idempotencyKey, file, model, extraArgs, async)

Transcribe audio

Turn an audio file into text. By default the file is queued and the answer is &#x60;202&#x60;: ask for the result with **Get an AI request**. With &#x60;async&#x60; &#x3D; &#x60;false&#x60; the answer has the result. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { CreateTranscriptionRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // string | 8 to 128 characters, different for each new request.
    idempotencyKey: order-1042-summary,
    // Blob | The audio file. Size and length are limited by your account.
    file: BINARY_DATA_HERE,
    // string | A model enabled for your account.
    model: model_example,
    // string | Optional JSON text with `language`, `prompt` or `temperature`. (optional)
    extraArgs: extraArgs_example,
    // string | `false`: wait for the result. (optional)
    async: async_example,
  } satisfies CreateTranscriptionRequest;

  try {
    const data = await api.createTranscription(body);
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
| **idempotencyKey** | `string` | 8 to 128 characters, different for each new request. | [Defaults to `undefined`] |
| **file** | `Blob` | The audio file. Size and length are limited by your account. | [Defaults to `undefined`] |
| **model** | `string` | A model enabled for your account. | [Defaults to `undefined`] |
| **extraArgs** | `string` | Optional JSON text with &#x60;language&#x60;, &#x60;prompt&#x60; or &#x60;temperature&#x60;. | [Optional] [Defaults to `undefined`] |
| **async** | `true`, `false` | &#x60;false&#x60;: wait for the result. | [Optional] [Defaults to `&#39;true&#39;`] [Enum: true, false] |

### Return type

[**AIRequest**](AIRequest.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Completed |  -  |
| **202** | Not finished yet, or the charge is still being settled; ask again with **Get an AI request** |  -  |
| **400** | The request is not valid |  -  |
| **401** | Missing or invalid API key |  -  |
| **402** | Balance not available |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **405** | Method Not Allowed |  -  |
| **409** | The Idempotency-Key was used for a different request, or the account changed meanwhile; try again |  -  |
| **413** | The file is too large or too long |  -  |
| **415** | The audio format is not supported |  -  |
| **429** | A limit of your account or API key was reached |  -  |
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getAIRequest

> AIRequest getAIRequest(requestId)

Get an AI request

The state, result, usage and charge of one of your AI requests. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { GetAIRequestRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // string | `request_id` from the answer of the request
    requestId: requestId_example,
  } satisfies GetAIRequestRequest;

  try {
    const data = await api.getAIRequest(body);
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
| **requestId** | `string` | &#x60;request_id&#x60; from the answer of the request | [Defaults to `undefined`] |

### Return type

[**AIRequest**](AIRequest.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Completed |  -  |
| **202** | Not finished yet, or the charge is still being settled; ask again with **Get an AI request** |  -  |
| **401** | Missing or invalid API key |  -  |
| **403** | The API key has no ai scope |  -  |
| **404** | Request not found |  -  |
| **405** | Method Not Allowed |  -  |
| **429** | API rate limit exceeded |  -  |
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

