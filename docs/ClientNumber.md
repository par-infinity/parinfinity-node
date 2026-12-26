
# ClientNumber


## Properties

Name | Type
------------ | -------------
`bundle` | [NumberBundle](NumberBundle.md)
`channels` | number
`contractPeriod` | number
`destinationId` | string
`emergency` | boolean
`fax` | boolean
`id` | string
`number` | string
`orderId` | string
`_package` | [NumberPrice](NumberPrice.md)
`pstn` | boolean
`purchasedOn` | string
`renewalOn` | string
`smsIn` | boolean
`smsOut` | boolean
`status` | string
`voiceForwardDestination` | string
`voiceForwardType` | string
`voiceIn` | boolean
`voiceOut` | boolean

## Example

```typescript
import type { ClientNumber } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "bundle": null,
  "channels": 1,
  "contractPeriod": 30,
  "destinationId": 81c309cb-790d-4db1-a3ac-26175ecfeaab,
  "emergency": true,
  "fax": true,
  "id": 0d5e4eef-7a96-4da6-9a42-22df2758d912,
  "number": 155529812421,
  "orderId": ad324nidas3,
  "_package": null,
  "pstn": true,
  "purchasedOn": 01-01-2024 12:18:16,
  "renewalOn": 01-02-2024 12:18:16,
  "smsIn": true,
  "smsOut": true,
  "status": null,
  "voiceForwardDestination": x.x.x.x,
  "voiceForwardType": null,
  "voiceIn": true,
  "voiceOut": true,
} satisfies ClientNumber

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientNumber
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


