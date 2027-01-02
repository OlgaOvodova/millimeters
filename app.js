const main=document.querySelector('main'),key='millimeters-v1',fresh=()=>({prefs:titles.map((_,t)=>defaults(t)),log:[],plans:[],notes:[],auto:true,voice:true,up:8,down:4}),clone=structuredClone
let db=JSON.parse(localStorage.getItem(key)||'null')||fresh(),run,task,g,t,p,ans,marks,epoch=0,filter={},selected=0
const testKey=key+'-adult'
let testing=window.sessionStorage?.getItem(testKey)==='yes',sandboxLog=[]
function practiceCopy(source){return {...fresh(),prefs:clone(source.prefs),plans:clone(source.plans),voice:source.voice,auto:false}}
if(testing)db=practiceCopy(db)
function toggleTesting(){
 if(testing)db=JSON.parse(localStorage.getItem(key)||'null')||fresh()
 else db=practiceCopy(db)
 testing=!testing
 window.sessionStorage?.setItem(testKey,testing?'yes':'no')
 sandboxLog=[];run=task=g=undefined;selected=0;home()
}
function save(){if(testing)return;try{localStorage.setItem(key,JSON.stringify(db))}catch{alert('Не удалось сохранить данные. Выгрузите JSON из настроек.')}}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>',primary=(x,f)=>btn(x,f,'primary wide'),stack=s=>'<div class="stack">'+s+'</div>',panel=s=>'<section class="panel">'+s+'</section>',options=(arr,v)=>arr.map((x,i)=>'<option value="'+i+'" '+(i==v?'selected':'')+'>'+esc(x)+'</option>').join('')
function stop(){epoch++;window.speechSynthesis?.cancel()}
function view(html,back='home()',label='На главную'){stop();main.innerHTML='<header><span><span class="logo">〽</span> Миллиметры</span>'+ (back?btn(label,back,'plain'):'<small>🐾</small>')+'</header>'+(testing?'<div class="directions row"><b>Тестирует взрослый</b>'+btn('Выйти из теста','toggleTesting()','plain')+'</div>':'')+html;window.scrollTo(0,0)}
const dog=`<svg viewBox="0 0 260 220" aria-hidden="true"><circle cx="151" cy="127" r="115" fill="#ffdf91"/><path fill="#fffdf3" d="M56 230Q60 139 133 145Q209 148 216 230"/><path stroke="#19826e" stroke-width="19" d="M77 164Q130 195 188 161"/><circle cx="133" cy="188" r="12" fill="#efab3e"/><g transform="rotate(-9 130 106)"><path fill="#934627" d="M105 48Q40 15 20 101Q24 133 70 123L101 87M163 43Q228 20 247 103Q228 136 196 118"/><path fill="#da8346" d="M58 110Q55 34 129 32Q207 32 205 115Q224 170 134 174Q43 171 58 110"/><path fill="#fffdf3" d="M115 33Q130 29 144 34L149 92Q151 108 176 115Q212 164 135 175Q59 164 87 121Q114 105 115 94Z"/><g fill="#302b28"><ellipse cx="93" cy="95" rx="8" ry="11"/><ellipse cx="172" cy="95" rx="8" ry="11"/><path d="M117 122Q113 108 133 109Q157 109 148 124Q132 146 117 122"/></g><path fill="#fa857b" d="M119 143Q132 183 147 143"/><path d="M133 130V138Q118 152 108 138M133 138Q148 152 158 138" stroke="#382a26" stroke-width="4" fill="none" stroke-linecap="round"/></g><path fill="#fff" d="M34 4L39 19L53 24L39 29L34 44L29 29L15 24L29 19Z"/></svg>`
const icons='🍓 👂 👋 🐕 💬 🦊 🟩 🐴 🎁 🔷 🔎 🪄 🧩 🐾 🌱 🛒'.split(' ')
function menu(labels,actions,images){return '<div class="stack menu">'+labels.map((x,i)=>btn('<i>'+images[i]+'</i>'+x,actions[i])).join('')+'</div>'}
function home(){view((testing?'<p>Ответы и изменения настроек не сохраняются.</p>':btn('Тестирует взрослый','toggleTesting()','wide'))+'<div class="hero" style="margin-top:12px">'+dog+'<h1>Занятие<br>на сегодня</h1><small>Около 10 минут</small><br>'+btn('Начать →','daily()','primary')+'</div>'+(db.daily?primary('Продолжить занятие · '+(db.daily.i+1)+' из '+db.daily.ids.length,'resume()'):'')+menu(['Тренировка памяти','Логические задачи','Контрольное занятие','Мои результаты','Настройки'],['catalog(0)','catalog(7)','control()','stats()','settings()'],['🧠','🧩','📋','📊','⚙️'])+'<div class="center"><a href="guide.html">Памятка для взрослого</a></div>','')}
function catalog(start){let ids=range(start?9:7).map(i=>start+i);view('<h2>'+(start?'Логические задачи':'Тренировка памяти')+'</h2>'+menu(ids.map(i=>titles[i]),ids.map(i=>'begin(['+i+'])'),ids.map(i=>icons[i])))}
function daily(){view('<h2>Как будем заниматься?</h2>'+stack((db.daily?primary('Продолжить с места остановки','resume()'):'')+btn('🐶 Вместе со взрослым','plan(false)')+btn('🐴 Самостоятельно','plan(true)'))+'<p>Сегодня 4 блока по 4–5 заданий. Можно остановиться в любой момент.</p>')}
function progressLabel(){
 const {ids,i}=run
 if(run.type!=='daily')return 'Задание '+(i+1)+' из '+ids.length
 let start=i,end=i+1
 while(start>0&&ids[start-1]===ids[i])start--
 while(end<ids.length&&ids[end]===ids[i])end++
 if(end-start<4)return 'Задание '+(i+1)+' из '+ids.length
 return 'Блок '+(1+ids.slice(1,start+1).filter((x,j)=>x!==ids[j]).length)+' из 4 · Задание '+(i-start+1)+' из '+(end-start)
}
function plan(solo){if(db.daily&&!confirm('Заменить текущий план? Выполненные задания останутся в истории.'))return
begin(dailyIds(solo),'daily')}
function begin(ids,type='free',prefs=db.prefs){run={ids,type,prefs:clone(prefs),i:0,id:Date.now()};next()}
function resume(){run=db.daily;if(run.task){task=run.task;task.interrupted=!!task.started||task.t>=7;openTask()}else next()}
function checkpoint(){if(run.type==='daily'){db.daily=run;save()}}
function next(autoAudio){if(run.i>=run.ids.length){if(run.type==='daily'){delete db.daily;save()}view('<h2>Занятие завершено!</h2><p class="big">🐶 🐾</p>'+primary('На главную','home()'));return}
let id=run.ids[run.i];task=run.task={t:id,p:run.prefs[id],seed:crypto.getRandomValues(new Uint32Array(1))[0],control:run.type==='control',session:run.id,replays:0,hint:0,note:''};let previous=(testing?sandboxLog:db.log).filter(x=>x.t===id&&x.control===task.control).slice(-3).map(x=>JSON.stringify([x.g.a,x.g.b]));for(let j=0;j<20;j++){let z=generate(id,task.p,task.seed);if(!previous.includes(JSON.stringify([z.a,z.b])))break;task.seed=crypto.getRandomValues(new Uint32Array(1))[0]}checkpoint();openTask(autoAudio)}
const manual=()=>t>=1&&t<=4
function openTask(autoAudio){({t,p}=task);
const sameBlock=run.i>0&&run.ids[run.i-1]===t
task.following=Boolean(sameBlock||autoAudio!==undefined||task.replays||task.started||task.following)
if(t<7&&task.following)autoAudio=Boolean(task.audio??autoAudio??run.blockAudio)
if(!task.following)run.blockAudio=false
g=generate(t,p,task.seed);ans=[];marks={};if(t>=7){task.startedAt??=Date.now();checkpoint();answer();if(t===10){if(db.voice&&(run.lastRule!==g.q||task.interrupted))readRule();run.lastRule=g.q;checkpoint()}else if(db.voice&&voice()&&(!task.following||t>=14))say(promptText())}else if(autoAudio!==undefined)present(autoAudio);else ready()}
function directions(){
 return [
 'Запомни картинки. Потом нажми на них в том же порядке.',
 'Дослушай все слова. Потом повтори их по порядку.',
 'Посмотри все движения. Потом повтори их по порядку.',
 'Сначала дослушай все команды. Потом выполни их по порядку.',
 (p.mode?'Посмотри на слоги.':'Послушай слоги.')+' Потом назови слово целиком.',
 ['Запомни картинки. Потом выбери, что исчезло.','Запомни картинки. Потом выбери, что появилось.','Запомни картинки. Потом выбери новые вместо заменённых.','Запомни, где что стоит. Потом выбери картинки, которые поменялись местами.'][p.mode],
 'Запомни закрашенные клетки. Потом нажми на те же клетки.'
 ][t]
}
function page(s,guide=false){view((run.type==='free'?'':'<small>'+progressLabel()+'</small><progress value="'+run.i+'" max="'+run.ids.length+'"></progress>')+(task.following?'':'<h2>'+titles[t]+'</h2>')+(guide?'<div class="directions">'+directions()+'</div>':'')+'<div class="center exercise type-'+t+'">'+s+'</div><div class="row">'+btn('Пропустить задание','finish(true)','plain')+btn('Заметка','note()','plain')+'</div>'+(run.suggestion||''), 'home()',run.type==='daily'?'Пауза':run.type==='free'?'На главную':'Завершить')}
function note(){let s=prompt('Устала, отвлекалась, не поняла условие, хорошо сосредоточена…',task.note);if(s!==null){task.note=s;checkpoint()}}
function voice(){return window.speechSynthesis?.getVoices().find(v=>v.localService&&/^ru/i.test(v.lang))}
function say(s,end=()=>{},fail=()=>{}){let v=voice(),id=epoch;if(!v)return fail();let u=new SpeechSynthesisUtterance(s);u.voice=v;u.lang='ru-RU';u.rate=.88;u.onend=()=>{if(id===epoch)end()};u.onerror=()=>{if(id===epoch)fail()};speechSynthesis.speak(u)}
function ready(){
page('<div style="font-size:70px">'+icons[t]+'</div>'+stack(manual()?'<small>Вместе со взрослым</small>'+(t!==2&&db.voice&&voice()?primary('▶ Озвучить','present(true)'):'')+btn(t===2?'Взрослый показывает':'Взрослый читает','present(false)')+'<small>'+(t===4&&p.mode?'Покажите слоги ребёнку.':t===3?'Поверните экран к себе. Прочитайте команды по очереди, затем нажмите «Всё прочитано».':'Поверните экран к себе. После показа дождитесь приглашения.')+'</small>':primary('Начать','present(false)')),true)}
function later(f,sec){let id=epoch;setTimeout(()=>{if(id===epoch)f()},sec*1000)}
function present(audio){task.startedAt??=Date.now();task.audio=audio;run.blockAudio=audio;task.started=true;checkpoint();let seq=t===5?g.b:g.a
function wait(){let done=manual()?grade:answer;if(!p.delay)return done();page('<h3>Подожди немного…</h3>');later(done,p.delay)}
if(t===3&&!audio){
 page('<small>Для взрослого</small><ol class="commands">'+seq.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+primary('Всё прочитано','endReading()'))
 return
}
if(t===4&&p.mode===3&&!audio){page('<div class="big panel">'+seq.join(' · ')+'</div>');later(wait,seq.length*(.95+p.gap));return}
if(t===6||t===5||t===0&&!p.mode){page(t===6?grid(true):'<div class="showcase">'+tiles(seq)+'</div>');later(wait,p.show);return}
let i=0
function step(){let x=seq[i],s=t===0?'<div class="showcase">'+tiles([x])+'</div>':t===4&&p.mode===3?seq.join(' · '):t===4&&p.mode===1?seq.slice(0,i+1).join(' · '):audio&&(t!==4||!p.mode)?'👂':x
page('<div class="big panel">'+s+'</div>'+(!audio&&manual()?'<small>Для взрослого · '+(i+1)+' / '+seq.length+'</small>':'')+(audio?stack(btn('Перейти к чтению взрослым','fallback()')):''))
function advance(){i++;if(i===seq.length){if(t===1&&p.twice&&!task.control&&!task.replays){task.replays++;checkpoint();i=0;later(step,p.gap)}else wait()}else{if(t===4&&p.mode===2||t===0)page('<div class="interval"></div>');later(step,p.gap)}}
if(audio)say(x,advance,fallback);else later(advance,t===0?p.show:t===2?p.show:t===3?Math.max(1.7,x.length/12):.95)}
step()}
function endReading(){if(!p.delay)return grade();page('<h3>Подожди немного…</h3>');later(grade,p.delay)}
function fallback(){task.replays++;present(false)}
function replay(){task.replays++;checkpoint();openTask()}
function again(){return task.control?'':btn('Показать ещё раз','replay()','plain')}
function grade(){page('<h3>'+(task.following?'Твой ход': ['','Теперь повтори слова','Теперь повтори движения','Теперь выполни команды','Назови слово целиком'][t])+'</h3>'+btn('Оценить ответ','evaluateAdult()','primary')+stack(again()))}
function evaluateAdult(){page(panel((g.h||g.a.join(' · ')))+stack(primary('Всё правильно','adult(2)')+btn('Частично правильно','partial()')+btn('Ничего не вспомнила','adult(0)')+btn('Было повторное объяснение','task.replays++;checkpoint();this.disabled=true;this.textContent=\'Отмечено\'')))}
function partial(){page(g.a.map((x,i)=>'<label>'+x+'<select id="a'+i+'">'+options(['—','Вспомнила','На месте'],0)+'</select></label>').join('')+stack(primary('Сохранить','adult()')))}
function adult(v){ans=g.a.map((_,i)=>v??+document.getElementById('a'+i).value);finish(false,{hit:ans.filter(Boolean).length,pos:ans.filter(x=>x===2).length,ok:ans.every(x=>x===2)})}
const face=x=>String(x).startsWith('small')?'<span style="font-size:.52em">'+x.slice(5)+'</span>':x
function tileRow(n,role=''){
 const cols=n<=3?n:n===4?4:n<=6?3:n<=12?4:5
 return '<div class="tiles '+role+'" style="--cols:'+Math.max(1,cols)+'">'
}
const paired=x=>/^(🍎🦷|🔪🥕|([●★▲■🔴🔵🟢🟡])\2)$/u.test(x)?' pair':''
const tile=x=>'<span class="tile'+paired(x)+'">'+face(x)+'</span>',tiles=a=>tileRow(a.length,'sample')+a.map(tile).join('')+'</div>'
function grid(show){return '<div class="grid" style="grid-template-columns:repeat('+grids[p.grid][1]+',1fr)">'+g.o.map(i=>btn((show?g.a:ans).includes(i)?'●':'',show?'void 0':'choose('+i+')','cell '+((show?g.a:ans).includes(i)?'sel':''))).join('')+'</div>'}
function giveColor(row,col){
 const color=g.o[col]
 ans[row]=ans[row]===color?null:color
 answer()
}
function colorRows(){
 const repeated=ans.some((x,i)=>x&&ans.indexOf(x)!==i)
 return '<div class="colorRows" style="--count:'+g.o.length+'">'+g.b.map((animal,i)=>
 '<div class="colorRow"><div class="recipient">'+animal+'<span>'+(ans[i]||'？')+'</span></div>'+
 g.o.map((color,j)=>btn(color,'giveColor('+i+','+j+')','paint'+(ans[i]===color?' picked':''))).join('')+'</div>').join('')+'</div>'+
 (repeated?'<small>У каждого должен быть свой цвет. Выбери другой цвет в одной из строк.</small>':'')
}
function table(){return '<div class="grid match" style="--cols:'+(p.n+1)+';grid-template-columns:repeat('+(p.n+1)+',1fr)"><span></span>'+g.o.map(x=>'<span class="cell">'+x+'</span>').join('')+g.b.map((x,i)=>'<span class="cell">'+x+'</span>'+g.o.map((y,j)=>btn(marks[i+'-'+j]||'','mark('+i+','+j+')','cell '+(marks[i+'-'+j]==='✓'?'sel':''))).join('')).join('')+'</div>'}
function mark(i,j){
 const k=i+'-'+j
 if(!marks[k])marks[k]='✓'
 else if(t===13&&marks[k]==='✓')marks[k]='×'
 else delete marks[k]
 ans=g.b.map((_,row)=>{
  const checked=g.o.filter((_,col)=>marks[row+'-'+col]==='✓')
  return checked.length===1?checked[0]:null
 })
 answer()
}
function tableReady(){
 return ans.length===g.b.length&&g.b.every((_,i)=>Boolean(ans[i]))&&new Set(ans).size===g.b.length
}
function choose(i){let x=g.o[i],k=ans.indexOf(x);
if(t===0&&(!p.repeat&&k>=0)){ans.splice(k,1);answer();return}
if(t===0&&ans.length===g.a.length){ans[ans.length-1]=x;answer();return}
if(task.cross){marks[i]=!marks[i]}else if(g.kind!=='order'&&k>=0)ans.splice(k,1);else if(g.kind!=='order'||ans.length<g.a.length){ans.push(x);delete marks[i]}else if(g.a.length===1)ans=[x];answer()}
function hint(){task.hint=Math.min(3,task.hint+1);checkpoint();answer();if(task.hint===1&&db.voice)say(g.q)}
function readRule(){
 if(!db.voice)return
 const retry=()=>{const el=document.getElementById('voiceStatus');if(el)el.textContent='Не удалось озвучить. Прочитайте условие вслух.'}
 if(!voice())return retry()
 window.speechSynthesis.cancel()
 say(g.q,()=>{},retry)
}
function promptText(){
 if(!task.following||t===10)return g.q
 if(t===14)return g.q.replace('Что было сначала, потом и в конце? ','')
 return t===15?g.q:''
}
function answer(){
let {a,b,o,q,h,kind}=g,tab=kind==='table',html=promptText()?'<h3>'+promptText()+'</h3>':''
if(t===10&&db.voice)html+='<div id="voiceStatus" class="muted" role="status"></div>'+btn('🔊 Повторить условие','readRule()','plain')
if(t>=7&&t!==10&&!task.control&&task.hint===1)html+='<p>🔊 '+q+'</p>'
let info=t===8?h.map(x=>'<span style="display:inline-block">'+x+'</span>').join(' '):tab?h.join('　'):t===12?'<div class="grid matrix" style="--cols:'+p.n+';grid-template-columns:repeat('+p.n+',1fr)">'+b.map(x=>'<span class="cell">'+x+'</span>').join('')+'</div>':t===11?tiles(b.slice(0,3))+tiles(b.slice(4)):t===7?b.map(x=>'<div>'+x+'</div>').join('')+'<hr>'+h:t===9?tiles([...b,'?']):t===14?'':h
if(info)html+='<div class="panel big clue '+(task.hint>=2?'lit':'')+'">'+info+'</div>'
if(task.hint>=2)html+='<p>'+['Сравни цвета внизу и наверху','Посмотри на первую пару','Сравни начало и конец узора',['Смотри только на цвет','Смотри только на форму','Сравни цвет и форму','Ищи другие цвета','Проверь и цвет, и форму'][p.n-1],'Посмотри на первую стрелку','Сравни строку и столбец','Начни со знака равенства',h,'Подумай, для чего нужен каждый предмет'][t-7]+'</p>'
if(task.hint===3)html+='<div class="big">💡 '+(tab?b[0]+' → ':'')+face(a[0])+'</div>'
if(kind==='grid')html+=grid(false)
else if(t===8)html+=colorRows()
else if(tab)html+=table()+'<small>Поставь по одной ✓ в каждой строке и каждом столбце.</small>'
else{
if(t===0&&!task.following)html+='<small>Нажми на картинку в ответе, чтобы убрать её.</small>'
if(kind==='order'&&(a.length>1||t===0))html+=tileRow(a.length,'slots')+a.map((_,i)=>btn(ans[i]??'·','ans.splice('+i+',1);answer()','tile slot'+paired(ans[i]))).join('')+'</div>'
html+=tileRow(o.length,'choices')+o.map((x,i)=>btn(marks[i]?'<s>'+face(x)+'</s>':face(x),'choose('+i+')','tile '+(ans.includes(x)?'on':'')+paired(x))).join('')+'</div>'
if(t>=7)html+=btn(task.cross?'✓ Выбирать':'× Вычёркивать','task.cross=!task.cross;answer()',task.cross?'sel':'plain')
}
html+=stack((tab&&!tableReady()||t<7&&!ans.length?'<button disabled class="wide">Готово</button>':primary('Готово','finish(false)'))+btn('Очистить','ans=[];marks={};answer()','plain')+(t<7?again():!task.control&&task.hint<3?btn('💡 Подсказка '+(task.hint+1)+' из 3','hint()'):''))
page(html)}
const independent=x=>!x.skip&&!x.hint&&!x.replays&&!x.interrupted&&!(x.t===4&&x.p.mode===3)
const sig=x=>JSON.stringify([x.p,!!x.audio])
function trend(list){let a=list.filter(independent).slice(-10);if(a.length<10)return 0;let k=a.filter(x=>x.ok).length;return k>=db.up?1:k<=db.down?-1:0}
function earnsPrize(plan,history,record){
 if(plan.type!=='daily'||plan.ids.length!==18||plan.i!==17)return false
 const series=[...history.slice(-17),record]
 const end=Date.parse(record.date)
 const start=series[0].startedAt??plan.id
 return series.length===18&&end>=start&&end-start<20*60*1000&&
   series.every((x,i)=>x.session===plan.id&&x.t===plan.ids[i]&&!x.skip&&!x.control)
}
function prizeCard(){
 return '<section class="prize" role="status"><div class="prize-art" aria-hidden="true">🎁</div><h2>Получи приз!</h2></section>'
}
function dailyOffer(rec){
 if(testing||rec.control||!db.auto||rec.skip||sig(rec)!==sig({...rec,p:db.prefs[t]}))return ''
 const five=db.log.filter(x=>!x.control&&x.t===t).slice(-5)
 if(five.length!==5||five.some(x=>!x.trainingV11||x.offered||x.skip||x.ok!==rec.ok||sig(x)!==sig(rec)))return ''
 if(rec.ok){
  if(!five.every(independent))return ''
  const v=clone(p)
  if(v.n<limits(t,v)[1]&&!(t===6&&v.n===limits(t,v)[1]-1))v.n++
  else if(t===6&&v.grid<grids.length-1)v.grid++
  else return ''
  rec.raised=true
  db.prefs[t]=v
  run.prefs[t]=clone(v)
  if(run.type==='free'&&db.daily)db.daily.prefs[t]=clone(v)
  return ''
 }
 const sign=-1
 let [lo,hi]=limits(t,p)
 if(t===5)lo=Math.max(lo,p.mode===3?p.changes*2:p.changes+(p.mode===0?1:0))
 const steps=[1,2].filter(k=>p.n+sign*k>=lo&&p.n+sign*k<=hi)
 if(!steps.length)return ''
 rec.offered=true
 const action=rec.ok?'Усложнить':'Упростить'
 return panel('<small>Для взрослого · '+titles[t]+'</small><h3>'+(rec.ok?'5 правильных ответов подряд':'5 ошибок подряд')+'</h3>'+stack(steps.map(k=>btn(action+' на '+k+' миллиметр'+(k===2?'а':'')+'?','applyChoice('+(sign*k)+')')).join('')+primary('Оставить как есть','applyChoice(0)')))
}
function applyChoice(delta){
 if(delta){db.prefs[t].n=p.n+delta;normalize(t);run.prefs[t]=clone(db.prefs[t]);save()}
 if(run.type==='free')next(Boolean(task.audio));else next()
}
function finish(skip,adultScore){
let rec={...task,date:new Date().toISOString(),g,answer:clone(ans),skip,...(skip?{}:adultScore||score(g,ans))}
const history=testing?sandboxLog:db.log
rec.prize=earnsPrize(run,history,rec)
rec.trainingV11=!testing&&!rec.control&&db.auto
rec.dailyTrial=run.type==='daily'
history.push(rec)
const offer=dailyOffer(rec)
const raised=rec.raised?'<p>🐾 Сложнее на 1 миллиметр</p>':''
run.i++;delete run.task;if(run.type==='daily'&&run.i===run.ids.length)delete db.daily;else checkpoint();save()
let free=run.type==='free',last=run.i===run.ids.length
let s=skip?'Пропущено':task.control?'Ответ записан':rec.ok?'Отлично! 🐾':'Спасибо за старание!'
let more=free?'':rec.prize?'':primary(last?'Завершить занятие':run.type==='daily'&&run.ids[run.i]!==t?'Дальше · '+titles[run.ids[run.i]]+' →':'Дальше →','next()')
const inside=rec.dailyTrial&&!last&&run.ids[run.i]===t
if(free||inside||offer){
 if(free){run.i=0;run.suggestion=more}
 const audio=Boolean(task.audio)
 if(skip)return next(free?audio:undefined)
 const solution=manual()?'<p class="big">'+(t===4?g.h:g.a.join(' · '))+'</p>':
   t===6?grid(true):g.kind==='table'?g.b.map((x,i)=>'<div class="big">'+x+' → '+g.a[i]+'</div>').join(''):tiles(g.a)
 const result=rec.ok?'<h2>✓ Верно!</h2><div class="big">🐾</div>':
   '<h2>Посмотрим вместе</h2>'+panel('<b>Правильный ответ</b>'+solution)
 view('<div class="center" role="status">'+(rec.prize?prizeCard():'')+result+raised+offer+'</div>')
 if(!offer)later(()=>next(audio),rec.ok?1.4:Math.max(3,g.a.length*.7))
 return
}
view('<div class="center">'+(rec.prize?prizeCard():'')+'<h2>'+s+'</h2>'+raised+(!skip&&!task.control&&!rec.ok&&!manual()?panel('<small>Посмотрим вместе</small>'+ (t===6?grid(true):g.kind==='table'?g.b.map((x,i)=>x+' → '+g.a[i]).join('　'):tiles(g.a))):'')+stack(rec.prize?primary('На главную','home()'):more+btn('На главную','home()'))+'</div>',rec.prize?'':'home()')}
function limits(i,v){return [[1,10],[1,10],[1,v.repeat?8:Math.min(8,v.pool)],[1,6],[2,4],[2,8],[1,grids[v.grid].reduce((x,y)=>x*y)],[2,4],[2,4],[1,6],[1,5],[1,4],[2,3],[2,4],[3,3],[2,4]][i]}
function normalize(i){let v=db.prefs[i],[l,u]=limits(i,v);v.n=Math.max(l,Math.min(u,v.n));v.changes=Math.min(v.changes,v.mode===3?Math.floor(v.n/2):v.mode===0?v.n-1:v.n)}
function change(k,v){db.prefs[selected][k]=v;normalize(selected);save();form()}
function form(){let i=selected,v=db.prefs[i],s='',num=(k,name,min,max,step=1)=>s+='<label>'+name+'<input type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v[k]+'" onchange="change(\''+k+'\',Math.min('+max+',Math.max('+min+',Math.round(+this.value/'+step+')*'+step+')))"></label>',sel=(k,name,a)=>s+='<label>'+name+'<select onchange="change(\''+k+'\',+this.value)">'+options(a,v[k])+'</select></label>',check=(k,name)=>s+='<label>'+name+'<input type="checkbox" '+(v[k]?'checked':'')+' onchange="change(\''+k+'\',this.checked)"></label>'
if(i===6)sel('grid','Сетка',grids.map(x=>x.join(' × ')))
if(i===2)num('pool','Набор жестов',1,11)
if(i===0||i===2)check('repeat','Разрешить одинаковые')
if(i!==14)num('n',['Картинок','Слов','Жестов','Действий','Слогов','Предметов','Клеток','Пар','Пар','Уровень узора','Условие','Преобразование','Размер','Пар','','Вариантов'][i],...limits(i,v))
if(i===0){sel('mode','Показ',['Вместе','По очереди']);num('extra','Лишних картинок',0,8)}
if(i===1){sel('mode','Слова',['Один слог','Два слога','Смешанные']);check('twice','Повторить в тренировке')}
if(i===3){check('long','Длинные фразы');s+='<p>Доступные предметы</p>'+props.map((x,j)=>'<label>'+x+'<input type="checkbox" '+(v.items.includes(j)?'checked':'')+' onchange="toggleItem('+j+')"></label>').join('')}
if(i===4)sel('mode','Слоги',['На слух','По очереди вместе','С исчезновением','Все сразу · обучение'])
if(i===5){sel('mode','Изменение',['Исчезло','Появилось','Замена','Перестановка']);num('changes','Изменений',1,v.mode===3?Math.floor(v.n/2):v.mode===0?v.n-1:v.n)}
if([0,2,5,6].includes(i))num('show','Показ, с',.5,30,.5)
if(i<=4)num('gap','Интервал, с',i===1?.3:.2,3,.1)
if(i<7)num('delay','Пауза перед ответом, с',0,15,.1)
s+=({9:'AB · AAB · ABB · ABC · четыре цвета · цвет и форма',10:'Цвет · форма · оба · другой цвет · оба другие',11:'Размер · цвет · количество · направление',14:'Три сюжетные картинки'}[i]||'')
document.querySelector('#form').innerHTML=s}
function toggleItem(j){let a=db.prefs[selected].items;change('items',a.includes(j)?a.filter(x=>x!==j):[...a,j])}
const selector=()=>'<select class="wide" onchange="selected=+this.value;form()">'+options(titles,selected)+'</select><div id="form"></div>'
function settings(){view('<h2>Настройки</h2>'+panel(selector())+panel(['voice','auto'].map((k,i)=>'<label>'+['Местный русский голос','Автоповышение после 5 верных ответов'][i]+'<input type="checkbox" '+(db[k]?'checked':'')+' onchange="db.'+k+'=this.checked;save()"></label>').join('')+'<small>'+(voice()?esc(voice().name):'Русский голос не найден. Читает взрослый.')+'</small><label>Устойчивый результат из 10<select onchange="db.up=+this.value+6;save()">'+options([6,7,8,9,10],db.up-6)+'</select></label>')+(testing?panel('Настройки теста действуют до выхода.'):panel('<h3>Данные на этом устройстве</h3>'+stack(btn('Скачать копию JSON','download(false)')+'<label class="file">Загрузить JSON<input hidden type="file" accept=".json" onchange="restore(this.files[0])"></label>'+btn('Статистика CSV','download(true)')))));form()}
function control(){view('<h2>Контрольное занятие</h2><p>Сохраните параметры после пробного занятия. Повторов и подсказок нет.</p>'+stack(db.plans.map((x,i)=>btn(esc(x.name)+' · '+x.ids.length,'startControl('+i+')')).join(''))+panel(selector()+'<label>Попыток<input id="count" type="number" min="1" max="30" value="5"></label>'+stack(primary('Сохранить набор','addPlan()'))));form()}
function addPlan(){if(selected===4&&db.prefs[4].mode===3)return alert("Для контроля выберите измерительный режим слогов.");let name=prompt('Название набора',titles[selected]+' · '+db.prefs[selected].n);if(!name)return;db.plans.push({name,ids:Array(Math.min(30,Math.max(1,Math.floor(+document.querySelector('#count').value)))).fill(selected),prefs:clone(db.prefs)});save();control()}
function startControl(i){let x=db.plans[i];begin(x.ids,'control',x.prefs)}
const date=x=>new Date(x.date).toLocaleDateString('ru-RU')
let period=3,ctrl=0,which=0
function describe(x){let v=x.p;return 'Объём '+v.n+' · '+(x.t<7?'показ '+v.show+' с · интервал '+v.gap+' с · пауза '+v.delay+' с · ':'')+(['вместе|по очереди','односложные|двусложные|смешанные','','','на слух|накопление|исчезновение|обучение','исчезло|появилось|замена|перестановка'][x.t]?.split('|')[v.mode]||'')+(x.t===6?grids[v.grid].join('×'):'')+(manualType(x.t)?x.audio?' · голос':' · взрослый':'')+(x.t===0?' · лишних '+v.extra:'')}
const manualType=i=>i>=1&&i<=4
function stats(){if(testing)return view(panel('Тестовые ответы не попадают в статистику. Чтобы посмотреть результаты ребёнка, выйдите из теста.'))
let since=new Date();since.setHours(0,0,0,0);since.setDate(since.getDate()-[6,29,89,99999][period])
let all=db.log.filter(x=>x.t===selected&&+x.control===ctrl&&new Date(x.date)>=since&&!x.skip),keys=unique(all.map(sig).reverse());if(!keys[which])which=0
let list=all.filter(x=>sig(x)===keys[which]),a=list.filter(independent),pct=(arr,k)=>arr.length?Math.round(arr.filter(k).length*100/arr.length)+'%':'—',avg=k=>a.length?(a.reduce((s,x)=>s+x[k],0)/a.length).toFixed(2):'—'
let days=unique(list.map(date)),pickFilter=(keyName,opts,val)=>'<select class="wide" onchange="'+keyName+'=+this.value;'+(keyName==='which'?'':'which=0;')+'stats()">'+options(opts,val)+'</select>'
let groups=keys.map(k=>all.filter(x=>sig(x)===k&&independent(x))),max=arr=>Math.max(0,...arr.map(x=>x.p.n))||'—'
let body=panel('Дней занятий по упражнению · '+unique(all.map(date)).length+'<p>Максимальный объём · '+max(all.filter(x=>independent(x)&&x.ok))+'<br>Устойчивый объём · '+max(groups.filter(l=>trend(l)>0).flat())+'</p><small>Устойчивый результат — от '+db.up+' из 10 в одних условиях. Ниже показан один набор параметров.</small>')
if(list.length)body+=panel('<b>Без помощи · '+a.length+' из '+list.length+'</b><h2>'+pct(a,x=>x.ok)+' полностью верно</h2>В среднем вспомнила · '+avg('hit')+'<br>На своих местах · '+avg('pos')+'<br>С подсказкой или повтором · '+pct(list,x=>x.hint||x.replays)+'<div class="chart">'+days.map(d=>{let l=a.filter(x=>date(x)===d),v=pct(l,x=>x.ok);return '<div class="bar">'+v+'<div style="height:'+(parseInt(v)||1)+'px"></div>'+d.slice(0,5)+'<br>'+l.length+' поп.</div>'}).join('')+'</div><details><summary>Все параметры</summary><p>'+esc(JSON.stringify(list[0].p))+'</p></details>')+list.slice(-20).reverse().map(x=>'<details><summary>'+date(x)+' · '+x.pos+'/'+x.g.a.length+(independent(x)?'':' · с поддержкой / обучение')+'</summary><p>'+esc(x.g.a.join(' · '))+'</p>Ответ · '+esc(x.answer.join(' · '))+'<p>'+esc(x.note)+'</p></details>').join('')
else body=panel('Пока нет попыток за этот период.')
view('<h2>Мои результаты</h2>'+stack(pickFilter('selected',titles,selected)+pickFilter('ctrl',['Тренировка','Контроль'],ctrl)+pickFilter('period',['Неделя','30 дней','90 дней','Всё время'],period)+(keys.length?pickFilter('which',keys.map((k,i)=>(i+1)+'. '+describe(all.find(x=>sig(x)===k))),which):''))+body+primary('Добавить наблюдение','observe()')+db.notes.slice().reverse().map(x=>panel(date(x)+' · '+esc(x.text))).join(''))}
function observe(){let text=prompt('Что получилось в повседневной жизни?');if(text){db.notes.push({date:new Date().toISOString(),text});save();stats()}}
function download(csv){if(testing)return
let rows=[['Дата','Упражнение','Контроль','Параметры','Задание','Верно','Ответ','Вспомнила','Позиции','Полностью','Повторы','Подсказка','Пропуск','Заметка','Самостоятельно'],...db.log.map(x=>[x.date,titles[x.t],x.control,JSON.stringify(x.p),JSON.stringify(x.g),x.g.a,JSON.stringify(x.answer),x.hit,x.pos,x.ok,x.replays,x.hint,x.skip,x.note,independent(x)])]
let data=csv?'\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'):JSON.stringify(db)
let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([data],{type:csv?'text/csv;charset=utf-8':'application/json'}));el.download='millimeters-'+Date.now()+(csv?'.csv':'.json');el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)}
function validatePrefs(ps){if(!Array.isArray(ps)||ps.length!==16)throw Error()
ps.forEach((v,i)=>{for(let [k,d] of Object.entries(defaults(i))){if(typeof d!==typeof v[k]||typeof d==='number'&&!(v[k]>=0&&v[k]<=30))throw Error()}
if(![v.mode,v.grid,v.n,v.changes,v.pool,v.extra].every(Number.isInteger)||v.grid>4||v.mode>3||v.pool<1||v.pool>11||!Array.isArray(v.items)||!v.items.every(j=>Number.isInteger(j)&&props[j]))throw Error()
let [l,u]=limits(i,v);if(v.n<l||v.n>u||i===5&&v.changes>(v.mode===3?v.n/2:v.n))throw Error()})}
async function restore(file){if(!file||testing)return;try{let data=JSON.parse(await file.text());if(testing)return;validatePrefs(data.prefs)
if(!Number.isInteger(data.up)||!Number.isInteger(data.down)||!Array.isArray(data.notes)||!Array.isArray(data.log))throw Error()
for(let x of [...data.plans,...(data.daily?[data.daily]:[])]){validatePrefs(x.prefs);if(!Array.isArray(x.ids)||!x.ids.every(i=>Number.isInteger(i)&&titles[i]))throw Error()}
for(let x of data.log){if(!Number.isInteger(x.pos)&&!x.skip||!Number.isInteger(x.t)||!titles[x.t]||!Array.isArray(x.answer)||!Array.isArray(x.g.a))throw Error();let ps=data.prefs.slice();ps[x.t]=x.p;validatePrefs(ps)}
if(data.daily&&(!Number.isInteger(data.daily.i)||data.daily.i<0||data.daily.i>=data.daily.ids.length))throw Error()
if(data.daily?.task){let r=data.daily,t=r.ids[r.i];r.task={...r.task,t,p:r.prefs[t],hint:0,replays:1,seed:Number(r.task.seed)}}
if(!confirm('Добавить записи без дублей и восстановить настройки, наборы и план из копии?'))return
for(let k of ['log','notes'])data[k]=[...new Map([...db[k],...data[k]].map(x=>[JSON.stringify([x.date,x.session,x.seed,x.text]),x])).values()].sort((a,b)=>a.date.localeCompare(b.date))
localStorage.setItem(key,JSON.stringify(data));db=data;home()}catch{alert('Файл не удалось восстановить. Проверьте копию и свободное место.')}}
voice();home()
