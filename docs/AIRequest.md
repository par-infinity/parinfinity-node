
# AIRequest


## Properties

Name | Type
------------ | -------------
`requestId` | string
`model` | string
`state` | string
`currency` | string
`reserved` | string
`charged` | string
`usage` | [AIUsage](AIUsage.md)
`result` | { [key: string]: any; }
`error` | string

## Example

```typescript
import type { AIRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "requestId": null,
  "model": your-model,
  "state": completed,
  "currency": USD,
  "reserved": 0.0042,
  "charged": 0.0009,
  "usage": null,
  "result": null,
  "error": null,
} satisfies AIRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AIRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


