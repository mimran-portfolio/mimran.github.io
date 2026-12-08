import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT || 4173);
const {base=''}=JSON.parse(await fs.readFile(path.join(root,'build-info.json'),'utf8'));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.ico':'image/x-icon','.ttf':'font/ttf','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const server = http.createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
  let pathname;
  try { pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch {res.writeHead(400).end();return;}
  if(base){if(pathname===base){res.writeHead(301,{Location:base+'/'}).end();return;}if(!pathname.startsWith(base+'/')){res.writeHead(404).end('Page not found');return;}pathname=pathname.slice(base.length);}
  const location=path.resolve(root, '.'+pathname);
  if(location!==root&&!location.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  let filename=location;
  let status=200;
  try {
    if((await fs.stat(filename)).isDirectory()) filename=path.join(filename,'index.html');
    await fs.access(filename);
  } catch { filename=path.join(root,'404.html');status=404; }
  try {
    const data=await fs.readFile(filename);
    const ext=path.extname(filename);
    const headers={'Content-Type':ext==='.mp4'?'video/mp4':ext==='.jpg'?'image/jpeg':types[ext]||'application/octet-stream','Content-Length':data.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"};
    let body=data;
    if(ext==='.mp4'&&status===200){
      headers['Accept-Ranges']='bytes';
      if(req.headers.range){
        const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        let start=0,end=data.length-1;
        if(match&&(match[1]||match[2])){if(!match[1])start=Math.max(0,data.length-Number(match[2]));else{start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]));}}
        else start=-1;
        if(start<0||start>=data.length||end<start){res.writeHead(416,{'Content-Range':`bytes */${data.length}`}).end();return;}
        status=206;body=data.subarray(start,end+1);headers['Content-Range']=`bytes ${start}-${end}/${data.length}`;headers['Content-Length']=body.length;
      }
    }
    res.writeHead(status,headers);
    res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(500).end('Run npm run build before starting the preview.');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}${base}/`));
