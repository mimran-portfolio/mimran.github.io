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
  const projects=JSON.parse(await fs.readFile(path.join(root,'data/projects.json'),'utf8'));
  const media=projects.flatMap(p=>(p.media||[]).map(m=>({slug:p.slug,...m})));
  for(const asset of media){
   const page=await fs.readFile(path.join(root,'dist/work',asset.slug,'index.html'),'utf8');
   if(asset.reviewOnly){
    assert(!page.includes(asset.src),`Review-only asset leaked into public HTML: ${asset.src}`);
    await assert.rejects(fs.access(path.join(root,'dist',asset.src.slice(1))),{code:'ENOENT'},`Review-only file leaked into public output: ${asset.src}`);
   }else{
    assert(page.includes(asset.src),`Supplied case evidence is missing from its public page: ${asset.slug} ${asset.src}`);
    await fs.access(path.join(root,'dist',asset.src.slice(1)));
   }
  }
  reports.push({base,passed:true,...JSON.parse(await fs.readFile(path.join(root,'checks.json'),'utf8'))});
 }
 // A rebuild must remove stale artifacts, including withdrawn case studies.
 await fs.writeFile(path.join(root,'dist/withdrawn-source.txt'),'sentinel');
 run('scripts/build.mjs',{BASE_PATH:'',SITE_URL:'',PUBLIC_RELEASE:'0'});
 assert(!(await fs.readdir(path.join(root,'dist'))).includes('withdrawn-source.txt'));
 assert((await fs.readFile(path.join(root,'dist/index.html'),'utf8')).includes('noindex,nofollow'));
 run('scripts/check.mjs',{});
 const projects=JSON.parse(await fs.readFile(path.join(root,'data/projects.json'),'utf8'));
 const firstEvidence=projects.flatMap(p=>(p.media||[]).filter(m=>!m.reviewOnly).map(m=>({slug:p.slug,src:m.src})))[0];
 assert(firstEvidence,'Expected supplied case evidence');
 const localCase=await fs.readFile(path.join(root,'dist/work',firstEvidence.slug,'index.html'),'utf8');
 assert(localCase.includes('LOCAL PREVIEW'),'Local preview banner should be visible');
 assert(localCase.indexOf('case-artifacts')<localCase.indexOf('id="context"'),'Evidence gallery should appear before the case narrative');
 assert(localCase.includes(firstEvidence.src),'Local case page should include supplied evidence');
 await fs.access(path.join(root,'dist',firstEvidence.src.slice(1)));
 await fs.writeFile(path.join(root,'deployment-checks.json'),JSON.stringify({reports,suppliedEvidenceIncluded:true,reviewOnlyAssetsExcluded:true,proofGalleriesBeforeNarrative:true,staleArtifactRemoved:true,localPreviewRestored:true},null,2));
 console.log('Root and /portfolio builds, links, canonical URLs, search URLs, sitemap, supplied evidence inclusion, review-only exclusion, proof-first order, and withdrawn-file cleanup passed. Local preview build restored.');
}catch(error){run('scripts/build.mjs',{BASE_PATH:'',SITE_URL:'',PUBLIC_RELEASE:'0'});throw error;}
