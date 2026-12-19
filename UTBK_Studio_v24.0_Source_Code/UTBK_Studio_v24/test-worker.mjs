import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import worker from './dist/server/index.js';
const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync('drizzle/0000_progress.sql','utf8'));
const env={DB:{prepare(query){
 return {bind(...args){
  return {async first(){return sql.prepare(query).get(...args)},
   async run(){const res=sql.prepare(query).run(...args);return {meta:{changes:res.changes}}}};
 }};
}}};
const base='https://site.test';
const snapshot={schema:12,history:[],bookmarks:[],mistakes:[],flash:[],prefs:{focus:'Campuran',daily:10,target:80,minutes:15}};
async function call(method='GET',user='user-a',body=null,headers={}){const r=await worker.fetch(new Request(base+'/api/progress',{method,headers:{...(user?{'oai-authenticated-user-id':user}:{}),'Content-Type':'application/json',...headers},...(body?{body:JSON.stringify(body)}:{})}),env);return [r.status,await r.json()]}
assert.equal((await call('GET',null))[0],401);
assert.equal((await call('PUT',null,{revision:0,snapshot}))[0],401);
assert.equal((await call('GET'))[1].revision,0);
assert.equal((await call('PUT','user-a',{revision:0,snapshot},{origin:'https://wrong.test'}))[0],403);
assert.equal((await call('PUT','user-a',{revision:0,snapshot:{schema:12}}))[0],400);
let [status,a]=await call('PUT','user-a',{revision:0,snapshot});assert.equal(status,200);assert(a.revision>0);
assert.equal((await call('GET'))[1].snapshot.schema,12);
assert.equal((await call('GET','user-b'))[1].snapshot,null);
assert.equal((await call('PUT','user-a',{revision:0,snapshot}))[0],409);
assert.equal((await call('DELETE','user-b',{revision:a.revision}))[0],409);
snapshot.prefs.daily=20;let [st,b]=await call('PUT','user-a',{revision:a.revision,snapshot});assert.equal(st,200);assert(b.revision>a.revision);
assert.equal((await call('GET'))[1].snapshot.prefs.daily,20);
assert.equal((await call('DELETE','user-a',{revision:a.revision}))[0],409);
assert.equal((await call('DELETE','user-a',{revision:b.revision}))[0],200);
assert.equal((await call('GET'))[1].snapshot,null);
let html=await worker.fetch(new Request(base+'/'),env);assert.equal(html.status,200);assert((await html.text()).includes('Adaptive learning'));
console.log('Worker: real SQLite migration, auth rejection, cross-origin rejection, validation, create/read/update/delete, conflict, per-user isolation, and HTML all passed.');
