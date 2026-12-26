
# InboundDestination


## Properties

Name | Type
------------ | -------------
`id` | string
`countryId` | string
`name` | string
`destinationType` | string

## Example

```typescript
import type { InboundDestination } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": b48a8a9d-0c76-46f1-9348-c988953e51d8,
  "countryId": 98c0e625-a96a-495e-a4eb-da26d5e75a2c,
  "name": Aachen,
  "destinationType": Fixed,
} satisfies InboundDestination

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboundDestination
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


