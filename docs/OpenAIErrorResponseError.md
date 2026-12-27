
# OpenAIErrorResponseError


## Properties

Name | Type
------------ | -------------
`message` | string
`type` | string
`param` | string
`code` | string

## Example

```typescript
import type { OpenAIErrorResponseError } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "message": This model does not exist or is not enabled for your account,
  "type": not_found_error,
  "param": null,
  "code": model_not_found,
} satisfies OpenAIErrorResponseError

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OpenAIErrorResponseError
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


