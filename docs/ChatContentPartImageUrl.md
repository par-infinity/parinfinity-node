
# ChatContentPartImageUrl

For `image_url`, only in a `user` message and only with models that accept images. At most 10 images per request.

## Properties

Name | Type
------------ | -------------
`url` | string
`detail` | string

## Example

```typescript
import type { ChatContentPartImageUrl } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "url": null,
  "detail": null,
} satisfies ChatContentPartImageUrl

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChatContentPartImageUrl
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


