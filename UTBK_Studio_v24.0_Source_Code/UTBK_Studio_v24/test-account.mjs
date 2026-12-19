import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import vm from 'node:vm';
import worker from './dist/server/index.js';
const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync('drizzle/0000_progress.sql','utf8'));
const env={DB:{prepare(query){
 return {bind(...args){
  return {async first(){return sql.prepare(query).get(...args)},
   async run(){const res=sql.prepare(query).run(...args);return {meta:{changes:res.changes}}}};
 }};
}}};
const state=new Map(),calls=[];
const elements={app:{},nav:{},toast:{classList:{add(){},remove(){}}}};
const context=vm.createContext({console,assert,TextEncoder,AbortController,setTimeout,clearTimeout,setInterval(){},document:{getElementById:id=>elements[id],body:{classList:{toggle(){}}},addEventListener(){}},localStorage:{getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,v),removeItem:k=>state.delete(k)},window:{scrollTo(){}},confirm(){throw Error('Native confirm is blocked in this test')},async fetch(path,opts){calls.push(opts.method);return worker.fetch(new Request('https://local.test'+path,{...opts,headers:{...opts.headers,'oai-authenticated-user-id':'synthetic-user'}}),env)}});
for(const file of ['bank.js','generator.js','advanced.js','mass-bank.js','quality-cases.js','curriculum.js','app.js','more-cards.js','experience.js','quality.js','snapshot.js','adaptive.js','account.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
await vm.runInContext(`(async()=>{
 page='account';await refreshCloud12();
 assert(cloud12.authenticated);assert.equal(cloud12.revision,0);
 prefs12.daily=20;await pushCloud12();assert(cloud12.revision>0);assert(cloud12.notice.includes('berhasil'));
 const revision=cloud12.revision;
 prefs12.daily=5;
 pullCloud12();assert.equal(pendingAccount12.kind,'pull');assert($('app').innerHTML.includes('Ya, pulihkan cadangan'));assert.equal(prefs12.daily,5);
 resolveAccount12(false);assert.equal(pendingAccount12,null);assert.equal(prefs12.daily,5);assert.equal(cloud12.revision,revision);
 pullCloud12();await resolveAccount12(true);assert.equal(prefs12.daily,20);assert(cloud12.notice.includes('dipulihkan'));
 deleteCloud12();assert($('app').innerHTML.includes('Ya, hapus cadangan'));resolveAccount12(false);assert.equal(cloud12.revision,revision);
 prefs12.daily=15;pushCloud12();assert.equal(pendingAccount12.kind,'push');await resolveAccount12(true);assert(cloud12.revision>revision);
 deleteCloud12();await resolveAccount12(true);assert.equal(cloud12.revision,0);assert.equal(prefs12.daily,15);assert(cloud12.notice.includes('dihapus'));assert($('app').innerHTML.includes('Belum ada cadangan akun.'));
 const local=snapshot12();local.prefs={...local.prefs,daily:30};await importBackup12({files:[{size:100,text:async()=>JSON.stringify(local)}],value:'file'});
 assert.equal(pendingAccount12.kind,'import');resolveAccount12(true);assert.equal(prefs12.daily,30);
})()`,context);
assert.deepEqual(calls,['GET','PUT','GET','PUT','DELETE']);
assert.equal(sql.prepare('SELECT COUNT(*) n FROM progress_backups').get().n,0);
console.log('Account integration passed: native confirm unavailable; restore, cancel, overwrite, delete, import and local data preservation tested using synthetic data.');
