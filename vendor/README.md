# Scrunch offline dependencies

The [AVIF encoder](avif/README.md) and [HEIC reader](heic/README.md) are bundled for local and offline use. Their directories contain version and license details.

Each file in the table comes directly from its published npm package. The archives contain the upstream source and license information.

| File | npm package | Path inside package | License |
| --- | --- | --- | --- |
| [jszip.min.js](jszip.min.js) | [jszip@3.10.1](https://www.npmjs.com/package/jszip/v/3.10.1) | `dist/jszip.min.js` | [(MIT OR GPL-3.0-or-later)](licenses/jszip.markdown) |
| [pdf-lib.min.js](pdf-lib.min.js) | [pdf-lib@1.17.1](https://www.npmjs.com/package/pdf-lib/v/1.17.1) | `dist/pdf-lib.min.js` | [MIT](licenses/pdf-lib.md) |
| [mediabunny.js](mediabunny.js) | [mediabunny@1.61.0](https://www.npmjs.com/package/mediabunny/v/1.61.0) | `dist/bundles/mediabunny.cjs` | [MPL-2.0](licenses/mediabunny.txt) |
| [outfit-latin-wght-normal.woff2](outfit-latin-wght-normal.woff2) | [@fontsource-variable/outfit@5.3.1](https://www.npmjs.com/package/@fontsource-variable/outfit/v/5.3.1) | `files/outfit-latin-wght-normal.woff2` | [OFL-1.1](licenses/outfit.txt) |
| [unbounded-latin-wght-normal.woff2](unbounded-latin-wght-normal.woff2) | [@fontsource-variable/unbounded@5.3.1](https://www.npmjs.com/package/@fontsource-variable/unbounded/v/5.3.1) | `files/unbounded-latin-wght-normal.woff2` | [OFL-1.1](licenses/unbounded.txt) |

[Mediabunny source for 1.61.0](https://registry.npmjs.org/mediabunny/-/mediabunny-1.61.0.tgz) is available under the Mozilla Public License 2.0.

The [PDF.js viewer components](pdfjs) use [pdfjs-dist 5.7.284](https://www.npmjs.com/package/pdfjs-dist/v/5.7.284) under the [Apache 2.0 license](pdfjs/LICENSE), including its bundled standard fonts and image decoders. Their license notices are in the corresponding directories.

## SHA-256 checksums

```
acc7e41455a80765b5fd9c7ee1b8078a6d160bbbca455aeae854de65c947d59e  jszip.min.js
0f9a5cad07941f0826586c94e089d89b918c46e5c17cf2d5a3c6f666e3bc694f  pdf-lib.min.js
4af34762b1487641827efced4497f4484673f4da9ca60629b9adb3a152ec0264  mediabunny.js
6c18d579fd87c3776be068b762cbc83fde3acb543d49eabd3ade842eb987e887  outfit-latin-wght-normal.woff2
22f9b928aa3928a896340422b54d690fbb5875c30eae4c106f029c61f2289fd6  unbounded-latin-wght-normal.woff2
```
