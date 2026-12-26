
# CreateKYCResponse


## Properties

Name | Type
------------ | -------------
`message` | string
`id` | string
`status` | string

## Example

```typescript
import type { CreateKYCResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "message": KYC Created,
  "id": 8e49c31a-a55c-5bb7-9ea3-eb0e2e26d3ba,
  "status": Pending,
} satisfies CreateKYCResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateKYCResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


