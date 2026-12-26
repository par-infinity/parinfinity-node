
# MakeVoiceCallRequest


## Properties

Name | Type
------------ | -------------
`to` | string
`from` | string
`number` | string
`fromType` | string

## Example

```typescript
import type { MakeVoiceCallRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "to": 15551928124,
  "from": 15559381231,
  "number": 123456789,
  "fromType": null,
} satisfies MakeVoiceCallRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MakeVoiceCallRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


