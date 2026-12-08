import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const {base=''}=JSON.parse(await fs.readFile(path.join(dist,'build-info.json'),'utf8'));
const files=[];
async function walk(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,entry.name);if(entry.isDirectory())await walk(f);else files.push(f);}}
await walk(dist);
const failures=[];const titles=new Set();let links=0;let imageCount=0;
for(const file of files.filter(f=>f.endsWith('.html'))){
 const html=await fs.readFile(file,'utf8');const rel=path.relative(dist,file);
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 if(!title||titles.has(title))failures.push(`${rel}: missing or duplicate title`);titles.add(title);
 if((html.match(/<h1[ >]/g)||[]).length!==1)failures.push(`${rel}: expected one h1`);
 if(!html.includes('<meta name="description"'))failures.push(`${rel}: description absent`);
 if(!html.includes('Skip to content'))failures.push(`${rel}: skip link absent`);
 for(const image of html.matchAll(/<img\b[^>]*>/g)){imageCount++;if(!/alt="[^"]*"/.test(image[0]))failures.push(`${rel}: missing alt`);if(/\bsrc=/.test(image[0])&&!/width="\d+" height="\d+"/.test(image[0]))failures.push(`${rel}: image dimensions absent`);}
 for(const match of html.matchAll(/(?:href|src|poster)="([^"#]+)"/g)){
  const ref=match[1];if(!ref.startsWith('/'))continue;links++;
  let pathname=ref.split(/[?#]/)[0];
  if(base&&!pathname.startsWith(base+'/')){failures.push(`${rel}: reference escapes BASE_PATH: ${ref}`);continue;}
  pathname=pathname.slice(base.length);
  const target=path.join(dist,pathname,pathname.endsWith('/')?'index.html':'');
  try{await fs.access(target);}catch{failures.push(`${rel}: missing ${ref}`);}
 }
 for(const match of html.matchAll(/href="#([^"]+)"/g))if(!html.includes(`id="${match[1]}"`))failures.push(`${rel}: broken anchor #${match[1]}`);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 if(ids.length!==new Set(ids).size)failures.push(`${rel}: duplicate HTML id`);
 if(/C:\\\\?Users|Downloads\\|publicationStatus/.test(html))failures.push(`${rel}: private source metadata in HTML`);
 if(/(?:1,375|5\.7M|23K|300\+|500\+|api[_-]?key\s*=)/i.test(html))failures.push(`${rel}: content review required`);
}
const forbidden=files.filter(f=>/\.(pdf|docx|pptx|xlsx|zip|psd|ps1|exe)$/i.test(f));
if(forbidden.length)failures.push('Confidential source file type in public output: '+forbidden.join(', '));
const js=await fs.readFile(path.join(dist,'app.js'));const css=await fs.readFile(path.join(dist,'styles.css'));
const assetSize=(await Promise.all(files.filter(f=>f.endsWith('.webp')).map(async f=>(await fs.stat(f)).size))).reduce((a,b)=>a+b,0);
const scripts=await Promise.all(files.filter(f=>f.endsWith('.js')).map(async f=>({file:path.relative(dist,f),bytes:(await fs.stat(f)).size,gzipBytes:gzipSync(await fs.readFile(f)).length})));
const styles=await Promise.all(files.filter(f=>f.endsWith('.css')).map(async f=>({file:path.relative(dist,f),bytes:(await fs.stat(f)).size,gzipBytes:gzipSync(await fs.readFile(f)).length})));
const report={styles,totalCssGzipBytes:styles.reduce((sum,x)=>sum+x.gzipBytes,0),basePath:base,htmlPages:titles.size,localReferencesChecked:links,imageElements:imageCount,totalWebpBytes:assetSize,javascriptBytes:js.length,javascriptGzipBytes:gzipSync(js).length,scripts,cssBytes:css.length,cssGzipBytes:gzipSync(css).length,failures};
await fs.writeFile(path.join(root,'checks.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));if(failures.length)process.exitCode=1;
