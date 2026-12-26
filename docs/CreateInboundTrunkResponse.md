
# CreateInboundTrunkResponse


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`data` | [InboundTrunk](InboundTrunk.md)

## Example

```typescript
import type { CreateInboundTrunkResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Inbound trunk created,
  "data": null,
} satisfies CreateInboundTrunkResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateInboundTrunkResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


