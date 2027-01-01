const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let saved,main={},blob
let ctx=vm.createContext({console,assert,crypto:globalThis.crypto,structuredClone,window:{scrollTo(){}},localStorage:{getItem:()=>saved,setItem:(k,v)=>saved=v},document:{querySelector:()=>main,createElement:()=>({click(){}})},Blob,URL:{createObjectURL:b=>{blob=b}},setTimeout:()=>{},confirm:()=>true,alert:msg=>{throw Error(msg)}})
const src=['engine.js','app.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
vm.runInContext(src,ctx)
vm.runInContext(`
console.log(unique(words.flat()).length,pics.length)
assert(unique(words.flat()).length>=200)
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
plan(true);finish(true);next();replay();ans=g.a.slice();finish(false);assert(!independent(db.log.at(-1)));assert(db.log.at(-2).skip);download(false)
`,ctx)
let reload=vm.createContext({...ctx,document:ctx.document})
vm.runInContext(src+';assert.equal(db.log.length,18);resume();assert.equal(run.i,2);db=fresh()',reload)
reload.file=blob
vm.runInContext('restore(file).then(()=>{assert.equal(db.log.length,18);download(true);console.log("OK")})',reload)



