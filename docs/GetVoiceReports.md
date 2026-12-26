
# GetVoiceReports


## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;VoiceCallRecord&gt;](VoiceCallRecord.md)
`totalCount` | number
`pageSize` | number
`pageNumber` | number
`paging` | [Paging](Paging.md)

## Example

```typescript
import type { GetVoiceReports } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "totalCount": 40,
  "pageSize": 10,
  "pageNumber": 1,
  "paging": null,
} satisfies GetVoiceReports

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GetVoiceReports
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


