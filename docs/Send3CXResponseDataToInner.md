
# Send3CXResponseDataToInner


## Properties

Name | Type
------------ | -------------
`phoneNumber` | string
`status` | string

## Example

```typescript
import type { Send3CXResponseDataToInner } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "phoneNumber": +12025550123,
  "status": queued,
} satisfies Send3CXResponseDataToInner

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Send3CXResponseDataToInner
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


