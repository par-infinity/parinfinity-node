
# CreateKYCRequest


## Properties

Name | Type
------------ | -------------
`kycType` | string
`firstName` | string
`lastName` | string
`phoneNumber` | string
`emailId` | string
`personalTaxId` | string
`passportNumber` | string
`countryResidence` | string
`birthPlace` | string
`dateOfBirth` | string
`companyName` | string
`registrationNumber` | string
`taxNumber` | string
`countryOfIncorporation` | string
`companyWebsite` | string
`companyAddress` | string
`description` | string
`taxId` | string
`nationalIdNumber` | string

## Example

```typescript
import type { CreateKYCRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "kycType": null,
  "firstName": first,
  "lastName": last,
  "phoneNumber": 15553192312,
  "emailId": test@test.com,
  "personalTaxId": ABCSXXXXX,
  "passportNumber": ABCSXXXXX,
  "countryResidence": USA,
  "birthPlace": USA,
  "dateOfBirth": 1990-12-31,
  "companyName": Test company,
  "registrationNumber": XNOAXXXXXX,
  "taxNumber": DNAPMXXXXX,
  "countryOfIncorporation": USA,
  "companyWebsite": www.test.com,
  "companyAddress": Floor A Building B City C Country D 11111,
  "description": Software Company,
  "taxId": SFFSDFXXX,
  "nationalIdNumber": VMAXXXX,
} satisfies CreateKYCRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateKYCRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


