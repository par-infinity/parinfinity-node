
# AIErrorResponseError


## Properties

Name | Type
------------ | -------------
`code` | [AIErrorResponseErrorCode](AIErrorResponseErrorCode.md)
`message` | string
`reason` | string

## Example

```typescript
import type { AIErrorResponseError } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "code": null,
  "message": Model is not allowed for this customer,
  "reason": null,
} satisfies AIErrorResponseError

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AIErrorResponseError
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


