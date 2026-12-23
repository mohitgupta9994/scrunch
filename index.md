# Scrunch — Free image, PDF and video compressor

[Scrunch](https://scrunch.guptamohit.com/) runs in your browser. You can compress a single file or a mixed batch without uploading anything or creating an account. The app is open source and free to use.

## Choosing a preset

| Preset | Target per file | Compression | Image format |
| --- | --- | --- | --- |
| Standard | No limit | Balanced | Same |
| Email | 5 MB | Auto | Same |
| Website | 500 KB | Auto | WebP where supported |
| Portfolio | 2 MB | Light | Same |
| Messaging | 1 MB | Max | Same |

Auto adapts compression to each file. For example, it detects fine edges in screenshots and can favor detail over size. Manual settings include Light, Balanced, Max and Custom. A receipt can have its own settings, independent of the batch. “Use batch” restores the shared settings for that file.

## Fitting a file under a limit

For a 2 MB PDF, Portfolio is a useful starting point. A custom target can be entered in KB or MB. Scrunch uses 1,000 bytes per KB and 1,000,000 bytes per MB. The limit applies to each file individually. A ZIP containing multiple results can exceed it.

Scrunch tries to meet the target. A receipt marked “Over 2 MB” means the result still exceeds a 2 MB limit. “Kept” means the original will be saved with its existing metadata. A file may already fit, or recompression may make it larger.

## Comparing results

- [Images](https://scrunch.guptamohit.com/#images) support JPG, PNG, WebP and AVIF output. For iPhone HEIC photos, **Same** produces JPG. JPG flattens transparent areas onto white. PNG and WebP support transparency. AVIF can save space but may take longer to encode. Converting formats can increase size. Re-encoding removes location tags and can reduce dimensions. Split view supports panning and up to 8× zoom.
- [PDFs](https://scrunch.guptamohit.com/#pdfs) can shrink through page data compression and smaller embedded photos. Text stays selectable if it was selectable in the original. Text-only files may shrink very little. Scrunch retains detected signed originals. Unlock password-protected files first. The preview compares matching pages.
- [Videos](https://scrunch.guptamohit.com/#videos) can be previewed before saving. MP4, MOV, WebM and MKV input support depends on the browser’s codecs. MP4 conversion requires WebCodecs. The original is kept if the result is larger or audio would be lost.

## Saving and privacy

When a batch finishes in the background, the tab title shows **Done** or counts of ready and failed files. Save individual results or download a ZIP of the ready files. Scrunch replaces spaces and special characters with dashes in new filenames. For example, `Team photo.heic` becomes `Team-photo-scrunched.jpg` with **Same**.

File contents stay on your device. Clearing the tray, reloading or closing the tab drops the queue. The browser remembers your compression settings, sound preference and total space saved on export. Sound is on by default.

The hosted app uses cookie-free Vercel Web Analytics for anonymous visits, campaign tags in shared links, file categories and rounded counts of files processed and space saved. Scrunch excludes file names, contents, previews and exact sizes from analytics.

You can [exclude this browser from analytics](https://scrunch.guptamohit.com/#privacy). Scrunch remembers that choice on this device. Before analytics loads, the site checks the request IP against private network exclusions without saving the address in the app.

After **Offline ready** appears, the browser has cached the app and its tools, including AVIF encoding and HEIC decoding. Reopen Scrunch offline in the same browser. **Install Scrunch** is available in supported browsers.

[Common questions](https://scrunch.guptamohit.com/#faq) · [Source code and MIT license](https://github.com/mohitgupta9994/scrunch) · [Mohit Gupta](https://guptamohit.com/)
