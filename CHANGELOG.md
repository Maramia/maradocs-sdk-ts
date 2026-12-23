# Changelog

All notable changes to this project will be documented in this file.

## [1.5.0] - 2026-12-23

### Added

- Structured documents (experimental, may change in any release): `PdfEp.toDocument`, `ImgEp.toDocument` and `EmailEp.toDocument` return a `DocumentHandle` plus `warnings`. `MaraDocsClient.document` exports it with `toDocling`, `toMarkdown` and `toText`; `DataEp.downloadDocling` / `downloadMarkdown` / `downloadText` (and `createDownload*`) download the result. For emails, every PDF, image and attached email becomes its own document (up to depth 3), and attachments that could not be read are counted in `not_converted` and refunded.
- `ApiErrorType.TASK_FAILED` (1): a task failed for a reason that is not the client's fault (a service was unavailable, a timeout). The API answers 503, the credits are refunded, and a retry may succeed.
- `PdfEp.optimize` accepts optional `page_size` (`none` or `a4`). With `a4`, pages are fitted onto DIN A4: larger pages are scaled down, smaller pages are centered on a white A4 page. Default is `none`.
- `ImgEp.orientation` accepts optional `doc_type` (`auto`, `document` or `non_document`). Photos that are not documents are uprighted from scene content, in 90° steps. `auto` (the default) detects which path to use.
- `PdfEp.orientation` accepts optional `rotate_non_document_pages`: also upright pages that are not documents. Default is off.
- `OcrImgOptions.orient` (default true). Set it to false to skip image orientation in the image OCR flow.
- Optional `file_ttl` on `WorkspaceCreateRequest` (seconds, 1 hour to 28 days).

### Changed

- Task-based methods wait up to one hour for a result. They gave up after 20 minutes.
- `Flow.ocrImg` / `Flow.ocrImgHandle` no longer runs a second OCR on the composed PDF. Each image is already a searchable PDF; the second pass added a duplicate invisible text layer and a second OCR charge.
- `Flow.ocrImg` / `Flow.ocrImgHandle` uprights images without a document crop before converting them to PDF. Each such image costs one extra orientation call. Turn off `orient` to skip it.
- **API behavior change**: email validation returns an attached email (.eml or .msg) as one attachment with its own email handle and attachments, up to depth 3. Before, the files of an attached .eml appeared in the outer attachments. Code that reads only the outer attachments has to walk the tree (see `collectPdfHandles` / `collectImgHandles`).

### Fixed

- `Flow.ocrImg` / `Flow.ocrImgHandle` apply `timeout` to every request. Orientation, contrast, OCR, compose and optimize ignored the flow option.

## [1.4.0] - 2026-08-17

### Added

- Optional `use_proxy` / `proxy_url` on the raw API models for the SSE-C encrypting/decrypting proxy.
- `DataEp.createUpload` and `createDownloadPdf` / `Jpeg` / `Png` / `Odt` / `Unvalidated` always mint **proxy-only** capability URLs (`CreateUploadResult` / `CreateDownloadProxyResult`). They never return SSE-C `post_url`/`post_header` or `url`/`headers`. Callers share only `proxy_url` with unauthenticated third parties.
- `CreateUploadResult` and `CreateDownloadProxyResult` re-exported from the package root.

### Changed

- **Breaking**: Maximum `expires_in` on download requests is now **1 hour** (was 7 days), matching the API.
- `upload` / `download*` mint first-party URLs privately and strip `use_proxy` if present; they never call `create*`.

## [1.3.0] - 2026-05-19

### Added

- `MaraDocsClient.audio` and `MaraDocsClient.video` with `AudioEp.validate` and `VideoEp.validate` (async task + poll for `/audio/validate` and `/video/validate`).
- Audio and video Zod models and helpers in `models/audio` and `models/video` (including `okAudio` / `okVideo`).
- `AudioHandle`, `VideoHandle`, `AudioMetadata`, and `VideoMetadata` schemas on `models/misc`.
- `DataEp.virusScan` and `DataEp.downloadMp4`, `downloadMp3`, `downloadWav`, `downloadFlac` (async encode + poll, then presigned GET with progress).
- Optional `RequestOptions` (`{ timeout?: number }`) on task-based `DataEp` methods (`mimeType`, `virusScan`, transcoded downloads) and on `ImgEp`, `PdfEp`, `HtmlEp`, `EmailEp`, `AudioEp`, and `VideoEp` methods that use polling.
- Optional `timeoutMs` on `MaraDocsClient` and `MaraDocsServer` constructors (default timeout for all requests when set).
- `RequestOptions` type re-exported from the package root (`import type { RequestOptions } from '@maramia/maradocs-sdk-ts'`).
- `ImgEp.improveContrast` and matching request/response schemas in `models/img`.
- Barrel exports for `./video` and `./audio` from `models/index`.

### Changed

- `FetchWrapper` now supports per-request timeouts, optional client-level default timeout, and clearer HTTP error handling during `pollResult` (non-202 failures use the same JSON error path as other requests).
- `Flow.ocrImg` / `Flow.ocrImgHandle`: when document extraction finds regions, each crop is oriented and contrast-improved before PDF steps; optional `timeout` on `OcrImgOptions` / `OcrPdfOptions` is passed through to task calls. Pipeline order and steps align with the in-repo API client.
- **Breaking**: `TaskCreatedResponse` uses `tokens_spent` only; `milli_tokens_spent` is no longer on the schema (aligns with the API). Migrate from `milli_tokens_spent` to `tokens_spent`.

## [1.2.0] - 2026-02-22

### Changed
- **Breaking**: `ApiErrorException` properties renamed: `status_code` → `statusCode`, `api_error` → `apiError`
- **Breaking**: `DataEp` callback parameter renamed: `on_progress` → `onProgress` in `upload`, `downloadPdf`, `downloadJpeg`, `downloadPng`, `downloadOdt`, `downloadUnvalidated`

## [1.1.0] - 2026-02-18

### Added
- Progress tracking for download methods (`downloadPdf`, `downloadJpeg`, `downloadPng`, `downloadOdt`, `downloadUnvalidated`) via optional `on_progress` callback
- `DataEp.downloadUnvalidated` for downloading unvalidated files (e.g. email body content)
- `EmailEp.toHtml` and `EmailEp.toPdf` for rendering validated emails to HTML and PDF
- `Flow.ocrImgHandle` and `Flow.ocrPdfHandle` for OCR by handle (enables reuse of validated assets)
- `expires_in` option on download requests (configurable URL expiration, default 5 minutes)
- `name` option on upload requests
- `okImg`, `okPdf`, `okHtml` and `okEmail` helpers for validation responses

### Changed
- **Breaking**: `MaraDocsClient` constructor param `publishableKey` renamed to `workspaceSecret`
- **Breaking**: `AccountSecretKey` renamed to `AccountSecret` in account models
- **Breaking**: `WorkspaceCreateResponse` now returns `workspace_secret` (replaces previous publishable key field)
- Download responses now include `headers` from API (SSE-C); DataEp no longer computes headers client-side
- ImgEp OCR endpoint path: `/img/ocr/pdf` → `/img/ocr/to/pdf`
- Flow pipeline: `img.toPdf` replaced with `img.ocrToPdf`

### Removed
- **Breaking**: `js-md5` dependency removed; DataEp no longer takes `encryption_key` in constructor
