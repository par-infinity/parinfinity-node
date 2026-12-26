
# ReleaseNumberResponse


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`number` | string

## Example

```typescript
import type { ReleaseNumberResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Number released,
  "number": 4930123456,
} satisfies ReleaseNumberResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReleaseNumberResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


