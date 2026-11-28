import assert from 'node:assert/strict';
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:5173';
const queue=['/'];const seen=new Set();
while(queue.length){const path=queue.shift();if(seen.has(path))continue;seen.add(path);const r=await fetch(base+path);assert.equal(r.status,200,path+' status');const html=await r.text();assert.ok(html.includes('<h1'),path+' heading');assert.ok(/<title>[^<]+/.test(html),path+' title');for(const m of html.matchAll(/href="(\/(?!\/)[^"#?]*)/g)){const next=m[1];if(!next.includes('.')&&!next.startsWith('/@')&&!next.startsWith('/api/')&&!next.startsWith('/images/')&&!next.includes('favicon')&&!next.startsWith('/node_modules/')&&!seen.has(next))queue.push(next)}}
assert.equal((await fetch(base+'/products/not-a-system')).status,404);assert.equal((await fetch(base+'/not-a-page')).status,404);
for(const path of ['/sitemap.xml','/robots.txt'])assert.equal((await fetch(base+path)).status,200,path);
const id=crypto.randomUUID();const record={id,name:'Local QA Test',company:'TEST ONLY',phone:'+91 9999999999',email:'qa@example.com',location:'Test City',category:'Facade Systems',projectType:'Commercial',message:'Local integration test. Not a real project.',consent:'on',website:''};
const send=body=>fetch(base+'/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json',Origin:base},body:JSON.stringify(body)});
assert.equal((await send({...record,email:'invalid'})).status,400);
assert.equal((await send({...record,consent:''})).status,400);
assert.equal((await send({...record,website:'bot'})).status,400);
assert.equal((await send({...record,message:'x'.repeat(17000)})).status,413);
const cross=await fetch(base+'/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://untrusted.example'},body:JSON.stringify(record)});assert.equal(cross.status,403);
const success=await send(record);assert.equal(success.status,201,await success.clone().text());const data=await success.json();assert.match(data.reference,/^ZK-[A-F0-9]{8}$/);assert.equal((await send(record)).status,201);
console.log(JSON.stringify({pagesChecked:seen.size,apiValidation:'passed',savedReference:data.reference,testId:id}));
