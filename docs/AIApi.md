# AIApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createChatCompletion**](AIApi.md#createchatcompletion) | **POST** /ai/chat/completions/ | Chat completion |
| [**createOpenAIChatCompletion**](AIApi.md#createopenaichatcompletion) | **POST** /ai/openai/chat/completions/ | Chat completion (OpenAI format) |
| [**createOpenAITranscription**](AIApi.md#createopenaitranscription) | **POST** /ai/openai/audio/transcriptions/ | Transcribe audio (OpenAI format) |
| [**createTranscription**](AIApi.md#createtranscription) | **POST** /ai/audio/transcriptions/ | Transcribe audio |
| [**getAIModel**](AIApi.md#getaimodel) | **GET** /ai/openai/models/{model_id}/ | Get a model (OpenAI format) |
| [**getAIRequest**](AIApi.md#getairequest) | **GET** /ai/requests/{request_id}/ | Get an AI request |
| [**listAIModels**](AIApi.md#listaimodels) | **GET** /ai/openai/models/ | List models (OpenAI format) |



## createChatCompletion

> AIRequest createChatCompletion(chatCompletionRequest, idempotencyKey)

Chat completion

Send a conversation to a model and get its answer. The answer is in &#x60;result&#x60;.  Tools are never run by us: when the model wants one, &#x60;result&#x60; has the tool call for you to run.  With &#x60;stream&#x60; &#x3D; &#x60;true&#x60; the answer is a list of server-sent events: &#x60;data:&#x60; with a part of the answer, at the end &#x60;event: settlement&#x60; and &#x60;data: [DONE]&#x60;; &#x60;event: error&#x60; if it fails.  For a library made for OpenAI, use **Chat completion (OpenAI format)**. 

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
    // ChatCompletionRequest
    chatCompletionRequest: {"model":"your-model","messages":[{"role":"user","content":"Hello"}]},
    // string | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. (optional)
    idempotencyKey: order-1042-summary,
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
| **chatCompletionRequest** | [ChatCompletionRequest](ChatCompletionRequest.md) |  | |
| **idempotencyKey** | `string` | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. | [Optional] [Defaults to `undefined`] |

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
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createOpenAIChatCompletion

> OpenAIChatResponse createOpenAIChatCompletion(openAIChatRequest, idempotencyKey)

Chat completion (OpenAI format)

The same service as **Chat completion**, with the request and answer of OpenAI, so that libraries and tools made for OpenAI work: set the base URL to &#x60;https://api.par-infinity.com/api/v1/ai/openai&#x60; and use your API key.  With &#x60;stream&#x60; &#x3D; &#x60;true&#x60; the answer is a list of &#x60;data:&#x60; events with &#x60;chat.completion.chunk&#x60; objects, then &#x60;data: [DONE]&#x60;. Tools are never run by us: the answer has the tool call for you to run. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { CreateOpenAIChatCompletionRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // OpenAIChatRequest
    openAIChatRequest: {"model":"your-model","messages":[{"role":"user","content":"Hello"}]},
    // string | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. (optional)
    idempotencyKey: order-1042-summary,
  } satisfies CreateOpenAIChatCompletionRequest;

  try {
    const data = await api.createOpenAIChatCompletion(body);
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
| **openAIChatRequest** | [OpenAIChatRequest](OpenAIChatRequest.md) |  | |
| **idempotencyKey** | `string` | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. | [Optional] [Defaults to `undefined`] |

### Return type

[**OpenAIChatResponse**](OpenAIChatResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `text/event-stream`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | The request is not valid |  -  |
| **401** | Missing or invalid API key |  -  |
| **402** | Balance not available |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **405** | Method Not Allowed |  -  |
| **409** | The Idempotency-Key was used for a different request, or that request is still running |  -  |
| **413** | The request is too large |  -  |
| **415** | Unsupported Media Type |  -  |
| **429** | A limit of your account or API key was reached |  -  |
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createOpenAITranscription

> OpenAITranscription createOpenAITranscription(file, model, idempotencyKey, language, prompt, temperature, responseFormat)

Transcribe audio (OpenAI format)

Turn an audio file into text; the answer has the text. For long files, **Transcribe audio** can work in the background. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { CreateOpenAITranscriptionRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // Blob | The audio file. Size and length are limited by your account.
    file: BINARY_DATA_HERE,
    // string
    model: model_example,
    // string | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. (optional)
    idempotencyKey: order-1042-summary,
    // string (optional)
    language: language_example,
    // string (optional)
    prompt: prompt_example,
    // number (optional)
    temperature: 8.14,
    // string (optional)
    responseFormat: responseFormat_example,
  } satisfies CreateOpenAITranscriptionRequest;

  try {
    const data = await api.createOpenAITranscription(body);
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
| **file** | `Blob` | The audio file. Size and length are limited by your account. | [Defaults to `undefined`] |
| **model** | `string` |  | [Defaults to `undefined`] |
| **idempotencyKey** | `string` | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. | [Optional] [Defaults to `undefined`] |
| **language** | `string` |  | [Optional] [Defaults to `undefined`] |
| **prompt** | `string` |  | [Optional] [Defaults to `undefined`] |
| **temperature** | `number` |  | [Optional] [Defaults to `undefined`] |
| **responseFormat** | `json`, `text`, `verbose_json` |  | [Optional] [Defaults to `&#39;json&#39;`] [Enum: json, text, verbose_json] |

### Return type

[**OpenAITranscription**](OpenAITranscription.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`, `text/plain`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | The request is not valid |  -  |
| **401** | Missing or invalid API key |  -  |
| **402** | Balance not available |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **405** | Method Not Allowed |  -  |
| **409** | The Idempotency-Key was used for a different request, or that request is still running |  -  |
| **413** | The request is too large |  -  |
| **415** | Unsupported Media Type |  -  |
| **429** | A limit of your account or API key was reached |  -  |
| **502** | The request failed |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createTranscription

> AIRequest createTranscription(file, model, idempotencyKey, extraArgs, async)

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
    // Blob | The audio file. Size and length are limited by your account.
    file: BINARY_DATA_HERE,
    // string | A model enabled for your account.
    model: model_example,
    // string | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. (optional)
    idempotencyKey: order-1042-summary,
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
| **file** | `Blob` | The audio file. Size and length are limited by your account. | [Defaults to `undefined`] |
| **model** | `string` | A model enabled for your account. | [Defaults to `undefined`] |
| **idempotencyKey** | `string` | Optional, 8 to 128 characters, different for each new request. A repeat with the same key gets the first answer and is charged once. | [Optional] [Defaults to `undefined`] |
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


## getAIModel

> AIModel getAIModel(modelId)

Get a model (OpenAI format)

One model your account can use. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { GetAIModelRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  const body = {
    // string
    modelId: modelId_example,
  } satisfies GetAIModelRequest;

  try {
    const data = await api.getAIModel(body);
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
| **modelId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**AIModel**](AIModel.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **401** | Missing or invalid API key |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **404** | The model does not exist or is not enabled for your account |  -  |
| **405** | Method Not Allowed |  -  |
| **429** | A limit of your account or API key was reached |  -  |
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


## listAIModels

> AIModelList listAIModels()

List models (OpenAI format)

The models your account can use now. 

### Example

```ts
import {
  Configuration,
  AIApi,
} from 'parinfinity';
import type { ListAIModelsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AIApi(config);

  try {
    const data = await api.listAIModels();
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

[**AIModelList**](AIModelList.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **401** | Missing or invalid API key |  -  |
| **403** | AI or the model is not enabled for your account, or the API key has no ai scope |  -  |
| **405** | Method Not Allowed |  -  |
| **429** | A limit of your account or API key was reached |  -  |
| **503** | The service is not available; try again later |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

