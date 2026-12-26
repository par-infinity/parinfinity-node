
# VoiceCallRecord


## Properties

Name | Type
------------ | -------------
`detectedCallerid` | string
`caller` | string
`inCallee` | string
`callee` | string
`srcIp` | string
`clientIp` | string
`codec` | string
`client` | string
`clientAccount` | string
`countryCode` | string
`areaCode` | string
`areacode` | string
`country` | string
`startTime` | Date
`answerTime` | Date
`endTime` | Date
`callDuration` | number
`clientChargedDuration` | number
`clientCharges` | number
`extension` | string
`failReason` | [VoiceCallRecordFailReason](VoiceCallRecordFailReason.md)
`terminationReason` | [VoiceCallRecordTerminationReason](VoiceCallRecordTerminationReason.md)
`hangupSide` | string
`direction` | string
`callDirection` | string
`calleeType` | [VoiceCallRecordCalleeType](VoiceCallRecordCalleeType.md)
`callId` | string
`recording` | boolean

## Example

```typescript
import type { VoiceCallRecord } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "detectedCallerid": 441111111111,
  "caller": 441111111111,
  "inCallee": 442222222222,
  "callee": 442222222222,
  "srcIp": 192.0.2.10,
  "clientIp": 192.0.2.10,
  "codec": PCMA,
  "client": client-account,
  "clientAccount": client-account,
  "countryCode": 44,
  "areaCode": 44,
  "areacode": 44,
  "country": United Kingdom(44),
  "startTime": null,
  "answerTime": null,
  "endTime": null,
  "callDuration": 60,
  "clientChargedDuration": 60,
  "clientCharges": 0.123456,
  "extension": 1001,
  "failReason": null,
  "terminationReason": null,
  "hangupSide": Caller,
  "direction": null,
  "callDirection": OUT,
  "calleeType": null,
  "callId": null,
  "recording": null,
} satisfies VoiceCallRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VoiceCallRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


