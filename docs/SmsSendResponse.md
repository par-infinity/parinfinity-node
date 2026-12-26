
# SmsSendResponse


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`originationMessageId` | [SmsSendResponseOriginationMessageId](SmsSendResponseOriginationMessageId.md)
`otp` | string

## Example

```typescript
import type { SmsSendResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Message Sent,
  "originationMessageId": null,
  "otp": 482913,
} satisfies SmsSendResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSendResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


