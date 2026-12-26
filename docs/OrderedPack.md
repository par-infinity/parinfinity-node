
# OrderedPack


## Properties

Name | Type
------------ | -------------
`country` | string
`destination` | string
`type` | string
`currency` | string
`nrc` | number
`mrc` | number
`voiceIn` | boolean
`voiceOut` | boolean
`smsIn` | boolean
`smsOut` | boolean

## Example

```typescript
import type { OrderedPack } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "country": Australia,
  "destination": Adelaide,
  "type": Fixed,
  "currency": USD,
  "nrc": 20.8,
  "mrc": 30.3,
  "voiceIn": true,
  "voiceOut": true,
  "smsIn": false,
  "smsOut": false,
} satisfies OrderedPack

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderedPack
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


