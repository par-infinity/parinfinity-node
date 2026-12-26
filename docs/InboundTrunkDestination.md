
# InboundTrunkDestination


## Properties

Name | Type
------------ | -------------
`ip` | string
`port` | number

## Example

```typescript
import type { InboundTrunkDestination } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "ip": 203.0.113.10,
  "port": 5060,
} satisfies InboundTrunkDestination

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboundTrunkDestination
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


