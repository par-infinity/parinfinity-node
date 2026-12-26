
# PostVoiceCall


## Properties

Name | Type
------------ | -------------
`status` | string
`message` | string
`originateCallId` | string

## Example

```typescript
import type { PostVoiceCall } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": ok,
  "message": Call Originated,
  "originateCallId": 3f0c8a52-5d1e-4b8e-9c55-2b6f8f1d7a10,
} satisfies PostVoiceCall

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PostVoiceCall
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


