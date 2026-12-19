/* Shared validation for backup/restore. No credentials are stored in a snapshot. */
function validateSnapshot12(data){
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const arr=(x,max=100000)=>Array.isArray(x)&&x.length<=max;
 const integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 const str=(x,max=200000)=>typeof x==='string'&&x.length<=max;
 const date=x=>str(x,50)&&Number.isFinite(Date.parse(x));
 const q=x=>obj(x)&&['PPU','PBM'].includes(x.s)&&str(x.t,150)&&str(x.p)&&str(x.q)&&arr(x.o,5)&&x.o.length===5&&x.o.every(v=>str(v))&&integer(x.a,0,4)&&str(x.e)&&str(x.r)&&(!x.level||['Mudah','Sedang','Sulit'].includes(x.level))&&(!x.steps||arr(x.steps,50)&&x.steps.every(v=>str(v)))&&(!x.why||obj(x.why)&&Object.values(x.why).every(v=>str(v)))&&(!x.source||str(x.source,1500)&&/^https:\/\//.test(x.source));
 if(!obj(data)||data.schema!==12||!arr(data.history,10000)||!arr(data.bookmarks,10000)||!arr(data.mistakes,10000)||!arr(data.flash,101)||!obj(data.prefs))return false;
 if(!data.history.every(h=>obj(h)&&str(h.s,150)&&str(h.mode,30)&&integer(h.total,1,1000)&&integer(h.answered,0,h.total)&&integer(h.correct,0,h.answered)&&date(h.date)&&integer(h.seconds,0,315360000)&&obj(h.byTopic)&&Object.keys(h.byTopic).every(k=>!['__proto__','constructor','prototype'].includes(k)&&k.length<=180)&&Object.values(h.byTopic).every(t=>obj(t)&&integer(t.total,1,1000)&&integer(t.correct,0,t.total))&&(!h.attempts12||arr(h.attempts12,1000)&&h.attempts12.every(a=>obj(a)&&str(a.key,180)&&['Mudah','Sedang','Sulit'].includes(a.level)&&typeof a.ok==='boolean'&&typeof a.help==='boolean'&&date(a.at)&&(a.qid===null||integer(a.qid,1,10000))&&(!('sec16' in a)||integer(a.sec16,0,86400))&&(!('confidence16' in a)||[null,'ragu','yakin'].includes(a.confidence16))&&(!('code16' in a)||str(a.code16,100))))))return false;
 if(!data.bookmarks.every(q)||!data.mistakes.every(q)||!data.flash.every(i=>integer(i,0,100)))return false;
 if(!data.history.every(h=>(!('timing16' in h)||arr(h.timing16,1000)&&h.timing16.length===h.total&&h.timing16.every(t=>arr(t,2)&&t.length===2&&integer(t[0],0,86400)&&[-1,0,1].includes(t[1])))&&(!('limit16' in h)||h.limit16===null||integer(h.limit16,1,86400))&&(!('simulation16' in h)||typeof h.simulation16==='boolean')&&(!('editorial16' in h)||typeof h.editorial16==='boolean')))return false;
 if('paperOpened24' in data && (!arr(data.paperOpened24,50)||!data.paperOpened24.every(x=>str(x,6)&&/^(PPU|PBM)-(0[1-9]|1[0-9]|2[0-5])$/.test(x))))return false;
 if(data.history.some(h=>('paper24' in h&&(!str(h.paper24,6)||!/^(PPU|PBM)-(0[1-9]|1[0-9]|2[0-5])$/.test(h.paper24)))||('priorExposure24' in h&&!integer(h.priorExposure24,0,20))))return false;
 return ['Campuran','PPU','PBM'].includes(data.prefs.focus)&&[5,10,15,20,30].includes(data.prefs.daily)&&[70,80,90].includes(data.prefs.target)&&[10,15,20,30,45].includes(data.prefs.minutes);
}
