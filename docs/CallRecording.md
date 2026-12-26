
# CallRecording


## Properties

Name | Type
------------ | -------------
`callId` | string
`originateCallId` | string
`switchCallId` | string
`startTime` | Date
`endTime` | Date
`duration` | number
`caller` | string
`callee` | string
`extension` | string
`direction` | string
`recordingPath` | string

## Example

```typescript
import type { CallRecording } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "callId": null,
  "originateCallId": null,
  "switchCallId": null,
  "startTime": null,
  "endTime": null,
  "duration": 42,
  "caller": null,
  "callee": null,
  "extension": null,
  "direction": null,
  "recordingPath": /api/v1/call/recording/7c1e.../?date=06-12-2026,
} satisfies CallRecording

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CallRecording
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


