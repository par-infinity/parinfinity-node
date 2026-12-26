
# WhatsappBusiness


## Properties

Name | Type
------------ | -------------
`businessId` | string
`businessName` | string
`messageTemplateNamespace` | string
`userTimezone` | string
`businessManagerId` | string

## Example

```typescript
import type { WhatsappBusiness } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "businessId": 102290129340398,
  "businessName": Test company,
  "messageTemplateNamespace": null,
  "userTimezone": null,
  "businessManagerId": null,
} satisfies WhatsappBusiness

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsappBusiness
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


