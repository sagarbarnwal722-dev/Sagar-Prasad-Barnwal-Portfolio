# SecureCode AI API

## Upload and analyze

Upload a source ZIP archive using multipart form field `file`:

```bash
curl -F "file=@project.zip" http://localhost:8000/upload
```

Then submit the returned `upload_id`:

```bash
curl -X POST http://localhost:8000/analyze -H "Content-Type: application/json" -d '{"upload_id":"UPLOAD_ID"}'
```

`POST /github` accepts `{ "repository_url": "https://github.com/owner/repository" }`. Both endpoints immediately return a scan object with `status` and `progress`. Poll `GET /results/{scan_id}` until `status` is `completed` or `failed`.

## Limits and safety

Archives are capped by `MAX_UPLOAD_MB`, reject ZIP-slip paths, and only supported source files under the configured size are scanned. Git clones are shallow and time-limited. Scanner findings are heuristics, not a guarantee of vulnerability absence or presence.
