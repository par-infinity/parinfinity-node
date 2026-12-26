
# ClientKYC

An `individual` KYC has no company fields; a `business` KYC has no `personal_tax_id`, `passport_number` and `country_residence`.

## Properties

Name | Type
------------ | -------------
`id` | string
`kycType` | string
`dateSubmitted` | string
`expiryDate` | string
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
`nationalIdNumber` | string
`status` | string
`taxId` | string
`docs` | [Array&lt;KYCDocument&gt;](KYCDocument.md)

## Example

```typescript
import type { ClientKYC } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "id": 2d79c31a-a55c-5bb7-9ea3-eb0e2e26d3ba,
  "kycType": null,
  "dateSubmitted": 07-02-2025 04:28:59,
  "expiryDate": 07-02-2026 04:28:59,
  "firstName": first,
  "lastName": last,
  "phoneNumber": 123456789,
  "emailId": test@test.com,
  "personalTaxId": 9999999,
  "passportNumber": 8snjnsd83,
  "countryResidence": USA,
  "birthPlace": USA,
  "dateOfBirth": 1998-01-31,
  "companyName": Test Company,
  "registrationNumber": APMXXXX,
  "taxNumber": APMXXXX,
  "countryOfIncorporation": USA,
  "companyWebsite": USA,
  "companyAddress": Floor A Building B City C Country D 11111,
  "description": Software Company,
  "nationalIdNumber": DASMOXXXX,
  "status": Pending,
  "taxId": null,
  "docs": null,
} satisfies ClientKYC

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientKYC
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


