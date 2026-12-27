
# OpenAIChatRequest

The chat request of OpenAI. A field or value that is not supported is refused with `400`, never ignored.

## Properties

Name | Type
------------ | -------------
`model` | string
`messages` | [Array&lt;ChatMessage&gt;](ChatMessage.md)
`maxTokens` | number
`maxCompletionTokens` | number
`stream` | boolean
`streamOptions` | [OpenAIChatRequestStreamOptions](OpenAIChatRequestStreamOptions.md)
`user` | string
`temperature` | number
`topP` | number
`seed` | number
`stop` | [ChatExtraArgsStop](ChatExtraArgsStop.md)
`tools` | Array&lt;{ [key: string]: any; }&gt;
`toolChoice` | [ChatExtraArgsToolChoice](ChatExtraArgsToolChoice.md)
`responseFormat` | { [key: string]: any; }
`frequencyPenalty` | number
`presencePenalty` | number
`parallelToolCalls` | boolean

## Example

```typescript
import type { OpenAIChatRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "model": your-model,
  "messages": [{"role":"user","content":"Hello"}],
  "maxTokens": null,
  "maxCompletionTokens": null,
  "stream": null,
  "streamOptions": null,
  "user": null,
  "temperature": null,
  "topP": null,
  "seed": null,
  "stop": null,
  "tools": null,
  "toolChoice": null,
  "responseFormat": null,
  "frequencyPenalty": null,
  "presencePenalty": null,
  "parallelToolCalls": null,
} satisfies OpenAIChatRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OpenAIChatRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


