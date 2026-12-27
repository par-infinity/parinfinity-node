
# RcsTemplate


## Properties

Name | Type
------------ | -------------
`templateId` | string
`name` | string
`trafficType` | string
`variables` | number
`message` | object

## Example

```typescript
import type { RcsTemplate } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "templateId": null,
  "name": null,
  "trafficType": null,
  "variables": null,
  "message": null,
} satisfies RcsTemplate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RcsTemplate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


