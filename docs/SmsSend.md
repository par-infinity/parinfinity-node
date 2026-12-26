
# SmsSend


## Properties

Name | Type
------------ | -------------
`from` | string
`to` | string
`message` | string
`bindName` | string
`peId` | string
`templateId` | string

## Example

```typescript
import type { SmsSend } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "from": 12345,
  "to": 123456789,
  "message": This is a test message,
  "bindName": bind1,
  "peId": 54342445353452,
  "templateId": 2372168395432,
} satisfies SmsSend

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSend
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


