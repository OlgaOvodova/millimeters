// Local calendar date, independent of DST and the time a session starts.
function dailyIds(solo,date=new Date()){
 const day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
 const cycle=(ids,index)=>ids[((index%ids.length)+ids.length)%ids.length]
 const visual=[0,5,6],logic=[7,9,14,10,8,11,15,12,13]
 const blocks=solo
   ? [cycle(visual,day),cycle(visual,day+1),cycle(logic,day+4),cycle(logic,day)]
   : [cycle(visual,day),cycle([1,4],day),cycle([2,3,3,2],day),cycle(logic,day)]
 return blocks.flatMap((id,i)=>Array(i<2?5:4).fill(id))
}
const titles='Запомни картинки|Запомни слова|Повтори жесты|Выполни инструкцию|Собери слово|Что изменилось?|Запомни клетки|Кого не хватает?|Раздай по одному|Продолжи узор|Найди все|По образцу|Заполни окошко|Метод исключения|Что было сначала?|Как поступить?'.split('|')
const pics=Array.from('🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🦆🦉🐴🐝🐌🐞🐢🐍🐙🐬🐘🦒🍏🍐🍊🍋🍌🍉🍇🍓🍒🥝🍅🥕🌽🍄🍞🧀🥚🍦🍩🍰👕👖👗👑👒👟🧤🧦🧸🎸🎈🎲🧩🚗🚌🚜🚲🚂🚁🚀🚢⏰📺📷🔑🔨💡🪑🛁🚪🎁🍕🏀⚽🎾🏓🥊🏆🎒📚📏🌻🌵🍭🎨🔔')
const words=[
'кот пёс волк лис тигр слон лев лось ёж кит бык конь гусь жук мышь крот рак сом дрозд грач заяц белка кошка щука рыба утка куры коза сова муха змея аист лошадь кони зебра мишка бобр орёл петух паук комар акула',
'сыр хлеб суп сок чай торт рис мёд лук соль лёд квас плод блин гриб перец каша груша слива банан арбуз лимон масло сахар морковь дыня вишня салат мясо гречка булка йогурт укроп орех батон печенье',
'дом стол стул шкаф пол свет ключ дверь кран душ нож таз мяч зонт шар флаг куб гвоздь ковш щит трон ложка кружка вилка чашка миска ваза лампа полка диван окно ванна шторы ковёр замок часы свечка ведро мыло щётка пила санки кукла юла робот пазл мишень',
'лес луг сад дождь снег град гром дуб куст лист пень мак мох дым день ночь луч тень мир юг пруд пляж мост двор парк снег лес холм море река гора поле небо туча звезда луна трава цветок сосна берёза камень ветер солнце песок зима лето весна осень вода ручей волна',
'нос рот глаз лоб зуб хвост клюв мех рог след шаг смех друг брат дед сын врач царь гость шеф мама папа дочка сестра бабушка тётя дядя рука нога палец ухо спина живот плечо пятка губы дети малыш сосед повар',
'шарф бант плащ шаль шов борт руль путь поезд лодка такси вагон шина метро трамвай катер ракета шапка куртка платье юбка носки кофта туфли сапог ремень сумка очки кольцо часы платок пальто',
'мел диск лист класс текст стих звук звон хор цирк спорт матч гол бег круг цвет счёт труд приз знак коньки лыжи книга ручка школа парта доска пенал тетрадь краски кисть буква цифра карта альбом урок звонок билет танец песня скрипка труба кино игра сказка'
].map(x=>x.split(' '))
const syll=[
['ва-за ва-та ва-фля ва-гон','ко-за ко-са ко-жа ко-ни ко-фе','лу-на лу-жа лу-па','ры-ба ры-бак','ма-ма ма-ки ма-ло','ра-ма ра-на ра-ки','ре-ка ре-па','со-ва со-ки со-ты'],
['ма-ли-на ма-ши-на ма-ка-ка','ко-ро-ва ко-ро-на ко-ле-со','со-ба-ка со-ро-ка','мо-ло-ко мо-не-та','па-на-ма па-ла-та'],
['че-ре-па-ха че-ло-ве-чек','ку-ку-ру-за ку-ку-шо-нок','ма-ка-ро-ны ма-га-зи-ны','по-ми-до-ры по-пу-га-и']
]
const gestures='Кулак|Ребро ладони|Ладонь|Большой палец вверх|Два пальца|Хлопок|Коснуться носа|Коснуться уха|Ладонь на голову|Поднять руку|Скрестить руки'.split('|')
const props=['карандаш','лист','игрушку','чашку','шапку','рюкзак','полотенце']
const stories=['🌰 🌱 🌳|Плод, росток и дерево','🥚 🐣 🐥|Как появляется цыплёнок','🐛 🟤 🦋|Гусеница, куколка и бабочка','🍏 🍎 🍎🦷|Яблоко краснеет, затем его кусают','🧊 💧 ♨️|Лёд нагревают до кипения','🌑 🌓 🌕|Луна растёт от новолуния до полнолуния','🌱 🌳 🪵|Как из ростка получились дрова','🥕 🔪🥕 🍲|Из целой моркови готовят суп']
const life=['Собака хочет пить. Что налить в миску?|💧|🧂 🍬 🧦','Кого выведем на прогулку на поводке?|🐕‍🦺|🐟 🥕 🧦','Что наденем на голову для верховой езды?|🪖|👟 🧦 🧤','Что защитит глаза в бассейне?|🥽|🧢 🧤 🧦','Куда сложить покупки на кассе?|🛍️|🎈 🥄 👟','Чем согреть руки зимой?|🧤|👖 🧦 👒','Чем нарезать хлеб взрослому?|🔪|🥄 🍴 🥢','На чём перелететь через море?|✈️|🚂 🚲 🚗','Вдоль чего провести прямую линию?|📏|⚽ 🧸 🍎','Какой овощ дать лошади?|🥕|🍬 🍫 🍩','Чем нарисовать дом на бумаге?|✏️|🧦 🥣 🧤','Что пригодится для ныряния?|🤿|🎿 🛷 🚲']
const range=n=>Array.from({length:n},(_,i)=>i), unique=a=>[...new Set(a)]
const colors=['🔴🟥','🔵🟦','🟢🟩','🟡🟨'].map(s=>Array.from(s))
const defaults=t=>({n:[2,2,2,2,2,2,1,2,2,1,1,1,2,2,3,2][t],show:3,gap:1,delay:t===5?.7:0,extra:1,repeat:false,mode:0,pool:5,grid:0,changes:1,twice:false,long:false,items:[]})
const grids=[[2,2],[2,3],[3,3],[4,4],[5,5]]
function generate(t,p,seed){
 let r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(r()*a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 let {n,mode:m}=p,a=[],b=[],o=[],q='',h='',kind='order',pool=mix(pics),c=mix(colors),row=mix(['🐕','🐩','🐶','🦮']),col=c.map(x=>x[0]),take=(x,k=n)=>p.repeat?range(k).map(()=>pick(x)):mix(x).slice(0,k)
 if(t===0){a=take(pics);o=mix([...unique(a),...pool.filter(x=>!a.includes(x)).slice(0,p.extra)]);q='Собери по порядку'}
 if(t===1){let last;while(a.length<n){let g=pick(words.filter(x=>x!==last)),w=pick(g);if(!a.includes(w)&&[1,2,0][m]===(!m||m===1?w.match(/[аеёиоуыэюя]/g).length:0)){a.push(w);last=g}}}
 if(t===2)a=take(gestures.slice(0,p.pool))
 if(t===3){let x=['Хлопни','Покажи нос','Подними руку','Кивни','Покажи язык','Закрой глаза и открой','Улыбнись','Топни','Коснись уха','Покажи большой палец'];let actions=['Возьми карандаш','Коснись листа','Погладь игрушку','Покажи чашку','Надень шапку','Открой рюкзак','Сложи полотенце'];let y=unique(p.items).map(i=>actions[i]);a=mix([...mix(y).slice(0,n),...mix(x).slice(0,Math.max(0,n-y.length))]).map(v=>p.long?'А теперь, пожалуйста, '+v.toLowerCase():v)}
 if(t===4){let group=pick(syll[n-2]).split(' ');a=pick(group).toUpperCase().split('-');h=a.join('')}
 if(t===5){b=pool.slice(0,n);let ix=mix(range(n)),k=p.changes;kind='set';q=['Что исчезло?','Что появилось?','Какие картинки заменили? Выбери новые','Что поменялось местами?'][m];o=b.slice()
 for(let i=0;i<k;i++){let j=ix.pop(),x=pool[n+i];if(m===0){a.push(b[j]);o[j]=null}if(m===1){a.push(x);o.splice(Math.floor(r()*(o.length+1)),0,x)}if(m===2){a.push(x);o[j]=x}if(m===3){let l=ix.pop();a.push(b[j],b[l]);[o[j],o[l]]=[o[l],o[j]]}}
 o=o.filter(Boolean);if(!m){h=o.join(' ');o=mix([...a,...pool.slice(n,n+2)])}}
 if(t===6){kind='grid';o=range(grids[p.grid].reduce((x,y)=>x*y));a=mix(o).slice(0,n);q='Закрась клетки'}
 if(t===7||t===8||t===13){
 let [who,item]=pick([['🐶🐩🐕🦮','🥣'],['👧👦👩👨','🎒'],['🐴🐎🦄🦓','🎀']]);row=mix(Array.from(who)).slice(0,n);col=col.slice(0,n)
 if(t===7){q='Чьего предмета нет внизу?';o=row;a=[pick(row)];b=row.map((x,i)=>x+' → '+item+col[i]);h=mix(col.filter((_,i)=>row[i]!==a[0])).map(x=>item+x).join(' ')}
 else{kind='table';o=col;b=row;a=mix(col);q=t===8?'Раздай каждому свой цвет по образцу':'У каждого свой цвет. Нажми один раз для ✓, два для ×';h=row.flatMap((x,i)=>t===8||i===0?[x+' = '+a[i]]:a.slice(i+1).map(y=>x+' ≠ '+y));if(t===13&&solutions(o,b,h)!==1)throw Error('Условия')}}
 if(t===9){q='Что дальше?';let pattern=['01','001','011','012','0123','012345'][n-1],s=n===6?range(6).map(i=>c[i%3][i%2]):n===5?col:pick([pool,col,mix(['▲','★','●','■'])]);let start=Math.floor(r()*pattern.length);b=range(pattern.length*2+1).map(i=>s[pattern[(i+start)%pattern.length]]);a=[b.pop()];o=mix(s.slice(0,n===6?6:4))}
 if(t===10){kind='set';let i=pick([0,1]);const color=colors.findIndex(pair=>pair[0]===c[0][0])
 const plural=['красные','синие','зелёные','жёлтые'][color]
 const genitive=['красного','синего','зелёного','жёлтого'][color]
 const form=i?'квадраты':'круги'
 q=['Найди все '+plural+' фигуры','Найди все '+form,'Найди такую же фигуру','Выбери все фигуры, кроме '+['красных','синих','зелёных','жёлтых'][color],'Найди все '+(i?'круги':'квадраты')+' любого цвета, кроме '+genitive][n-1];h=[c[0].join(' '),c.slice(0,2).map(x=>x[i]).join(' '),c[0][i],'≠ '+c[0].join(' '),'≠ '+c[0].join(' ')+' и ≠ '+c.slice(0,2).map(x=>x[i]).join(' ')][n-1];o=mix(c.slice(0,3).flat());a=o.filter(x=>[c[0].includes(x),c.some(y=>y[i]===x),x===c[0][i],!c[0].includes(x),!c[0].includes(x)&&c.some(y=>y[1-i]===x)][n-1])}
 if(t===11){q='Измени так же';let [x,y]=mix(['●','★','▲','■']),v=[[x,'small'+x,y,'small'+y],[c[0][0],c[1][0],c[0][1],c[1][1]],[x,x+x,y,y+y],['⬅️','➡️','◀️','▶️']][n-1];a=[v[3]];b=[v[0],'→',v[1],'/',v[2],'→','?'];o=mix(v)}
 if(t===12){q='Чего не хватает?';let v=n===2?c.slice(0,2).flat():c.slice(0,3).flatMap(x=>[...x,x[0]+x[0]]);o=mix(v);let k=Math.floor(r()*v.length);a=[v[k]];v[k]='?';b=v}
 if(t===14){let [s,z]=pick(stories).split('|');q='Что было сначала, потом и в конце?';a=s.split(' ');o=mix(a);if(o.join()==a.join())o.reverse();h=z;q+=' '+['Как вырастает дерево?','Как появляется цыплёнок?','Как появляется бабочка?','Яблоко созрело, его надкусили.','Что будет, если нагревать лёд?','Луна растёт.','Как получились дрова?','Как готовят морковный суп?'][stories.indexOf(s+'|'+z)]}
 if(t===15){let [s,x,y]=pick(life).split('|');q=s;a=[x];o=mix([x,...mix(y.split(' ')).slice(0,n-1)])}
 return {a,b,o,q,h,kind}
}
function solutions(o,b,h,p=[]){return p.length===o.length?+h.every(s=>{let [x,op,y]=s.split(' ');return (p[b.indexOf(x)]===y)===(op==='=')}):o.filter(x=>!p.includes(x)).reduce((v,x)=>v+solutions(o,b,h,[...p,x]),0)}
function score(g,answer){
 let rest=g.a.slice(),extra=[],pos=0
 answer.forEach((v,i)=>{if(v==null)return;let k=rest.indexOf(v);if(k<0)extra.push(v);else rest.splice(k,1);if(v===g.a[i])pos++})
 let hit=g.a.length-rest.length
 if(['grid','set'].includes(g.kind))pos=hit
 return {hit,pos,ok:pos===g.a.length&&!extra.length,missing:rest,extra}
}
