# NumbersApi

All URIs are relative to *https://api.par-infinity.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**inboundCategories**](NumbersApi.md#inboundcategories) | **GET** /inbound/categories/ | Get Categories |
| [**inboundCountries**](NumbersApi.md#inboundcountries) | **GET** /inbound/countries/ | Get Countries |
| [**inboundCountry**](NumbersApi.md#inboundcountry) | **GET** /inbound/countries/{country_id}/ | Get Country |
| [**inboundDestination**](NumbersApi.md#inbounddestination) | **GET** /inbound/destinations/{destination_id}/ | Get Destination |
| [**inboundDestinations**](NumbersApi.md#inbounddestinations) | **GET** /inbound/destinations/ | Get Destinations |
| [**inboundNumber**](NumbersApi.md#inboundnumber) | **GET** /inbound/numbers/{number_id}/ | Get Number |
| [**inboundNumberPatch**](NumbersApi.md#inboundnumberpatch) | **PATCH** /inbound/numbers/{number_id}/ | Update Number |
| [**inboundNumberRelease**](NumbersApi.md#inboundnumberrelease) | **DELETE** /inbound/numbers/{number_id}/ | Release Number |
| [**inboundNumbers**](NumbersApi.md#inboundnumbers) | **GET** /inbound/numbers/ | Get Numbers |
| [**inboundOrder**](NumbersApi.md#inboundorder) | **GET** /inbound/orders/{order_id}/ | Get Order |
| [**inboundOrders**](NumbersApi.md#inboundorders) | **GET** /inbound/orders/ | Get Orders |
| [**inboundPackage**](NumbersApi.md#inboundpackage) | **GET** /inbound/packages/{package_id}/ | Get Package |
| [**inboundPackages**](NumbersApi.md#inboundpackages) | **GET** /inbound/packages/ | Get Packages |
| [**inboundTrunkCreate**](NumbersApi.md#inboundtrunkcreate) | **POST** /inbound/trunks/ | Create Inbound Trunk |
| [**inboundTrunkDelete**](NumbersApi.md#inboundtrunkdelete) | **DELETE** /inbound/trunks/{trunk_id}/ | Delete Inbound Trunk |
| [**inboundTrunkGet**](NumbersApi.md#inboundtrunkget) | **GET** /inbound/trunks/{trunk_id}/ | Get Inbound Trunk |
| [**inboundTrunkUpdate**](NumbersApi.md#inboundtrunkupdate) | **PATCH** /inbound/trunks/{trunk_id}/ | Update Inbound Trunk |
| [**inboundTrunksList**](NumbersApi.md#inboundtrunkslist) | **GET** /inbound/trunks/ | List Inbound Trunks |
| [**inboundTypes**](NumbersApi.md#inboundtypes) | **GET** /inbound/types/ | Get Types |
| [**postInboundOrders**](NumbersApi.md#postinboundorders) | **POST** /inbound/orders/ | Create Order |



## inboundCategories

> GetInboundCategories inboundCategories()

Get Categories

Returns Categories available for Numbers. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundCategoriesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  try {
    const data = await api.inboundCategories();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**GetInboundCategories**](GetInboundCategories.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundCountries

> GetInboundCountriesResponse inboundCountries()

Get Countries

Returns a list of countries where virtual numbers are available. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundCountriesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  try {
    const data = await api.inboundCountries();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**GetInboundCountriesResponse**](GetInboundCountriesResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundCountry

> GetInboundCountryResponse inboundCountry(countryId)

Get Country

Returns country information for the specified country id. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundCountryRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the country
    countryId: countryId_example,
  } satisfies InboundCountryRequest;

  try {
    const data = await api.inboundCountry(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **countryId** | `string` | Unique ID of the country | [Defaults to `undefined`] |

### Return type

[**GetInboundCountryResponse**](GetInboundCountryResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundDestination

> GetInboundDestination inboundDestination(destinationId)

Get Destination

Returns destination information for the specified destination id. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundDestinationRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the destination
    destinationId: destinationId_example,
  } satisfies InboundDestinationRequest;

  try {
    const data = await api.inboundDestination(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **destinationId** | `string` | Unique ID of the destination | [Defaults to `undefined`] |

### Return type

[**GetInboundDestination**](GetInboundDestination.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundDestinations

> GetInboundDestinations inboundDestinations(pageNumber, pageSize, name, destinationType, countryId)

Get Destinations

Returns Destinations for Numbers. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundDestinationsRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
    // string | Filter by destination name (optional)
    name: Aachen,
    // string | Filter by destination type (optional)
    destinationType: toll_free,
    // string | Filter by country id (optional)
    countryId: 98c0e625-a96a-495e-a4eb-da26d5e75a2c,
  } satisfies InboundDestinationsRequest;

  try {
    const data = await api.inboundDestinations(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **name** | `string` | Filter by destination name | [Optional] [Defaults to `undefined`] |
| **destinationType** | `string` | Filter by destination type | [Optional] [Defaults to `undefined`] |
| **countryId** | `string` | Filter by country id | [Optional] [Defaults to `undefined`] |

### Return type

[**GetInboundDestinations**](GetInboundDestinations.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundNumber

> GetInboundNumber inboundNumber(numberId)

Get Number

Get details of specific number. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundNumberRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the Number
    numberId: numberId_example,
  } satisfies InboundNumberRequest;

  try {
    const data = await api.inboundNumber(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **numberId** | `string` | Unique ID of the Number | [Defaults to `undefined`] |

### Return type

[**GetInboundNumber**](GetInboundNumber.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundNumberPatch

> UpdateNumberResponse inboundNumberPatch(numberId, updateNumberRequest)

Update Number

Update where the number\&#39;s incoming calls go. The change is applied to the call routing straight away, the same as saving the number on the Numbers page (office hours set on the page are kept; SMS routing and status are not changed).  - &#x60;extension&#x60;, &#x60;ring_group&#x60;, &#x60;ivr&#x60;: your PBX\&#39;s extension number, ring group ID or IVR menu ID. - &#x60;number&#x60;: the number to forward calls to (digits only). - &#x60;inbound_trunk&#x60;: the &#x60;trunk_id&#x60; of one of your inbound trunks (&#x60;GET /inbound/trunks/&#x60;). - &#x60;ip&#x60;: the &#x60;trunk_id&#x60; of an inbound trunk, or (older form) an IPv4 address: an equivalent inbound trunk is then   created for it.  &#x60;flow&#x60; and an empty type are not accepted (&#x60;422&#x60;): calls must go to a destination. A number with office hours can only forward to &#x60;extension&#x60;, &#x60;ring_group&#x60;, &#x60;ivr&#x60; or &#x60;number&#x60;; turn the office hours off on the Numbers page first. A destination that cannot be used answers &#x60;422&#x60; with the reason. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundNumberPatchRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the Number
    numberId: numberId_example,
    // UpdateNumberRequest
    updateNumberRequest: ...,
  } satisfies InboundNumberPatchRequest;

  try {
    const data = await api.inboundNumberPatch(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **numberId** | `string` | Unique ID of the Number | [Defaults to `undefined`] |
| **updateNumberRequest** | [UpdateNumberRequest](UpdateNumberRequest.md) |  | |

### Return type

[**UpdateNumberResponse**](UpdateNumberResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundNumberRelease

> ReleaseNumberResponse inboundNumberRelease(numberId)

Release Number

Release a number from your account, the same as **Delete** on the portal\&#39;s Numbers page: calls and SMS to it stop straight away, it is removed from your PBX and returned to stock, and a cancellation charge applies by your account\&#39;s number policy (bundle numbers: none). This cannot be undone. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundNumberReleaseRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the Number
    numberId: numberId_example,
  } satisfies InboundNumberReleaseRequest;

  try {
    const data = await api.inboundNumberRelease(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **numberId** | `string` | Unique ID of the Number | [Defaults to `undefined`] |

### Return type

[**ReleaseNumberResponse**](ReleaseNumberResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundNumbers

> GetInboundNumbers inboundNumbers(pageNumber, pageSize, destinationId)

Get Numbers

Get List of Numbers 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundNumbersRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
    // string | Filter by destination id (optional)
    destinationId: destinationId_example,
  } satisfies InboundNumbersRequest;

  try {
    const data = await api.inboundNumbers(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **destinationId** | `string` | Filter by destination id | [Optional] [Defaults to `undefined`] |

### Return type

[**GetInboundNumbers**](GetInboundNumbers.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundOrder

> GetInboundOrder inboundOrder(orderId)

Get Order

Get details of specific order. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundOrderRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the Order
    orderId: orderId_example,
  } satisfies InboundOrderRequest;

  try {
    const data = await api.inboundOrder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **orderId** | `string` | Unique ID of the Order | [Defaults to `undefined`] |

### Return type

[**GetInboundOrder**](GetInboundOrder.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundOrders

> GetInboundOrders inboundOrders(pageNumber, pageSize)

Get Orders

Get List of Orders 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundOrdersRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
  } satisfies InboundOrdersRequest;

  try {
    const data = await api.inboundOrders(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |

### Return type

[**GetInboundOrders**](GetInboundOrders.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundPackage

> GetInboundPackage inboundPackage(packageId)

Get Package

Returns package information for the specified package id. An unknown ID answers &#x60;200&#x60; with an empty &#x60;data&#x60; object. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundPackageRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string | Unique ID of the package
    packageId: packageId_example,
  } satisfies InboundPackageRequest;

  try {
    const data = await api.inboundPackage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **packageId** | `string` | Unique ID of the package | [Defaults to `undefined`] |

### Return type

[**GetInboundPackage**](GetInboundPackage.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundPackages

> GetInboundPackages inboundPackages(pageNumber, pageSize, destinationId, categoryId, countryId)

Get Packages

Get List of Inbound Number Packages 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundPackagesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // number | Page number, starting at 1 (optional)
    pageNumber: 56,
    // number | Items per page (optional)
    pageSize: 56,
    // string | Filter by destination id (optional)
    destinationId: b48a8a9d-0c76-46f1-9348-c988953e51d8,
    // string | Filter by category ID (a UUID from `GET /inbound/categories/`) or, when your account buys bundles, by one bundle: \"<category id>__<plan>\", as returned in `category_id`. (optional)
    categoryId: 235cd147-0cd7-454a-aff5-a5ce93196c38,
    // string | Filter by country id (optional)
    countryId: 98c0e625-a96a-495e-a4eb-da26d5e75a2c,
  } satisfies InboundPackagesRequest;

  try {
    const data = await api.inboundPackages(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | `number` | Page number, starting at 1 | [Optional] [Defaults to `1`] |
| **pageSize** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **destinationId** | `string` | Filter by destination id | [Optional] [Defaults to `undefined`] |
| **categoryId** | `string` | Filter by category ID (a UUID from &#x60;GET /inbound/categories/&#x60;) or, when your account buys bundles, by one bundle: \&quot;&lt;category id&gt;__&lt;plan&gt;\&quot;, as returned in &#x60;category_id&#x60;. | [Optional] [Defaults to `undefined`] |
| **countryId** | `string` | Filter by country id | [Optional] [Defaults to `undefined`] |

### Return type

[**GetInboundPackages**](GetInboundPackages.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTrunkCreate

> CreateInboundTrunkResponse inboundTrunkCreate(createInboundTrunkRequest)

Create Inbound Trunk

Create an inbound trunk. Then point numbers at it with &#x60;PATCH /inbound/numbers/{number_id}/&#x60; (&#x60;voice_forward_type&#x60;: &#x60;inbound_trunk&#x60;, &#x60;voice_forward_destination&#x60;: the &#x60;trunk_id&#x60;) or when ordering numbers. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTrunkCreateRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // CreateInboundTrunkRequest
    createInboundTrunkRequest: ...,
  } satisfies InboundTrunkCreateRequest;

  try {
    const data = await api.inboundTrunkCreate(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createInboundTrunkRequest** | [CreateInboundTrunkRequest](CreateInboundTrunkRequest.md) |  | |

### Return type

[**CreateInboundTrunkResponse**](CreateInboundTrunkResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTrunkDelete

> DeleteInboundTrunkResponse inboundTrunkDelete(trunkId)

Delete Inbound Trunk

Delete a trunk. Refused (&#x60;422&#x60;, with the numbers) while numbers forward to it: change their forwarding first. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTrunkDeleteRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string
    trunkId: trunkId_example,
  } satisfies InboundTrunkDeleteRequest;

  try {
    const data = await api.inboundTrunkDelete(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **trunkId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**DeleteInboundTrunkResponse**](DeleteInboundTrunkResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTrunkGet

> GetInboundTrunkResponse inboundTrunkGet(trunkId)

Get Inbound Trunk

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTrunkGetRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string
    trunkId: trunkId_example,
  } satisfies InboundTrunkGetRequest;

  try {
    const data = await api.inboundTrunkGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **trunkId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**GetInboundTrunkResponse**](GetInboundTrunkResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTrunkUpdate

> UpdateInboundTrunkResponse inboundTrunkUpdate(trunkId, updateInboundTrunkRequest)

Update Inbound Trunk

Change a trunk. Send only the fields to change; the others are kept. Every number forwarding to the trunk is re-routed straight away (&#x60;numbers_updated&#x60;). 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTrunkUpdateRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // string
    trunkId: trunkId_example,
    // UpdateInboundTrunkRequest
    updateInboundTrunkRequest: ...,
  } satisfies InboundTrunkUpdateRequest;

  try {
    const data = await api.inboundTrunkUpdate(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **trunkId** | `string` |  | [Defaults to `undefined`] |
| **updateInboundTrunkRequest** | [UpdateInboundTrunkRequest](UpdateInboundTrunkRequest.md) |  | |

### Return type

[**UpdateInboundTrunkResponse**](UpdateInboundTrunkResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTrunksList

> ListInboundTrunksResponse inboundTrunksList()

List Inbound Trunks

Your inbound trunks: where we deliver calls to your numbers (your server\&#39;s IPs, the transport and how the called number is rewritten). A number uses one when its &#x60;voice_forward_type&#x60; is &#x60;inbound_trunk&#x60; (or &#x60;ip&#x60;) and its &#x60;voice_forward_destination&#x60; is the &#x60;trunk_id&#x60;. The same trunks are on the portal under **Numbers → Inbound trunks**. Enterprise and Wholesale accounts; needs the *numbers* scope. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTrunksListRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  try {
    const data = await api.inboundTrunksList();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**ListInboundTrunksResponse**](ListInboundTrunksResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## inboundTypes

> GetInboundTypes inboundTypes()

Get Types

Returns Types available for Numbers. 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { InboundTypesRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  try {
    const data = await api.inboundTypes();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**GetInboundTypes**](GetInboundTypes.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **401** | Unauthorized |  -  |
| **403** | Forbidden |  -  |
| **405** | Method Not Allowed |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## postInboundOrders

> PostInboundOrder postInboundOrders(createNumberOrderRequest)

Create Order

Create an Order 

### Example

```ts
import {
  Configuration,
  NumbersApi,
} from 'parinfinity';
import type { PostInboundOrdersRequest } from 'parinfinity';

async function example() {
  console.log("🚀 Testing parinfinity SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new NumbersApi(config);

  const body = {
    // CreateNumberOrderRequest
    createNumberOrderRequest: {"package_id":"12345dabuasdni23ndas","category_id":"fc817204-79ee-4af1-b69c-1eccd8ec3935","quantity":1,"channels":1,"kyc_id":"2nbiu298das34","voice_forward_type":"extension","voice_forward_destination":"1234"},
  } satisfies PostInboundOrdersRequest;

  try {
    const data = await api.postInboundOrders(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createNumberOrderRequest** | [CreateNumberOrderRequest](CreateNumberOrderRequest.md) |  | |

### Return type

[**PostInboundOrder**](PostInboundOrder.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Success |  -  |
| **400** | Bad Request |  -  |
| **401** | Unauthorized |  -  |
| **402** | Payment Required |  -  |
| **403** | Forbidden |  -  |
| **404** | Not Found |  -  |
| **405** | Method Not Allowed |  -  |
| **415** | Unsupported Media Type |  -  |
| **422** | Unprocessable Entity |  -  |
| **429** | Too Many Requests |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

