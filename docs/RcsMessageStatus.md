
# RcsMessageStatus


## Properties

Name | Type
------------ | -------------
`id` | string
`from` | string
`to` | string
`messageType` | string
`trafficType` | string
`status` | string
`error` | string
`errorCode` | string
`sentAt` | string
`deliveredAt` | string
`readAt` | string

## Example

```typescript
import type { RcsMessageStatus } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "from": my-agent,
  "to": 12025550123,
  "messageType": text,
  "trafficType": authentication,
  "status": null,
  "error": null,
  "errorCode": null,
  "sentAt": 2026-12-27T10:15:02Z,
  "deliveredAt": null,
  "readAt": null,
} satisfies RcsMessageStatus

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RcsMessageStatus
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


