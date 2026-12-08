import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const run=(script,env)=>execFileSync(process.execPath,[script],{cwd:root,env:{...process.env,...env},encoding:'utf8'});
const reports=[];
try{
 for(const base of ['', '/portfolio']){
  const env={BASE_PATH:base,SITE_URL:'https://portfolio.example',PUBLIC_RELEASE:'1'};
  run('scripts/build.mjs',env);run('scripts/check.mjs',env);
  const home=await fs.readFile(path.join(root,'dist/index.html'),'utf8');
  assert(home.includes(`href="https://portfolio.example${base}/"`),'Canonical must include deployment base');
  const index=JSON.parse(await fs.readFile(path.join(root,'dist/search-index.json'),'utf8'));
  assert(index.every(p=>p.url.startsWith(base+'/work/')),'Search results must stay in deployment base');
  const sitemap=await fs.readFile(path.join(root,'dist/sitemap.xml'),'utf8');
  assert(sitemap.includes(`https://portfolio.example${base}/work/vemoo/`));
  assert(home.includes('index,follow'));
  reports.push({base,passed:true,...JSON.parse(await fs.readFile(path.join(root,'checks.json'),'utf8'))});
 }
 // A rebuild must remove stale artifacts, including withdrawn case studies.
 await fs.writeFile(path.join(root,'dist/withdrawn-source.txt'),'sentinel');
 run('scripts/build.mjs',{BASE_PATH:'',SITE_URL:'',PUBLIC_RELEASE:'0'});
 assert(!(await fs.readdir(path.join(root,'dist'))).includes('withdrawn-source.txt'));
 assert((await fs.readFile(path.join(root,'dist/index.html'),'utf8')).includes('noindex,nofollow'));
 run('scripts/check.mjs',{});
 await fs.writeFile(path.join(root,'deployment-checks.json'),JSON.stringify({reports,staleArtifactRemoved:true,localReviewRestored:true},null,2));
 console.log('Root and /portfolio builds, links, canonical URLs, search URLs, sitemap and withdrawn-file cleanup passed. Local review build restored.');
}catch(error){run('scripts/build.mjs',{BASE_PATH:'',SITE_URL:'',PUBLIC_RELEASE:'0'});throw error;}
