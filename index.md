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

Auto adapts compression to each file. Manual settings include Light, Balanced, Max and Custom. A receipt can have its own settings, independent of the batch. “Use batch” restores the shared settings for that file.

## Fitting a file under a limit

For a 2 MB PDF, Portfolio is a useful starting point. A custom target can be entered in KB or MB. Scrunch uses 1,000 bytes per KB and 1,000,000 bytes per MB. The limit applies to each file individually. A ZIP containing multiple results can exceed it.

The target is a goal. A receipt marked “Over target” means the result is still too large. “Kept” means the original will be saved with its existing metadata. A file may already fit, or recompression may make it larger.

## Comparing results

- [Images](https://scrunch.guptamohit.com/#images) support JPG, PNG and WebP output where the browser supports the format. JPG flattens transparent areas onto white. PNG and WebP support transparency. Re-encoding may reduce dimensions and removes location tags. Split view supports panning and up to 8× zoom.
- [PDFs](https://scrunch.guptamohit.com/#pdfs) can shrink through page data compression and smaller embedded photos. Text stays selectable if it was selectable in the original. Text-only files may shrink very little. Scrunch retains detected signed originals. The preview compares matching pages.
- [Videos](https://scrunch.guptamohit.com/#videos) can be previewed before saving. MP4, MOV, WebM and MKV input support depends on the browser’s codecs. MP4 conversion requires WebCodecs. The original is kept if the result is larger or audio would be lost.

## Saving and privacy

Save individual results or download a batch as a ZIP. Clearing the tray, reloading or closing the tab drops the queue. The browser stores a sound preference and a running total of space saved on export. The hosted app uses Vercel Web Analytics for page visits. File contents stay on your device.

After “Offline ready” appears, the browser has cached the tools for offline use. Installation is available in supported browsers.

[Common questions](https://scrunch.guptamohit.com/#faq) · [Source code and MIT license](https://github.com/mohitgupta9994/scrunch) · [Mohit Gupta](https://guptamohit.com/)
