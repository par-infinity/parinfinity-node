
# CreateNumberOrderRequest


## Properties

Name | Type
------------ | -------------
`packageId` | string
`categoryId` | string
`quantity` | number
`channels` | number
`kycId` | string
`voiceForwardType` | string
`voiceForwardDestination` | string

## Example

```typescript
import type { CreateNumberOrderRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "packageId": 12345dabuasdni23ndas,
  "categoryId": fc817204-79ee-4af1-b69c-1eccd8ec3935,
  "quantity": 1,
  "channels": 1,
  "kycId": 2nbiu298das34,
  "voiceForwardType": null,
  "voiceForwardDestination": 1234,
} satisfies CreateNumberOrderRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateNumberOrderRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


