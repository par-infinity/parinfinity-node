
# SmsSendBatch


## Properties

Name | Type
------------ | -------------
`from` | string
`senderByCountry` | boolean
`phoneNumbers` | Array&lt;string&gt;
`message` | string
`bindName` | string
`campaignName` | string
`peId` | string
`templateId` | string

## Example

```typescript
import type { SmsSendBatch } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "from": 12345,
  "senderByCountry": false,
  "phoneNumbers": ["15551231241","155512846124","15551246192"],
  "message": This is a test message,
  "bindName": bind1,
  "campaignName": Test Campaign,
  "peId": 54342445353452,
  "templateId": 2372168395432,
} satisfies SmsSendBatch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSendBatch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


