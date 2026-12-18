// Update the static cache from the repository root before publishing a release.
import {createHash} from 'node:crypto';
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const assets=[
  'index.html','controls.css','compare.js','visits.js','manifest.webmanifest',
  'favicon.svg','favicon.png','favicon-48.png','apple-touch-icon.png','icon-192.png','icon-512.png',
  ...readdirSync(resolve(root,'vendor'),{recursive:true,withFileTypes:true})
    .filter(file=>file.isFile() && /\.(m?js|woff2|ttf|pfb|wasm)$/.test(file.name))
    .map(file=>resolve(file.parentPath,file.name).slice(root.length).split(sep).join('/')).sort()
];
const hash=createHash('sha256');
for(const asset of assets) hash.update(asset).update(readFileSync(resolve(root,asset)));
const revision=hash.digest('hex').slice(0,14);
const worker=resolve(root,'sw.js');
const source=readFileSync(worker,'utf8');
const block=/const CACHE=PREFIX\+'\w+';\nconst assets=\[[\s\S]*?\];/;
if(!block.test(source)) throw new Error('Expected the cache declaration in sw.js');
const next=source.replace(block,"const CACHE=PREFIX+'"+revision+"';\nconst assets="+JSON.stringify(assets,null,2)+";");
if(source!==next) writeFileSync(worker,next);
