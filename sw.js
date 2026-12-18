// Refresh the asset list and revision with node tools/update-offline.mjs.
const PREFIX='scrunch-static-';
const CACHE=PREFIX+'c0afc947fee516';
const assets=[
  "index.html",
  "controls.css",
  "compare.js",
  "visits.js",
  "manifest.webmanifest",
  "favicon.svg",
  "favicon.png",
  "favicon-48.png",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "vendor/avif/codec/enc/avif_enc.js",
  "vendor/avif/codec/enc/avif_enc.wasm",
  "vendor/avif/codec/enc/avif_enc_mt.js",
  "vendor/avif/codec/enc/avif_enc_mt.wasm",
  "vendor/avif/codec/enc/avif_enc_mt.worker.mjs",
  "vendor/avif/encode.js",
  "vendor/avif/meta.js",
  "vendor/avif/utils.js",
  "vendor/avif/wasm-feature-detect.js",
  "vendor/heic/heic-to.js",
  "vendor/jszip.min.js",
  "vendor/mediabunny.js",
  "vendor/outfit-latin-wght-normal.woff2",
  "vendor/pdf-lib.min.js",
  "vendor/pdfjs/pdf.min.mjs",
  "vendor/pdfjs/pdf.worker.min.mjs",
  "vendor/pdfjs/standard_fonts/FoxitDingbats.pfb",
  "vendor/pdfjs/standard_fonts/FoxitFixed.pfb",
  "vendor/pdfjs/standard_fonts/FoxitFixedBold.pfb",
  "vendor/pdfjs/standard_fonts/FoxitFixedBoldItalic.pfb",
  "vendor/pdfjs/standard_fonts/FoxitFixedItalic.pfb",
  "vendor/pdfjs/standard_fonts/FoxitSerif.pfb",
  "vendor/pdfjs/standard_fonts/FoxitSerifBold.pfb",
  "vendor/pdfjs/standard_fonts/FoxitSerifBoldItalic.pfb",
  "vendor/pdfjs/standard_fonts/FoxitSerifItalic.pfb",
  "vendor/pdfjs/standard_fonts/FoxitSymbol.pfb",
  "vendor/pdfjs/standard_fonts/LiberationSans-Bold.ttf",
  "vendor/pdfjs/standard_fonts/LiberationSans-BoldItalic.ttf",
  "vendor/pdfjs/standard_fonts/LiberationSans-Italic.ttf",
  "vendor/pdfjs/standard_fonts/LiberationSans-Regular.ttf",
  "vendor/pdfjs/wasm/jbig2.wasm",
  "vendor/pdfjs/wasm/jbig2_nowasm_fallback.js",
  "vendor/pdfjs/wasm/openjpeg.wasm",
  "vendor/pdfjs/wasm/openjpeg_nowasm_fallback.js",
  "vendor/pdfjs/wasm/qcms_bg.wasm",
  "vendor/unbounded-latin-wght-normal.woff2"
];
const base=self.registration.scope;
const urls=new Set(assets.map(path=>new URL(path,base).href));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(assets.map(path=>new Request(new URL(path,base),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith(PREFIX) && name!==CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET' || request.headers.has('range')) return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;
  url.search='';
  const index=new URL('index.html',base).href;
  const key=url.href===base?index:url.href;
  if(!urls.has(key)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    // Pick up changes on the first online visit after a release. Large,
    // versioned dependencies are read directly from the installed cache.
    if(!key.startsWith(new URL('vendor/',base).href)){
      try{
        const live=await fetch(request,{cache:'no-cache'});
        if(live.ok) return live;
      }catch{ /* The static copy is available offline. */ }
    }
    return await cache.match(key) || fetch(request);
  })());
});
