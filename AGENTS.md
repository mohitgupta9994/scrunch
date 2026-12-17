# Working on Scrunch

Scrunch is a static browser app for compressing photos, PDFs and videos locally. The public app lives at [scrunch.guptamohit.com](https://scrunch.guptamohit.com/). [The product guide](index.md) describes the presets, size targets and export behavior.

## Code and checks

- `index.html` contains the machine, file queue, compression logic and most styles. `controls.css` styles the settings and previews. `compare.js` handles image, PDF and video comparisons.
- Run locally using the [README](README.md). Test mixed batches, individual overrides, missed targets and retained originals with synthetic files. A target is a best effort per file.
- File processing stays on device. Keep file contents, filenames and previews out of telemetry and the service worker cache.
- The offline asset list and cache revision live in `sw.js`. Run `node tools/update-offline.mjs` after changing bundled resources. Check that the app can reopen and preview files offline.

## Public information

The page title, canonical link, social preview and structured data live in the HTML head. Search crawlers use [robots.txt](robots.txt) and [sitemap.xml](sitemap.xml). [llms.txt](llms.txt) links to the Markdown guide for assistants.

When changing formats, presets, privacy or pricing, check the visible feature notes, FAQ, metadata and both public guides against the actual code. The sitemap lists the canonical page. Section links belong in the guides.
