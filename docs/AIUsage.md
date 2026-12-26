
# AIUsage


## Properties

Name | Type
------------ | -------------
`inputTokens` | number
`outputTokens` | number
`cachedTokens` | number
`reasoningTokens` | number
`audioSeconds` | number
`tokensKnown` | boolean

## Example

```typescript
import type { AIUsage } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "inputTokens": null,
  "outputTokens": null,
  "cachedTokens": null,
  "reasoningTokens": null,
  "audioSeconds": null,
  "tokensKnown": null,
} satisfies AIUsage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AIUsage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


