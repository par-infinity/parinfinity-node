
# WhatsappInteractive


## Properties

Name | Type
------------ | -------------
`interactiveId` | string
`interactiveName` | string
`interactiveType` | string

## Example

```typescript
import type { WhatsappInteractive } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "interactiveId": null,
  "interactiveName": Main menu,
  "interactiveType": button,
} satisfies WhatsappInteractive

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsappInteractive
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


