
# RcsSuggestion


## Properties

Name | Type
------------ | -------------
`type` | string
`text` | string
`replyId` | string
`persistent` | boolean
`url` | string
`webview` | string
`phoneNumber` | string
`latitude` | number
`longitude` | number
`label` | string
`query` | string
`title` | string
`description` | string
`startTime` | Date
`endTime` | Date
`copyText` | string
`fallbackUrl` | string

## Example

```typescript
import type { RcsSuggestion } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "text": Copy code,
  "replyId": null,
  "persistent": null,
  "url": null,
  "webview": null,
  "phoneNumber": null,
  "latitude": null,
  "longitude": null,
  "label": null,
  "query": null,
  "title": null,
  "description": null,
  "startTime": null,
  "endTime": null,
  "copyText": null,
  "fallbackUrl": null,
} satisfies RcsSuggestion

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RcsSuggestion
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


