// Extracts quiz questions from Code Prodigy (js/course-*.js) and Shukr Quest (questions.json) into qbank.js
const fs=require('fs'),vm=require('vm');const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['a','b','c'])vm.runInContext(fs.readFileSync('code/js/course-'+f+'.js','utf8'),ctx);
const C=ctx.COURSE;
const out=[];C.tracks.forEach(t=>t.lessons.forEach(l=>Object.values(l).filter(Array.isArray).flat().forEach(s=>{if(s&&s.t==='mc'&&!s.code&&s.o.length>=3)out.push({w:'code',tag:t.icon+' '+t.name,q:s.q,a:[s.o[s.a],...s.o.filter((_,i)=>i!==s.a)],why:s.e||''})})));
const sq=JSON.parse(fs.readFileSync('shukr/questions.json','utf8')),sc=JSON.parse(fs.readFileSync('shukr/cards.json','utf8'));
for(const k in sq)sq[k].forEach(q=>out.push({w:'shukr',tag:'🌙 '+sc[k].title,q:q.q,a:q.a,why:q.why}));

// Husband Quest (husband/js/content-*.js declare `const WORLDS`): mc questions only
const hc=vm.createContext({});vm.runInContext(['a','b','c'].map(f=>fs.readFileSync('husband/js/content-'+f+'.js','utf8')).join('\n')+'\n;globalThis.HW=WORLDS;',hc);
hc.HW.forEach(w=>w.lessons.forEach(l=>(l.qs||[]).forEach(q=>{if(Array.isArray(q.o)&&q.o.length>=3)out.push({w:'husband',tag:w.emoji+' '+w.title,q:q.q,a:[q.o[q.a],...q.o.filter((_,i)=>i!==q.a)],why:q.why||''})})));
fs.writeFileSync('qbank.js','window.QBANK='+JSON.stringify(out)+';\n');
fs.writeFileSync('build-cache.json',JSON.stringify({husband:hc.HW.map(w=>({emoji:w.emoji,title:w.title,lessons:w.lessons.map(l=>({id:l.id,title:l.title,card:(l.cards||[])[0]||null}))})),tracks:C.tracks.map(t=>({id:t.id,name:t.name,icon:t.icon,lessons:t.lessons.map(l=>{const f=(l.items||[]).find(s=>s.t==='learn');return{id:l.id,name:l.name,blurb:f?String(f.b).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim():''}})}))}));
