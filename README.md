# Scrunch

[Scrunch](https://scrunch.guptamohit.com/) is a free, open-source image, PDF and video compressor that runs in your browser. It works offline and processes files on your device without an account or file uploads.

## Compress a batch

Choose, drop or paste files. Start with **Email**, **Website**, **Portfolio** or **Messaging**. **Auto** adapts to each file. For manual control, choose Light, Balanced, Max or Custom.

A size target applies to **each file**. If Scrunch can’t meet it, the receipt shows the best result it found and marks it over target. Adjust one receipt independently, retry a failed file or download the results individually or as a ZIP.

- **Images** — Compare fine details with split view, pan and zoom. Re-encoded images are capped at about 16 megapixels. JPG uses a white background. PNG and WebP support transparency. **Same** keeps the original if re-encoding would increase its size. Format conversions can produce larger files.
- **PDFs** — Compare pages before and after compression. Scrunch compacts page data and eligible images while preserving selectable text. It keeps the original when it detects a signature or can’t verify a smaller copy. Unlock password-protected PDFs first.
- **Videos** — Preview the result before saving. MP4 encoding requires WebCodecs and compatible browser codecs. Scrunch keeps the original if it’s smaller or conversion would lose audio.

## Privacy and offline use

The queue lives in the tab until you clear it, reload or close it. Original files retain their metadata. Local storage holds the sound preference and a running total of bytes saved on export. The hosted site uses Vercel Web Analytics for page visits.

Open Scrunch online and wait for **Offline ready**. The service worker caches the app, fonts and [bundled libraries](vendor/README.md). You can then reopen Scrunch without a connection. **Install Scrunch** appears when the browser offers installation.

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

Serve these files together at the root of an HTTPS static host. Keep the directory structure intact.

- `index.html`, `controls.css`, `compare.js`, `sw.js`, `manifest.webmanifest` and the entire `vendor/` directory
- `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` and `scrunch-share.jpg`
- [llms.txt](llms.txt) and the [Markdown guide](index.md) for AI assistants, [robots.txt](robots.txt) for crawlers and [sitemap.xml](sitemap.xml) for search engines

For a different domain, update the absolute URLs in the page metadata and public discovery files before refreshing the cache.

## License

[MIT](LICENSE) © 2026 [Mohit Gupta](https://guptamohit.com) · [LinkedIn](https://www.linkedin.com/in/mohit9994)
