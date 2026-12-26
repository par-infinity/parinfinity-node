# EmailApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**sendEmail**](EmailApi.md#sendemailoperation) | **POST** /mail/send/ | Send an email |



## sendEmail

> SendEmailResponse sendEmail(sendEmailRequest)

Send an email

Send one email from a mailbox of your account. The API key needs the **mail** scope, and your main KYC must be completed.  - &#x60;from&#x60; is a mailbox saved under **Mail → Settings**. - Up to 20 recipients in total (&#x60;to&#x60;, &#x60;cc&#x60; and &#x60;bcc&#x60;), and 200 emails per account per day (UTC). - Addresses that opted out of your emails are left out. If every &#x60;to&#x60; address opted out, nothing is sent. - Attachments: up to 10 files, 20 MB together. Give a Media Center ID, or an &#x60;https://&#x60; link on a public   address and the standard port. Redirects are not followed. - &#x60;server_id&#x60; is the ID of the email in your mail logs. \&quot;Email Sent\&quot; means the mail server accepted the email,   not that it was delivered. 

### Example

```ts
import {
  Configuration,
  EmailApi,
} from 'parinfinity';
import type { SendEmailOperationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new EmailApi(config);

  const body = {
    // SendEmailRequest
    sendEmailRequest: {"from":"sales@example.com","to":["customer@example.org"],"subject":"Your order","message":"<p>Thank you for your order.</p>","message_type":"html"},
  } satisfies SendEmailOperationRequest;

  try {
    const data = await api.sendEmail(body);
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
| **sendEmailRequest** | [SendEmailRequest](SendEmailRequest.md) |  | |

### Return type

[**SendEmailResponse**](SendEmailResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Accepted by the mail server |  -  |
| **400** | The request is not valid; &#x60;reason&#x60; names the field |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

