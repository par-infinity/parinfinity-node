
# UpdateInboundTrunkRequest

Send only the fields to change, at least one. A field that is left out keeps its value.

## Properties

Name | Type
------------ | -------------
`label` | string
`destinations` | Array&lt;string&gt;
`transport` | string
`strip` | number
`prefix` | string
`suffix` | string

## Example

```typescript
import type { UpdateInboundTrunkRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "label": Main PBX,
  "destinations": ["203.0.113.10:5060","198.51.100.7"],
  "transport": null,
  "strip": null,
  "prefix": null,
  "suffix": null,
} satisfies UpdateInboundTrunkRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateInboundTrunkRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


