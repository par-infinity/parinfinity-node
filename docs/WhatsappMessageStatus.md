
# WhatsappMessageStatus


## Properties

Name | Type
------------ | -------------
`messageId` | string
`fromNumber` | string
`destinationNumber` | string
`messageDirection` | string
`waId` | string
`status` | string
`sentTime` | string

## Example

```typescript
import type { WhatsappMessageStatus } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "messageId": null,
  "fromNumber": 15551234567,
  "destinationNumber": 12025550123,
  "messageDirection": OUT,
  "waId": null,
  "status": delivered,
  "sentTime": 2026-01-31 12:00:00 +0000,
} satisfies WhatsappMessageStatus

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsappMessageStatus
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


