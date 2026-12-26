
# SendWhatsappMessageResponse


## Properties

Name | Type
------------ | -------------
`status` | string
`waId` | string
`id` | string

## Example

```typescript
import type { SendWhatsappMessageResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "status": sent,
  "waId": wamid.HBgLMTIwMjU1NTAxMjM,
  "id": null,
} satisfies SendWhatsappMessageResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SendWhatsappMessageResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


