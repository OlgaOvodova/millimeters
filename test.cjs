const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let saved,main={},blob
let ctx=vm.createContext({console,assert,crypto:globalThis.crypto,structuredClone,window:{scrollTo(){}},localStorage:{getItem:()=>saved,setItem:(k,v)=>saved=v},document:{getElementById:()=>null,querySelector:()=>main,createElement:()=>({click(){}})},Blob,URL:{createObjectURL:b=>{blob=b}},setTimeout:()=>{},confirm:()=>true,alert:msg=>{throw Error(msg)}})
const src=['engine.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
vm.runInContext(src,ctx)
vm.runInContext(`
console.log(unique(words.flat()).length,pics.length)
assert(unique(words.flat()).length>=200)
const dailyPlan={type:'daily',id:123,i:17,ids:range(18).map(i=>i%7)}
const series=range(17).map(i=>({session:123,t:i%7,startedAt:1000+5000*i,ok:false,hint:2,replays:1}))
const finalTask={session:123,t:3,ok:false,date:new Date(1000+1199999).toISOString()}
assert(earnsPrize(dailyPlan,series,finalTask))
assert(!earnsPrize(dailyPlan,series,{...finalTask,date:new Date(1000+1200000).toISOString()}))
assert(!earnsPrize(dailyPlan,series,{...finalTask,skip:true}))
assert(!earnsPrize(dailyPlan,series.slice(1),finalTask))
for(let type of ['free','control'])assert(!earnsPrize({...dailyPlan,type},series,finalTask))
for(let change of [{session:456},{skip:true}])assert(!earnsPrize(dailyPlan,series.map((x,i)=>i===8?{...x,...change}:x),finalTask))
let timer;setTimeout=(fn,ms)=>{timer={fn,ms}}
for(let i=0;i<16;i++){
 let v=defaults(i);let [l,u]=limits(i,v)
 for(let n=l;n<=u;n++)for(let seed=1;seed<=100;seed++){
 v.n=n;v.mode=seed%({0:2,1:3,4:4,5:4}[i]||1)
 let z=generate(i,v,seed*356723)
 assert(z.a.length&&z.a.every(x=>x!=null))
 if(!manualType(i))assert(z.a.every(x=>z.o.includes(x)))
 assert(score(z,z.a).ok);assert(!score(z,[]).ok)
 if(i===4)assert.equal(z.a.length,n)
 if(i===13)assert.equal(solutions(z.o,z.b,z.h),1)
 }
 begin([i]);if(manual())adult(2);else{ans=g.a.slice();finish(false)}
 assert(main.innerHTML.includes('✓ Верно!'));assert.equal(timer.ms,1400);timer.fn()
 assert.equal(t,i);assert.equal(run.i,0);assert.equal(run.task,task)
 assert(main.innerHTML.includes('На главную'));assert(!main.innerHTML.includes('Ещё задание'))
 if(i<7)assert(task.started)
 selected=i;stats();settings();control()
}
begin([0]);let correct=g.a.slice();ans=g.a.slice().reverse();finish(false)
assert(main.innerHTML.includes('Правильный ответ'));assert(main.innerHTML.includes(tiles(correct)));assert.equal(timer.ms,3000)
home();timer.fn();assert(main.innerHTML.includes('Занятие'));db.log.pop()
begin([0],'control');finish(false);assert(main.innerHTML.includes('Ответ записан'));assert(!main.innerHTML.includes('Правильный ответ'));db.log.pop()
assert.equal(score({a:[1,2,3]},[1,3,2]).pos,1)
assert.equal(score({a:[1,1,2]},[1,2,2]).hit,2)
for(let k of [3,6,8])assert.equal(trend(range(10).map(i=>({ok:i<k,t:0}))),k===3?-1:k===6?0:1)
for(let solo of [true,false]){
 const seen=new Set()
 let prior=[]
 for(let day=1;day<=366;day++){
  const ids=dailyIds(solo,new Date(2028,0,day))
  assert.deepEqual(ids,dailyIds(solo,new Date(2028,0,day,23,59)))
  assert.equal(ids.length,18);assert.equal(new Set(ids).size,4)
  for(const [a,b] of [[0,5],[5,10],[10,14],[14,18]])assert(ids.slice(a,b).every(x=>x===ids[a]))
  assert(ids.every(x=>Number.isInteger(x)&&titles[x]&&(!solo||x===0||x>=5)))
  assert(ids.some(x=>!prior.includes(x)));prior=ids
  ids.forEach(x=>seen.add(x))
 }
 assert.equal(seen.size,solo?12:16)
 plan(solo)
 for(let i=0;i<18;i++){
  task.startedAt=Date.now();finish(false)
  assert.equal(main.innerHTML.includes('Получи приз!'),i===17)
  if(i<17){if(task.t===run.ids[run.i])timer.fn();else if(main.innerHTML.includes('Оставить как есть'))applyChoice(0);else next()}
 }
 assert(!db.daily);assert(db.log.at(-1).prize);db.log.splice(-18)
}
// Exercise the actual daily menu, including a reload during and between tasks.
for(const solo of [true,false]){
 home();daily();plan(solo)
 for(let i=0;i<18;i++){
  const first=i===0||run.ids[i-1]!==t
  assert.equal(task.following,!first)
  if(t<7){
   assert.equal(main.innerHTML.includes('class="directions"'),first)
   if(first)present(false)
   assert(task.started)
   if(manual())grade();else answer()
  }
  if(!first){
   home();db=JSON.parse(localStorage.getItem(key));resume()
   assert(task.following);assert(!main.innerHTML.includes('class="directions"'))
   if(t<7)assert(task.started)
   if(t<14&&t!==10)assert(!promptText())
   else assert(promptText())
  }
  if(manual())adult(2);else{ans=g.a.slice();finish(false)}
  if(i<17){
   if(run.ids[run.i]===t){
    assert(!main.innerHTML.includes('Дальше'))
    if(i===1){home();db=JSON.parse(localStorage.getItem(key));resume()}else timer.fn()
   }else if(main.innerHTML.includes('Оставить как есть'))applyChoice(0);else next()
  }
 }
 assert(!db.daily);db.log.splice(-18)
}
for(let id=0;id<16;id++){
 begin([id,id],'daily')
 if(id<7)present(false)
 finish(true);
 assert(task.following)
 assert(!main.innerHTML.includes('class="directions"'))
 if(id<7)assert(task.started)
 if(id<14&&id!==10)assert(!promptText())
 else assert(promptText())
 db.log.pop();delete db.daily
}
for(const mode of ['daily','free','control']){
 begin(mode==='free'?[6]:[6,6,0],mode)
 assert(main.innerHTML.includes('Запомни закрашенные клетки'))
 present(false);ans=g.a.slice();finish(false)
 if(mode!=='control')timer.fn();else next()
 assert(task.started&&task.following)
 assert(!main.innerHTML.includes('Начать')&&!main.innerHTML.includes('Запомни закрашенные клетки'))
 answer();assert(!main.innerHTML.includes('Закрась клетки'))
 if(mode!=='control'){replay();assert(task.started&&!main.innerHTML.includes('Начать'))}
 if(mode==='daily'){ans=g.a.slice();finish(false);next();assert(main.innerHTML.includes('Начать'));db.log.pop();delete db.daily}
 db.log.pop()
}
for(const delta of [0,-1,-2]){
 db.prefs[0].n=4
 begin([0,0,0,0,0,1],'daily')
 for(let j=0;j<5;j++){
  ans=[];finish(false)
  if(j<4){assert(!main.innerHTML.includes('Дальше'));timer.fn()}
 }
 assert.equal(db.prefs[0].n,4)
 assert(main.innerHTML.includes('Упростить на 2'))
 assert(main.innerHTML.includes('Оставить как есть'))
 applyChoice(delta);assert.equal(db.prefs[0].n,4+delta);assert.equal(t,1)
 db.log.splice(-5);delete db.daily
}
db.prefs[0].n=2
for(const id of [8,13]){
 begin([id])
 g={kind:'table',b:['🐎','🐴'],o:['🔴','🔵'],a:['🔴','🔵'],q:'Раздай',h:['🐎 = 🔴','🐴 = 🔵']}
 if(id===8){
  giveColor(1,0);assert(!tableReady());giveColor(0,1)
  assert(tableReady());assert(!score(g,ans).ok);assert.equal(score(g,ans).pos,0)
  giveColor(0,0);assert(!tableReady());assert.equal(ans[1],'🔴')
  giveColor(1,1);assert(tableReady());assert.equal(ans.join(''),'🔴🔵')
  assert(main.innerHTML.includes('🐎<span>🔴'));assert(main.innerHTML.includes('🐴<span>🔵'))
  finish(false);let savedPair=db.log.pop();assert(savedPair.ok);assert.equal(savedPair.answer.join(''),'🔴🔵');home();continue
 }
 mark(0,0);mark(1,0);assert.equal(marks['0-0'],'✓');assert.equal(marks['1-0'],'✓');assert(!tableReady())
 mark(1,1);assert.equal(marks['1-0'],'✓');assert(!tableReady())
 mark(1,0);assert(tableReady());assert(score(g,ans).ok)
 assert.equal(marks['1-0'],id===13?'×':undefined)
 assert.equal(marks['0-0'],'✓');assert.equal(marks['1-1'],'✓')
 finish(false);assert(db.log.pop().ok);home()
}
const spoken=[]
window.speechSynthesis={cancel(){},getVoices:()=>[{localService:true,lang:'ru-RU'}],speak:u=>spoken.push(u.text)}
globalThis.speechSynthesis=window.speechSynthesis
globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
begin([10])
for(let j=0;j<5;j++){ans=g.a.slice();finish(false);timer.fn()}
assert.equal(p.n,2);assert(/круги|квадраты/.test(spoken.at(-1)))
assert(main.innerHTML.includes(g.q));assert.equal(spoken.at(-1),g.q)
readRule();assert.equal(task.hint,0);assert.equal(spoken.at(-1),g.q)
for(let n=1;n<=5;n++)for(let seed=1;seed<=60;seed++){
 let z=generate(10,{...defaults(10),n},seed*54321)
 assert(z.q&&!z.q.includes('undefined'))
 if(n===2)assert(z.a.every(x=>colors.some(pair=>pair[z.q.includes('круги')?0:1]===x)))
}
delete window.speechSynthesis;db.log.splice(-5);db.prefs[10]=defaults(10)
plan(true);const original=localStorage.getItem(key)
toggleTesting();assert(testing);assert(!db.daily)
for(const mode of ['daily','free','control']){
 begin(Array(6).fill(0),mode)
 for(let j=0;j<5;j++){ans=g.a.slice();finish(false);if(mode==='control')next();else timer.fn()}
 assert.equal(db.log.length,0);assert.equal(db.prefs[0].n,2)
}
db.prefs[0].n=7;save();assert.equal(localStorage.getItem(key),original)
toggleTesting();assert(db.daily);assert.equal(db.prefs[0].n,2)
delete db.daily
db.log[0].trainingV11=false
for(const mode of ['daily','free']){
 begin(Array(6).fill(0),mode)
 for(let j=0;j<5;j++){ans=g.a.slice();finish(false);assert.equal(db.prefs[0].n,j===4?3:2);timer.fn()}
 assert.equal(p.n,3);assert.equal(db.log.at(-1).p.n,2)
 db.log.splice(-5);db.prefs[0].n=2;delete db.daily
}
const oldLog=db.log
const fixture=(day,i,ok,extra={})=>({...oldLog[0],session:day,date:new Date(2026,1,day,12,i).toISOString(),ok,hit:ok?2:1,pos:ok?2:0,...extra})
db.log=[fixture(1,1,true),fixture(1,2,false),fixture(2,1,true),fixture(2,2,true),fixture(2,3,true,{hint:1}),fixture(2,4,false,{skip:true}),fixture(3,1,false,{control:true})]
stats(-1);assert(main.innerHTML.includes('Последнее занятие'));assert(main.innerHTML.includes('3 из 4'));assert(main.innerHTML.includes('50%'));assert(main.innerHTML.includes('100%'))
stats(0);assert(main.innerHTML.includes('Вспомнила 1,75'));assert(main.innerHTML.includes('Пропущено — 1'))
ctrl=1;stats(-1);assert(main.innerHTML.includes('0 из 1'));ctrl=0
db.log.push(fixture(4,1,true,{p:{...oldLog[0].p,n:3}}));stats(0);assert(main.innerHTML.includes('1 из 1'));assert(!main.innerHTML.includes('3 из 4'))
const levelCases=[...range(5).map(i=>fixture(1,i,true)),...range(5).map(i=>fixture(2,i,true,{p:{...oldLog[0].p,n:4}}))]
const graph=xs=>difficultyChart(xs,buckets(xs,sig))
const chartHTML=graph(levelCases)
assert(chartHTML.includes('width:50%')&&chartHTML.includes('width:100%'))
assert.equal(chartHTML.match(/<strong>5[/]5/g).length,2)
assert.equal(graph([...levelCases,fixture(2,7,true)]).match(/class="levelRow"/g).length,3)
assert.equal(graph([...levelCases,fixture(2,7,true,{skip:true})]).match(/<strong>5[/]5/g).length,2)
db.log=oldLog;for(let i=0;i<16;i++)stats(i);stats(-1)
plan(true);finish(true);replay();ans=g.a.slice();finish(false);assert(!independent(db.log.at(-1)));assert(db.log.at(-2).skip);download(false)
`,ctx)
let reload=vm.createContext({...ctx,document:ctx.document})
vm.runInContext(src+';assert.equal(db.log.length,18);resume();assert.equal(run.i,2);db=fresh()',reload)
reload.file=blob
vm.runInContext('restore(file).then(()=>{assert.equal(db.log.length,18);download(true);console.log("OK")})',reload)
