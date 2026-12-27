
# OpenAITranscription


## Properties

Name | Type
------------ | -------------
`text` | string
`task` | string
`language` | string
`duration` | number
`segments` | Array&lt;{ [key: string]: any; }&gt;
`words` | Array&lt;{ [key: string]: any; }&gt;

## Example

```typescript
import type { OpenAITranscription } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "text": Hello, I am calling about my order.,
  "task": null,
  "language": null,
  "duration": null,
  "segments": null,
  "words": null,
} satisfies OpenAITranscription

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OpenAITranscription
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


