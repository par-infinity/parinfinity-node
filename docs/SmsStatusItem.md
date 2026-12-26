
# SmsStatusItem


## Properties

Name | Type
------------ | -------------
`messageId` | string
`status` | string
`from` | string
`to` | string
`country` | string
`countryCode` | string
`messageCount` | string
`direction` | string
`sentAt` | Date
`deliveryReport` | [SmsStatusItemDeliveryReport](SmsStatusItemDeliveryReport.md)

## Example

```typescript
import type { SmsStatusItem } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "messageId": null,
  "status": DELIVRD,
  "from": ACME,
  "to": 4917612345678,
  "country": null,
  "countryCode": null,
  "messageCount": 1,
  "direction": OUT,
  "sentAt": null,
  "deliveryReport": null,
} satisfies SmsStatusItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsStatusItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


