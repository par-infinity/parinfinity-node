
# SendEmailRequest


## Properties

Name | Type
------------ | -------------
`from` | string
`to` | Array&lt;string&gt;
`cc` | Array&lt;string&gt;
`bcc` | Array&lt;string&gt;
`subject` | string
`message` | string
`messageType` | string
`attachments` | Array&lt;string&gt;
`fileNames` | Array&lt;string | null&gt;

## Example

```typescript
import type { SendEmailRequest } from 'parinfinity'

// TODO: Update the object below with actual values
const example = {
  "from": null,
  "to": null,
  "cc": null,
  "bcc": null,
  "subject": null,
  "message": null,
  "messageType": null,
  "attachments": null,
  "fileNames": null,
} satisfies SendEmailRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SendEmailRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


