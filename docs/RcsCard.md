
# RcsCard

Needs at least a title, a description or a file

## Properties

Name | Type
------------ | -------------
`title` | string
`description` | string
`mediaId` | string
`link` | string
`thumbnail` | string
`altText` | string
`height` | string
`orientation` | string
`imageSide` | string
`suggestions` | [Array&lt;RcsSuggestion&gt;](RcsSuggestion.md)

## Example

```typescript
import type { RcsCard } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "title": null,
  "description": null,
  "mediaId": null,
  "link": null,
  "thumbnail": null,
  "altText": null,
  "height": null,
  "orientation": null,
  "imageSide": null,
  "suggestions": null,
} satisfies RcsCard

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RcsCard
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


