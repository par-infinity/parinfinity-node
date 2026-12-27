
# OpenAIUsage


## Properties

Name | Type
------------ | -------------
`promptTokens` | number
`completionTokens` | number
`totalTokens` | number
`promptTokensDetails` | [OpenAIUsagePromptTokensDetails](OpenAIUsagePromptTokensDetails.md)
`completionTokensDetails` | [OpenAIUsageCompletionTokensDetails](OpenAIUsageCompletionTokensDetails.md)

## Example

```typescript
import type { OpenAIUsage } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "promptTokens": null,
  "completionTokens": null,
  "totalTokens": null,
  "promptTokensDetails": null,
  "completionTokensDetails": null,
} satisfies OpenAIUsage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OpenAIUsage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


