# VoiceApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**callRecordings**](VoiceApi.md#callrecordings) | **GET** /call/recordings/ | List Call Recordings |
| [**getCallRecording**](VoiceApi.md#getcallrecording) | **GET** /call/recording/{call_id}/ | Download a call recording |
| [**makeVoiceCall**](VoiceApi.md#makevoicecalloperation) | **POST** /voice/call/ | Make a Voice call |



## callRecordings

> ListCallRecordingsResponse callRecordings(date, pageNumber, pageSize)

List Call Recordings

Your recorded calls of one UTC day, newest first (answered calls whose recording belongs to your account). Download one with &#x60;recording_path&#x60; (&#x60;GET /call/recording/{call_id}/?date&#x3D;...&#x60;). A call that ended in the last few minutes may be listed before its file is ready (the download then answers \&quot;Recording not ready yet\&quot;). 

### Example

```ts
import {
  Configuration,
  VoiceApi,
} from 'parinfinity';
import type { CallRecordingsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VoiceApi(config);

  const body = {
    // string | UTC day, DD-MM-YYYY (default today). (optional)
    date: 06-12-2026,
    // number (optional)
    pageNumber: 56,
    // number (optional)
    pageSize: 56,
  } satisfies CallRecordingsRequest;

  try {
    const data = await api.callRecordings(body);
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
| **date** | `string` | UTC day, DD-MM-YYYY (default today). | [Optional] [Defaults to `undefined`] |
| **pageNumber** | `number` |  | [Optional] [Defaults to `1`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `10`] |

### Return type

[**ListCallRecordingsResponse**](ListCallRecordingsResponse.md)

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


## getCallRecording

> Blob getCallRecording(callId, date)

Download a call recording

Download the recording of one answered call on your PBX as an audio file, sent as an attachment. Recordings are MP3 (&#x60;audio/mpeg&#x60;) today, but the format may change: use the &#x60;Content-Type&#x60; header (and the file name\&#39;s extension in &#x60;Content-Disposition&#x60;) to know the format. A successful answer always has an audio type (or &#x60;application/octet-stream&#x60;); errors are &#x60;application/json&#x60;.  &#x60;call_id&#x60; can be any of: - &#x60;call_id&#x60; from the &#x60;call_notification&#x60; webhook - &#x60;originate_call_id&#x60; returned by &#x60;POST /voice/call&#x60; - &#x60;call_id&#x60; from &#x60;GET /reports/voice&#x60;  The recording is uploaded a few seconds after the call ends. Until then (for up to 10 minutes after the call) the answer is &#x60;404&#x60; with the message &#x60;Recording not ready yet&#x60; and a &#x60;Retry-After&#x60; header (seconds): wait and try again. Only answered, recorded calls of your own account are found; every other case (no recording, not your call, removed after your recording retention period) answers &#x60;404&#x60; &#x60;Recording not found&#x60;.  Whether a call was recorded: &#x60;recording&#x60; in &#x60;GET /reports/voice&#x60; and in the &#x60;call_notification&#x60; hangup event.  Requires an API key with the &#x60;voice&#x60; scope. 

### Example

```ts
import {
  Configuration,
  VoiceApi,
} from 'parinfinity';
import type { GetCallRecordingRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VoiceApi(config);

  const body = {
    // string | Letters, digits and `@ . _ : + -`, 6 to 128 characters. A trailing `.mp3` is ignored.
    callId: 7f00a920-7c0d-47c4-a0f7-d4bf45b7714f,
    // string | The call\'s start day (UTC), `DD-MM-YYYY`; that day and the day before are searched. Without it, the last 3 days are searched. Send it for older calls.  (optional)
    date: 19-11-2026,
  } satisfies GetCallRecordingRequest;

  try {
    const data = await api.getCallRecording(body);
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
| **callId** | `string` | Letters, digits and &#x60;@ . _ : + -&#x60;, 6 to 128 characters. A trailing &#x60;.mp3&#x60; is ignored. | [Defaults to `undefined`] |
| **date** | `string` | The call\&#39;s start day (UTC), &#x60;DD-MM-YYYY&#x60;; that day and the day before are searched. Without it, the last 3 days are searched. Send it for older calls.  | [Optional] [Defaults to `undefined`] |

### Return type

**Blob**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `audio/mpeg`, `audio/wav`, `application/octet-stream`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The recording file. Recordings are MP3 today, but the format may change: read the &#x60;Content-Type&#x60; header (and the file name\&#39;s extension) instead of assuming MP3. A successful answer always has an audio type (or &#x60;application/octet-stream&#x60; for an unknown format); every error answers &#x60;application/json&#x60;.  |  * Content-Type - The file\&#39;s audio type, e.g. &#x60;audio/mpeg&#x60; (MP3) or &#x60;audio/wav&#x60; (WAV). <br>  * Content-Disposition - &#x60;attachment; filename&#x3D;&lt;start YYYYMMDD_HHMMSS&gt;_&lt;extension&gt;_&lt;caller&gt;_&lt;callee&gt;.&lt;file extension&gt;&#x60; <br>  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | &#x60;Recording not found&#x60;, or &#x60;Recording not ready yet&#x60; (the call ended moments ago and the file is still being uploaded; retry after the &#x60;Retry-After&#x60; seconds).  |  * Retry-After - Only with &#x60;Recording not ready yet&#x60;. Seconds to wait before trying again. <br>  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **503** | Service Unavailable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## makeVoiceCall

> PostVoiceCall makeVoiceCall(makeVoiceCallRequest)

Make a Voice call

Start a voice call on any number in the world.  The response contains &#x60;originate_call_id&#x60;. It is also sent in the call\&#39;s &#x60;call_notification&#x60; webhooks and can be used to download the recording with &#x60;GET /call/recording/{call_id}/&#x60;. 

### Example

```ts
import {
  Configuration,
  VoiceApi,
} from 'parinfinity';
import type { MakeVoiceCallOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new VoiceApi(config);

  const body = {
    // MakeVoiceCallRequest
    makeVoiceCallRequest: ...,
  } satisfies MakeVoiceCallOperationRequest;

  try {
    const data = await api.makeVoiceCall(body);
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
| **makeVoiceCallRequest** | [MakeVoiceCallRequest](MakeVoiceCallRequest.md) |  | |

### Return type

[**PostVoiceCall**](PostVoiceCall.md)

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
| **402** | Payment Required |  -  |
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

