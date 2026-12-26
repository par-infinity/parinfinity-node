
# NumberPackage


## Properties

Name | Type
------------ | -------------
`id` | string
`packageName` | string
`destinationId` | string
`currency` | string
`categories` | [Array&lt;NumberPackageCategory&gt;](NumberPackageCategory.md)

## Example

```typescript
import type { NumberPackage } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": 892069bd-b7fb-46ad-b2c3-7a9ee7bd4a0c,
  "packageName": Germany Aachen,
  "destinationId": b48a8a9d-0c76-46f1-9348-c988953e51d8,
  "currency": USD,
  "categories": null,
} satisfies NumberPackage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberPackage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


