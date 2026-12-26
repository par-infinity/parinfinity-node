
# ListCallRecordingsResponse


## Properties

Name | Type
------------ | -------------
`date` | string
`totalCount` | number
`data` | [Array&lt;CallRecording&gt;](CallRecording.md)
`paging` | [Paging](Paging.md)

## Example

```typescript
import type { ListCallRecordingsResponse } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "date": 06-12-2026,
  "totalCount": 1,
  "data": null,
  "paging": null,
} satisfies ListCallRecordingsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ListCallRecordingsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


