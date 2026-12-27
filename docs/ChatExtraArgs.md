
# ChatExtraArgs

Optional model settings. They can also be given next to `model`, without `extra_args`. No other names are accepted.

## Properties

Name | Type
------------ | -------------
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
import type { ChatExtraArgs } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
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
} satisfies ChatExtraArgs

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChatExtraArgs
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


