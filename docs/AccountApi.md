# AccountApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**clientBalance**](AccountApi.md#clientbalance) | **GET** /balance/ | Get Balance |
| [**clientKYC**](AccountApi.md#clientkyc) | **GET** /kyc/{kyc_id}/ | Get KYC |
| [**clientKYCs**](AccountApi.md#clientkycs) | **GET** /kyc/ | Get KYC\&#39;s |
| [**clientKYCsPost**](AccountApi.md#clientkycspost) | **POST** /kyc/ | Create KYC |
| [**clientKycDocuments**](AccountApi.md#clientkycdocuments) | **POST** /kyc/documents/ | Attach Document |
| [**kycTypes**](AccountApi.md#kyctypes) | **GET** /kyc/types/ | Get KYC Types |
| [**smsReports**](AccountApi.md#smsreports) | **GET** /reports/sms/ | Get SMS Reports |
| [**voiceReports**](AccountApi.md#voicereports) | **GET** /reports/voice/ | Get Voice Reports |



## clientBalance

> Balance clientBalance()

Get Balance

Get your current balance 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { ClientBalanceRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.clientBalance();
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

[**Balance**](Balance.md)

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


## clientKYC

> GetClientKYC clientKYC(kycId)

Get KYC

Returns KYC information for particular KYC. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { ClientKYCRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // string | Unique ID of the KYC
    kycId: kycId_example,
  } satisfies ClientKYCRequest;

  try {
    const data = await api.clientKYC(body);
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
| **kycId** | `string` | Unique ID of the KYC | [Defaults to `undefined`] |

### Return type

[**GetClientKYC**](GetClientKYC.md)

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


## clientKYCs

> GetClientKYCs clientKYCs(pageNumber, pageSize)

Get KYC\&#39;s

Returns a list of KYC\&#39;s 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { ClientKYCsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
  } satisfies ClientKYCsRequest;

  try {
    const data = await api.clientKYCs(body);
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
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |

### Return type

[**GetClientKYCs**](GetClientKYCs.md)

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


## clientKYCsPost

> CreateKYCResponse clientKYCsPost(createKYCRequest)

Create KYC

Create a new KYC. The fields needed depend on &#x60;kyc_type&#x60;. Countries are country names, as in the portal\&#39;s lists. A missing or wrong field answers &#x60;403&#x60; with the reason. 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { ClientKYCsPostRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // CreateKYCRequest
    createKYCRequest: ...,
  } satisfies ClientKYCsPostRequest;

  try {
    const data = await api.clientKYCsPost(body);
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
| **createKYCRequest** | [CreateKYCRequest](CreateKYCRequest.md) |  | |

### Return type

[**CreateKYCResponse**](CreateKYCResponse.md)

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


## clientKycDocuments

> UploadKYCDocumentResponse clientKycDocuments(mediaFile, mediaName, kycId, kycDocType)

Attach Document

Attach KYC documents to the KYC record 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { ClientKycDocumentsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // Blob
    mediaFile: BINARY_DATA_HERE,
    // string
    mediaName: mediaName_example,
    // string
    kycId: kycId_example,
    // string
    kycDocType: kycDocType_example,
  } satisfies ClientKycDocumentsRequest;

  try {
    const data = await api.clientKycDocuments(body);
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
| **mediaFile** | `Blob` |  | [Defaults to `undefined`] |
| **mediaName** | `string` |  | [Defaults to `undefined`] |
| **kycId** | `string` |  | [Defaults to `undefined`] |
| **kycDocType** | `string` |  | [Defaults to `undefined`] |

### Return type

[**UploadKYCDocumentResponse**](UploadKYCDocumentResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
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


## kycTypes

> GetKycTypes kycTypes()

Get KYC Types

Returns list of KYC Types Available 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { KycTypesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.kycTypes();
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

[**GetKycTypes**](GetKycTypes.md)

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


## smsReports

> GetSMSReports smsReports(pageNumber, pageSize, sort, startDate, endDate, countryCode, source, destination, direction)

Get SMS Reports

Get SMS EDR 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { SmsReportsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
    // string | One or more of `country_code`, `source`, `destination` and `direction`, separated by commas. A `-` before a field sorts descending. (optional)
    sort: country_code,destination,
    // string | First UTC day, DD-MM-YYYY. Default: 30 days before `end_date`. (optional)
    startDate: 01-01-2026,
    // string | Last UTC day, DD-MM-YYYY. Default: today. (optional)
    endDate: 01-01-2026,
    // string | Filter by Country Code (optional)
    countryCode: 1,
    // string | Filter by Source Address (optional)
    source: Test,
    // string | Filter by Destination (optional)
    destination: 15559281231,
    // 'IN' | 'OUT' | Filter by Direction (optional)
    direction: direction_example,
  } satisfies SmsReportsRequest;

  try {
    const data = await api.smsReports(body);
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
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **sort** | `string` | One or more of &#x60;country_code&#x60;, &#x60;source&#x60;, &#x60;destination&#x60; and &#x60;direction&#x60;, separated by commas. A &#x60;-&#x60; before a field sorts descending. | [Optional] [Defaults to `undefined`] |
| **startDate** | `string` | First UTC day, DD-MM-YYYY. Default: 30 days before &#x60;end_date&#x60;. | [Optional] [Defaults to `undefined`] |
| **endDate** | `string` | Last UTC day, DD-MM-YYYY. Default: today. | [Optional] [Defaults to `undefined`] |
| **countryCode** | `string` | Filter by Country Code | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter by Source Address | [Optional] [Defaults to `undefined`] |
| **destination** | `string` | Filter by Destination | [Optional] [Defaults to `undefined`] |
| **direction** | `IN`, `OUT` | Filter by Direction | [Optional] [Defaults to `undefined`] [Enum: IN, OUT] |

### Return type

[**GetSMSReports**](GetSMSReports.md)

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


## voiceReports

> GetVoiceReports voiceReports(startDate, endDate, pageNumber, pageSize, page, limit, start, end, countryCode, source, destination, direction, sourceIp, caller, callee, callDirection)

Get Voice Reports

Get a newest-first page of voice CDRs from the current or legacy report backend. &#x60;start_date&#x60; and &#x60;end_date&#x60; are inclusive and may span at most 31 days. A response contains at most 100 entries. Legacy parameter aliases remain accepted for backward compatibility.  Each call has &#x60;call_id&#x60; and &#x60;recording&#x60; (&#x60;true&#x60; if the call was recorded); download a recording with &#x60;GET /call/recording/{call_id}/&#x60;. 

### Example

```ts
import {
  Configuration,
  AccountApi,
} from 'parinfinity';
import type { VoiceReportsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  const body = {
    // string | Inclusive UTC start date.
    startDate: 01-01-2026,
    // string | Inclusive UTC end date; the range cannot exceed 31 days.
    endDate: 31-01-2026,
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
    // number | Backward-compatible alias of `page_number`. (optional)
    page: 56,
    // number | Backward-compatible alias of `page_size`. (optional)
    limit: 56,
    // string | Backward-compatible alias of `start_date`. (optional)
    start: start_example,
    // string | Backward-compatible alias of `end_date`. (optional)
    end: end_example,
    // string | Filter by called-number country or area code. (optional)
    countryCode: 1,
    // string | Filter by caller number. Current reports use an exact match; legacy reports use a contains match. (optional)
    source: 441111111111,
    // string | Filter by called number. Current reports use an exact match; legacy reports use a contains match. (optional)
    destination: 15559281231,
    // 'IN' | 'OUT' | Filter by Direction (optional)
    direction: direction_example,
    // string | Filter by caller IP. This filter applies to legacy reports only. (optional)
    sourceIp: 192.0.2.10,
    // string | Backward-compatible alias of `source`. (optional)
    caller: caller_example,
    // string | Backward-compatible alias of `destination`. (optional)
    callee: callee_example,
    // 'IN' | 'OUT' | Backward-compatible alias of `direction`. (optional)
    callDirection: callDirection_example,
  } satisfies VoiceReportsRequest;

  try {
    const data = await api.voiceReports(body);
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
| **startDate** | `string` | Inclusive UTC start date. | [Defaults to `undefined`] |
| **endDate** | `string` | Inclusive UTC end date; the range cannot exceed 31 days. | [Defaults to `undefined`] |
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **page** | `number` | Backward-compatible alias of &#x60;page_number&#x60;. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` | Backward-compatible alias of &#x60;page_size&#x60;. | [Optional] [Defaults to `undefined`] |
| **start** | `string` | Backward-compatible alias of &#x60;start_date&#x60;. | [Optional] [Defaults to `undefined`] |
| **end** | `string` | Backward-compatible alias of &#x60;end_date&#x60;. | [Optional] [Defaults to `undefined`] |
| **countryCode** | `string` | Filter by called-number country or area code. | [Optional] [Defaults to `undefined`] |
| **source** | `string` | Filter by caller number. Current reports use an exact match; legacy reports use a contains match. | [Optional] [Defaults to `undefined`] |
| **destination** | `string` | Filter by called number. Current reports use an exact match; legacy reports use a contains match. | [Optional] [Defaults to `undefined`] |
| **direction** | `IN`, `OUT` | Filter by Direction | [Optional] [Defaults to `undefined`] [Enum: IN, OUT] |
| **sourceIp** | `string` | Filter by caller IP. This filter applies to legacy reports only. | [Optional] [Defaults to `undefined`] |
| **caller** | `string` | Backward-compatible alias of &#x60;source&#x60;. | [Optional] [Defaults to `undefined`] |
| **callee** | `string` | Backward-compatible alias of &#x60;destination&#x60;. | [Optional] [Defaults to `undefined`] |
| **callDirection** | `IN`, `OUT` | Backward-compatible alias of &#x60;direction&#x60;. | [Optional] [Defaults to `undefined`] [Enum: IN, OUT] |

### Return type

[**GetVoiceReports**](GetVoiceReports.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Paginated voice CDR response. |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

