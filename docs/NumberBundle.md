
# NumberBundle

Sent only for numbers bought as a bundle.

## Properties

Name | Type
------------ | -------------
`key` | string
`name` | string
`categoryId` | string
`includedMinutes` | number
`monthlyMrc` | number
`overagePerMinute` | number
`callerCountryRates` | [Array&lt;CallerCountryRate&gt;](CallerCountryRate.md)
`commitmentMonths` | number
`commitmentStart` | string
`commitmentEnd` | string

## Example

```typescript
import type { NumberBundle } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "key": starter_line,
  "name": Starter Line,
  "categoryId": fc817204-79ee-4af1-b69c-1eccd8ec3935__starter_line,
  "includedMinutes": 198,
  "monthlyMrc": 13.49,
  "overagePerMinute": 0.04,
  "callerCountryRates": null,
  "commitmentMonths": 1,
  "commitmentStart": 01-01-2027,
  "commitmentEnd": 31-01-2027,
} satisfies NumberBundle

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NumberBundle
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


