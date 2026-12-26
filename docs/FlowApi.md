# FlowApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**executeFlow**](FlowApi.md#executeflow) | **POST** /flow/{flow_id}/ | Start a flow |



## executeFlow

> ExecuteFlowResponse executeFlow(flowId, requestBody)

Start a flow

Start one of your flows. The JSON object you send becomes the flow\&#39;s variables. The flow runs in the background: the answer says that it was started, not that it finished. The API key needs the **flow_builder** scope, and your main KYC must be completed.  A flow that is switched off answers &#x60;200&#x60; with &#x60;status&#x60; &#x60;disabled&#x60; and is not started. 

### Example

```ts
import {
  Configuration,
  FlowApi,
} from 'parinfinity';
import type { ExecuteFlowRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new FlowApi(config);

  const body = {
    // string | The flow\'s ID: the last part of the URL shown in the flow builder
    flowId: flowId_example,
    // { [key: string]: any; }
    requestBody: Object,
  } satisfies ExecuteFlowRequest;

  try {
    const data = await api.executeFlow(body);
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
| **flowId** | `string` | The flow\&#39;s ID: the last part of the URL shown in the flow builder | [Defaults to `undefined`] |
| **requestBody** | `{ [key: string]: any; }` |  | |

### Return type

[**ExecuteFlowResponse**](ExecuteFlowResponse.md)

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

