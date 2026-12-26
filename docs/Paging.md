
# Paging

Links to other pages. Left out when there are no results; `last` and `next` are left out on the last page, `prev` on the first.

## Properties

Name | Type
------------ | -------------
`first` | string
`last` | string
`next` | string
`prev` | string

## Example

```typescript
import type { Paging } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "first": https://api.par-infinity.com/api/v1/.../?page_number=1&page_size=10,
  "last": https://api.par-infinity.com/api/v1/.../?page_number=12&page_size=10,
  "next": https://api.par-infinity.com/api/v1/.../?page_number=5&page_size=10,
  "prev": https://api.par-infinity.com/api/v1/.../?page_number=3&page_size=10,
} satisfies Paging

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Paging
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


