
# InboundTrunk


## Properties

Name | Type
------------ | -------------
`trunkId` | string
`label` | string
`destinations` | [Array&lt;InboundTrunkDestination&gt;](InboundTrunkDestination.md)
`transport` | string
`strip` | number
`prefix` | string
`suffix` | string
`rewriteApplied` | boolean
`numbers` | number
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { InboundTrunk } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "trunkId": 0b7f2c3e-6a41-4c2d-9d55-2f1e8a7b9c10,
  "label": Main PBX,
  "destinations": null,
  "transport": null,
  "strip": 0,
  "prefix": 0,
  "suffix": ,
  "rewriteApplied": null,
  "numbers": 2,
  "createdAt": null,
  "updatedAt": null,
} satisfies InboundTrunk

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboundTrunk
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


