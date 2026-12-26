
# SmsRecord


## Properties

Name | Type
------------ | -------------
`countryCode` | string
`country` | string
`destination` | string
`messageCount` | string
`message` | string
`status` | string
`direction` | string
`source` | string
`timestamp` | string

## Example

```typescript
import type { SmsRecord } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "countryCode": 1,
  "country": United States,
  "destination": 15553209182,
  "messageCount": 1,
  "message": This is a test message,
  "status": Delivered,
  "direction": null,
  "source": Test,
  "timestamp": 2025-12-08T15:04:27.311,
} satisfies SmsRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


