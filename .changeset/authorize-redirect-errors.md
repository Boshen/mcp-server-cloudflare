---
'@repo/mcp-common': patch
---

If the redirect to Cloudflare sign-in fails while authorizing a client, for example because a storage write fails, `/oauth/authorize` now returns an OAuth `server_error` response and records the error. Before, the failure skipped that handling and returned a plain 500.
