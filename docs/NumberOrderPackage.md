
# NumberOrderPackage


## Properties

Name | Type
------------ | -------------
`pack` | [OrderedPack](OrderedPack.md)
`category` | string
`channels` | number
`quantity` | number
`numbers` | Array&lt;string&gt;

## Example

```typescript
import type { NumberOrderPackage } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "pack": null,
  "category": Two Way Voice,
  "channels": 10,
  "quantity": 1,
  "numbers": null,
} satisfies NumberOrderPackage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberOrderPackage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


