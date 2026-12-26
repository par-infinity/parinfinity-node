
# SmsSendResponseBatch


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`batchId` | string

## Example

```typescript
import type { SmsSendResponseBatch } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Messages Sent,
  "batchId": 3f2b9c0d8e7a4b6c9d1e2f3a4b5c6d7e,
} satisfies SmsSendResponseBatch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSendResponseBatch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


