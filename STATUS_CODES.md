# HTTP Status Codes

This document lists the HTTP status codes used by the Job Portal API and the
codes that may be useful as the application grows.

## Currently used

| Code | Name | When it is returned |
| --- | --- | --- |
| `200` | OK | A request completed successfully, such as verifying an email address. |
| `201` | Created | A resource was created, such as a new user account. |
| `400` | Bad Request | Request validation failed, an email is already verified, an OTP is invalid or expired, or a resource ID is invalid. |
| `401` | Unauthorized | A JWT is invalid, expired, or not yet valid. |
| `404` | Not Found | The requested route, user, or email-verification record does not exist. |
| `409` | Conflict | A user with the email already exists, or a database value conflicts with a unique constraint. |
| `429` | Too Many Requests | The maximum number of email-verification OTP attempts has been reached. |
| `500` | Internal Server Error | An unexpected server error occurred. |

Error responses have this shape:

```json
{
  "success": false,
  "message": "A description of the error",
  "errors": []
}
```

Validation errors may include field-level details in the `errors` array.

## Relevant as the API grows

These are not currently returned by the backend. Use them only when adding the
corresponding behavior.

| Code | Name | Possible use |
| --- | --- | --- |
| `204` | No Content | A successful operation that intentionally returns no response body, such as deleting a resource. |
| `403` | Forbidden | The user is authenticated but does not have permission to perform an action, such as an applicant trying to manage employer-only resources. |
| `422` | Unprocessable Content | An optional alternative for semantically invalid request data. The current validation middleware uses `400`; keep that behavior unless the API deliberately adopts `422`. |
| `503` | Service Unavailable | A temporary outage prevents the API from serving requests, such as planned maintenance. |
