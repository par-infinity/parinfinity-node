
# ChatContentPart


## Properties

Name | Type
------------ | -------------
`type` | string
`text` | string
`imageUrl` | [ChatContentPartImageUrl](ChatContentPartImageUrl.md)

## Example

```typescript
import type { ChatContentPart } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "text": null,
  "imageUrl": null,
} satisfies ChatContentPart

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChatContentPart
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


