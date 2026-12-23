# Scrunch

[Scrunch](https://scrunch.guptamohit.com/) is an open-source image, PDF and video compressor for desktop and mobile browsers. It processes files on your device without uploads or an account. Scrunch is free forever, with no ads, watermarks, paid tiers or file-count quotas. Batch size depends on available memory.

## Compress a batch

Choose, drop or paste files. Start with **Email**, **Website**, **Portfolio** or **Messaging**. **Auto** adapts to each file. For manual control, choose Light, Balanced, Max or Custom. The [compression guide](index.md) lists the presets and size targets.

A size target applies to **each file**. If Scrunch can’t meet it, the receipt shows the best result it found and marks it over target. Adjust one receipt independently, retry a failed file or download the results individually or as a ZIP. New copies use tidy filenames such as `Team-photo-scrunched.jpg`. If a file fails, the readout and background tab title show the failure count. Only ready files go into the ZIP.

- **Images** — Export JPG, PNG, WebP or AVIF. **Same** converts iPhone HEIC photos to JPG. Auto detects graphics and fine detail. Compare versions with split view, pan and zoom. Re-encoded images are capped at about 16 megapixels and omit location tags. Format conversions can produce larger files.
- **PDFs** — Compare pages before and after compression. Scrunch compacts page data and eligible images while preserving selectable text. It keeps the original when it detects a signature or can’t verify a smaller copy. Unlock password-protected PDFs first.
- **Videos** — Preview the result before saving. MP4 encoding requires WebCodecs and compatible browser codecs. Scrunch keeps the original if it’s smaller or conversion would lose audio.

## Privacy and offline use

Clearing the tray, reloading or closing the tab removes the queue. Kept originals retain their metadata. The browser remembers compression settings, sound preference and total bytes saved on export. Sound is on by default.

The hosted site uses cookie-free Vercel Web Analytics for anonymous visits, campaign tags in shared links, file categories and rounded counts of files processed and space saved. Scrunch excludes filenames, file contents, previews and exact sizes from analytics. You can [exclude this browser](https://scrunch.guptamohit.com/#privacy) across networks. See [Security](SECURITY.md) for the network check and private reporting.

Open Scrunch online and wait for **Offline ready**. The service worker caches the app, fonts and [bundled libraries](vendor/README.md), including WebAssembly codecs for AVIF output and HEIC decoding. You can then reopen Scrunch without a connection. **Install Scrunch** appears when the browser offers installation.

## Run locally

From the repository root, start a static server and open [localhost](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Deploy

After changing static assets, refresh the cache revision in `sw.js` with Node.js 22.14 or later.

```sh
node tools/update-offline.mjs
```

Serve these files together at the root of an HTTPS static host. Keep the directory structure intact. Vercel uses the headers in [vercel.json](vercel.json). Other hosts can apply equivalent headers and should serve JavaScript modules and WebAssembly with their correct media types.

- `index.html`, `controls.css`, `compare.js`, `visits.js`, `sw.js`, `manifest.webmanifest` and the entire `vendor/` directory
- `favicon.svg`, `favicon.png`, `favicon-48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` and `scrunch-share.jpg`
- [llms.txt](llms.txt) and the [Markdown guide](index.md) for AI assistants, [robots.txt](robots.txt) for crawlers and [sitemap.xml](sitemap.xml) for search engines

For a different domain, update the absolute URLs in the page metadata and public discovery files before refreshing the cache. Analytics is disabled on other domains. The production-only [network check](api/analytics.js) is optional for self-hosting and independent of compression.

## License

[MIT](LICENSE) © 2026 [Mohit Gupta](https://guptamohit.com) · [LinkedIn](https://www.linkedin.com/in/mohit9994)
