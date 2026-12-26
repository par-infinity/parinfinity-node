
# WhatsappTemplate


## Properties

Name | Type
------------ | -------------
`templateId` | string
`templateName` | string
`status` | string
`category` | string
`language` | string
`businessId` | string

## Example

```typescript
import type { WhatsappTemplate } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "templateId": 594425479261596,
  "templateName": order_update,
  "status": APPROVED,
  "category": UTILITY,
  "language": en_US,
  "businessId": 102290129340398,
} satisfies WhatsappTemplate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsappTemplate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


