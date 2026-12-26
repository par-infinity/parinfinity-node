
# NumberPackageCategory


## Properties

Name | Type
------------ | -------------
`categoryId` | string
`nrc` | number
`mrc` | number
`landlineVoiceFee` | number
`mobileVoiceFee` | number
`initialPulse` | number
`incrementalPulse` | number
`smsFee` | number
`defaultChannels` | number
`voiceIn` | boolean
`voiceOut` | boolean
`smsIn` | boolean
`smsOut` | boolean
`fax` | boolean
`emergency` | boolean
`pstn` | boolean
`documentType` | string
`documents` | Array&lt;string&gt;
`deliveryTime` | number
`contractPeriod` | number
`bundle` | string
`includedMinutes` | number
`overagePerMinute` | number
`callerCountryRates` | [Array&lt;CallerCountryRate&gt;](CallerCountryRate.md)
`afterMinutes` | string
`minimumTermMonths` | number
`billing` | string
`renewalDay` | number
`firstInvoice` | string
`includedChannels` | number
`maxChannels` | number
`upgradeable` | boolean
`extraChannelNrc` | number
`extraChannelMrc` | number
`includedFeatures` | Array&lt;string&gt;

## Example

```typescript
import type { NumberPackageCategory } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "categoryId": fc817204-79ee-4af1-b69c-1eccd8ec3935,
  "nrc": 20.12,
  "mrc": 20.12,
  "landlineVoiceFee": 0.05,
  "mobileVoiceFee": 0.05,
  "initialPulse": 60,
  "incrementalPulse": 60,
  "smsFee": 0.05,
  "defaultChannels": 10,
  "voiceIn": true,
  "voiceOut": true,
  "smsIn": false,
  "smsOut": false,
  "fax": true,
  "emergency": false,
  "pstn": false,
  "documentType": local,
  "documents": null,
  "deliveryTime": 5,
  "contractPeriod": 0,
  "bundle": Starter Line,
  "includedMinutes": 198,
  "overagePerMinute": 0.04,
  "callerCountryRates": null,
  "afterMinutes": null,
  "minimumTermMonths": 1,
  "billing": calendar,
  "renewalDay": 1,
  "firstInvoice": Setup + the rest of this month pro rata (monthly charge and minutes) + 1 full month; counted from the day the number is assigned; renews on the 1st of each month,
  "includedChannels": 1,
  "maxChannels": 5,
  "upgradeable": true,
  "extraChannelNrc": 5,
  "extraChannelMrc": 10,
  "includedFeatures": ["Voicemail","Extensions and ring groups"],
} satisfies NumberPackageCategory

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberPackageCategory
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


