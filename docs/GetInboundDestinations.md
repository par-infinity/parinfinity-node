
# GetInboundDestinations


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;InboundDestination&gt;](InboundDestination.md)
`totalCount` | number
`paging` | [Paging](Paging.md)

## Example

```typescript
import type { GetInboundDestinations } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "totalCount": 60000,
  "paging": null,
} satisfies GetInboundDestinations

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GetInboundDestinations
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


