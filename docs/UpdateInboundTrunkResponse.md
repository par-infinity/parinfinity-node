
# UpdateInboundTrunkResponse


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`numbersUpdated` | number
`data` | [InboundTrunk](InboundTrunk.md)

## Example

```typescript
import type { UpdateInboundTrunkResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Inbound trunk updated,
  "numbersUpdated": 2,
  "data": null,
} satisfies UpdateInboundTrunkResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateInboundTrunkResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


