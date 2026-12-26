
# Media


## Properties

Name | Type
------------ | -------------
`mediaId` | string
`mediaName` | string
`fileType` | string
`displayFileName` | string

## Example

```typescript
import type { Media } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "mediaId": null,
  "mediaName": Price list,
  "fileType": Document,
  "displayFileName": prices.pdf,
} satisfies Media

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Media
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


