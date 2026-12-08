import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const types={'/index.html':'text/html','/app.js':'text/javascript','/style.css':'text/css','/questions.json':'application/json','/question-4.png':'image/png','/AI-Engineering-Question-Bank.md':'text/plain','/study-notes.md':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT||3000);
createServer(async(req,res)=>{const path=req.url.split('?')[0]==='/'?'/index.html':req.url.split('?')[0];if(!Object.hasOwn(types,path)){res.writeHead(404);return res.end('Not found');}try{const data=await readFile(new URL('./public'+path,import.meta.url));res.writeHead(200,{'Content-Type':types[path],'X-Content-Type-Options':'nosniff'});res.end(data);}catch{res.writeHead(404);res.end('Not found');}}).listen(port,'127.0.0.1',()=>console.log('AI Engineering Revision: http://127.0.0.1:'+port));
