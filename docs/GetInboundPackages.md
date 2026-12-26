
# GetInboundPackages


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;NumberPackage&gt;](NumberPackage.md)
`totalCount` | number
`paging` | [Paging](Paging.md)

## Example

```typescript
import type { GetInboundPackages } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "totalCount": 35000,
  "paging": null,
} satisfies GetInboundPackages

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GetInboundPackages
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


