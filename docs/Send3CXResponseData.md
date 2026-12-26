
# Send3CXResponseData


## Properties

Name | Type
------------ | -------------
`recordType` | string
`direction` | string
`id` | string
`type` | string
`from` | [Send3CXResponseDataFrom](Send3CXResponseDataFrom.md)
`to` | [Array&lt;Send3CXResponseDataToInner&gt;](Send3CXResponseDataToInner.md)
`text` | string
`receivedAt` | Date

## Example

```typescript
import type { Send3CXResponseData } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "recordType": message,
  "direction": outbound,
  "id": a1b2c3d4-e5f6-7890-abcd-ef1234567890,
  "type": SMS,
  "from": null,
  "to": null,
  "text": null,
  "receivedAt": null,
} satisfies Send3CXResponseData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Send3CXResponseData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


