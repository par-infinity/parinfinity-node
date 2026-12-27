
# SendRcsMessageRequest


## Properties

Name | Type
------------ | -------------
`from` | string
`to` | string
`messageType` | string
`trafficType` | string
`ttl` | number
`message` | string
`mediaId` | string
`link` | string
`thumbnail` | string
`card` | [RcsCard](RcsCard.md)
`cards` | [Array&lt;RcsCard&gt;](RcsCard.md)
`cardWidth` | string
`fit` | boolean
`templateId` | string
`variables` | Array&lt;string&gt;
`suggestions` | [Array&lt;RcsSuggestion&gt;](RcsSuggestion.md)

## Example

```typescript
import type { SendRcsMessageRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "from": my-agent,
  "to": 12025550123,
  "messageType": null,
  "trafficType": null,
  "ttl": null,
  "message": null,
  "mediaId": null,
  "link": null,
  "thumbnail": null,
  "card": null,
  "cards": null,
  "cardWidth": null,
  "fit": null,
  "templateId": null,
  "variables": null,
  "suggestions": null,
} satisfies SendRcsMessageRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SendRcsMessageRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


