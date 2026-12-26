
# NumberOrder


## Properties

Name | Type
------------ | -------------
`id` | string
`date` | string
`status` | string
`totalAmount` | number
`packages` | [Array&lt;NumberOrderPackage&gt;](NumberOrderPackage.md)

## Example

```typescript
import type { NumberOrder } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": 240508JlVrQqnWiO,
  "date": 08-05-2025 06:55:38,
  "status": Completed,
  "totalAmount": 51.1,
  "packages": null,
} satisfies NumberOrder

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberOrder
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


