
# InboundCountry


## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string

## Example

```typescript
import type { InboundCountry } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": 98c0e625-a96a-495e-a4eb-da26d5e75a2c,
  "name": Germany,
} satisfies InboundCountry

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboundCountry
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


