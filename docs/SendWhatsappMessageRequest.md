
# SendWhatsappMessageRequest


## Properties

Name | Type
------------ | -------------
`messageType` | string
`from` | string
`to` | string
`message` | string
`previewUrl` | boolean
`longitude` | string
`latitude` | string
`locationName` | string
`locationAddress` | string
`mediaId` | string
`link` | string
`filename` | string
`templateId` | string
`headerVariable` | string
`bodyVariables` | string
`urlVariable` | string
`interactiveId` | string
`repliedBy` | string

## Example

```typescript
import type { SendWhatsappMessageRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "messageType": text,
  "from": 15551234567,
  "to": 12025550123,
  "message": Hello,
  "previewUrl": null,
  "longitude": null,
  "latitude": null,
  "locationName": null,
  "locationAddress": null,
  "mediaId": null,
  "link": null,
  "filename": null,
  "templateId": null,
  "headerVariable": null,
  "bodyVariables": null,
  "urlVariable": null,
  "interactiveId": null,
  "repliedBy": null,
} satisfies SendWhatsappMessageRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SendWhatsappMessageRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


