# Local HEIC reader

Scrunch loads the named `heicTo` export on demand. The CSP build includes the decoder and creates its worker from a local blob. A restrictive Content Security Policy must permit blob workers.

`heic-to.js` is the unmodified `dist/csp/heic-to.js` from [Hopper Gee’s heic-to 1.6.7 source package](https://registry.npmjs.org/heic-to/-/heic-to-1.6.7.tgz). Its SHA-256 is `e0a515585872c319c601c33551925c9d5fee31746caf0311291ed7e6364c592c`.

The package includes the worker source, build instructions and esbuild configuration. The header of `src/lib/libheif-without-unsafe-eval.js` identifies the decoder versions below.

| Component | Source and build | License text |
| --- | --- | --- |
| heic-to 1.6.7 | [heic-to](https://github.com/hoppergee/heic-to) | [LGPL](LICENSE) and [GPL](GPL-3.0.txt) |
| libheif 1.23.7 | [libheif](https://github.com/strukturag/libheif/tree/v1.23.7) | [COPYING](libheif-COPYING) |
| libde265 1.0.16 | [libde265](https://github.com/strukturag/libde265/tree/v1.0.16) | [COPYING](libde265-COPYING) |
