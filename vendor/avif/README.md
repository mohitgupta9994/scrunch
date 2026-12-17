# Local AVIF encoder

Scrunch imports the default encoder from [encode.js](encode.js). The files come from the official npm releases of [@jsquash/avif 2.1.1](https://www.npmjs.com/package/@jsquash/avif/v/2.1.1) and [wasm-feature-detect 1.8.0](https://www.npmjs.com/package/wasm-feature-detect/v/1.8.0).

The encoder uses the local ES module from `wasm-feature-detect/dist/esm/index.js` via a relative import. Both the single-threaded and multithreaded encoder binaries are unchanged. Serve the JavaScript modules, worker and WebAssembly files together at their existing relative paths. The decoder is omitted.

Both packages use Apache 2.0. See the [jSquash license](LICENSE-jsquash.txt) and [wasm-feature-detect license](LICENSE-wasm-feature-detect.txt).
