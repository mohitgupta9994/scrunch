# Scrunch security and privacy

## Report a vulnerability

Please report security issues privately through the repository’s [Security tab](https://github.com/mohitgupta9994/scrunch/security) or contact [Mohit Gupta](https://guptamohit.com/). Include the browser version, steps to reproduce and a synthetic example if possible. Leave personal documents and private media out of reports.

## What stays on the device

Scrunch is a static web app. It processes photos, PDFs and videos in the browser without an account or file upload endpoint. Clearing the tray, reloading or closing the tab removes the queue. Files you downloaded remain on your device.

The browser stores compression settings, the sound preference and a running total of bytes saved on export. The [service worker](sw.js) caches a list of static app resources for offline use. The list excludes selected files, previews and generated outputs.

Re-encoded images omit GPS tags. Files marked **Kept** retain the original bytes and metadata. PDF and video compression can also leave metadata intact. Check sensitive files before sharing.

## Analytics

The hosted site uses Vercel Web Analytics for anonymous, cookie-free visits and usage counts. The `Squeezed` event reports a file category and count range. The `Shared link` event reports the campaign tag in a link, such as `linkedin`. The `Saved` event reports ranges for the number of files and space saved. Scrunch excludes filenames, file contents, previews and exact byte sizes from these events.

[Exclude this browser](https://scrunch.guptamohit.com/#privacy) stores an opt-out in local storage. Scrunch also respects Global Privacy Control and the existing guptamohit.com visit exclusion cookie. These choices prevent analytics from loading and stop further events from open tabs.

On the production domain, [visits.js](visits.js) checks [analytics eligibility](api/analytics.js) before loading the script. The endpoint compares the request address with private HMAC-SHA256 digests and returns only the decision. Scrunch does not save or log the address. The check sends no file data, credentials or referrer. The response bypasses caches. The hosting provider handles infrastructure logs separately.

The Vercel secret `SCRUNCH_EXCLUDED_NETWORKS` contains a random 32-byte key followed by one digest per excluded public address, all hex-encoded and separated by colons. A match covers the devices sharing that address until the address changes. Analytics remains off when configuration or the check is unavailable.

## Site protections

- [Deployment headers](vercel.json) configure HTTPS transport security, block framing and restrict access to the microphone, camera, location and payment APIs.
- Scrunch serves its own fonts, scripts, workers and WebAssembly codecs. The Content Security Policy allows the app’s inline code and WebAssembly. No external CDN is needed for compression or previews.
- The [bundled dependencies](vendor/README.md) include JSZip, pdf-lib, PDF.js and Mediabunny. Scrunch uses `@jsquash/avif@2.1.1` for AVIF encoding and `heic-to@1.6.7` as a fallback HEIC decoder.

Self-hosted deployments should apply equivalent headers and refresh the offline cache after updating dependencies. See the [deployment guide](README.md#deploy).
