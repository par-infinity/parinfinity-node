
# WhatsappNumber


## Properties

Name | Type
------------ | -------------
`phoneNumber` | string
`phoneNumberId` | string
`qualityRating` | string
`numberStatus` | string
`assignedDepartment` | string
`businessId` | string

## Example

```typescript
import type { WhatsappNumber } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "phoneNumber": 15551234567,
  "phoneNumberId": 106540352242922,
  "qualityRating": GREEN,
  "numberStatus": null,
  "assignedDepartment": null,
  "businessId": 102290129340398,
} satisfies WhatsappNumber

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsappNumber
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


