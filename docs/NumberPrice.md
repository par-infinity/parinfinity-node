
# NumberPrice


## Properties

Name | Type
------------ | -------------
`nrc` | number
`mrc` | number

## Example

```typescript
import type { NumberPrice } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "nrc": 10.23,
  "mrc": 34.31,
} satisfies NumberPrice

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberPrice
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


