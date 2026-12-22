/* ===== FSN: новые номинации, фото кандидатов и кнопка «Проголосовать» =====
   Подключается в index.html ОДНОЙ строкой перед </body>:
   <script src="fsn-update.js"></script>
   (файл лежит рядом с index.html; фото уже внутри) */
(function(){
function boot(){
if(window.__fsnVote) return; window.__fsnVote=true;
console.log('fsn-update v20261222c: кнопка сброса голосов подключена');

const NI=n=>typeof nomIcon==='function'?nomIcon(n):n.icon;
/* фото королев и работ Арт магистра */
const X=JSON.parse(document.getElementById("fsn-X").textContent);
const IMG=JSON.parse(document.getElementById("fsn-IMG").textContent);

/* ---------- стили ---------- */
const st=document.createElement('style');
st.textContent=`
.gem-btn{position:relative;overflow:hidden;cursor:pointer;color:#fff;font-family:'Russo One','Orbitron',sans-serif;letter-spacing:.1em;text-transform:uppercase;font-size:11px;padding:9px 16px;border-radius:12px;border:1px solid rgba(255,235,180,.75);background:linear-gradient(120deg,#ff7a00,#ff2d00 30%,#ffb347 52%,#ff4d00 75%,#ff9a00);background-size:260% 260%;animation:gemShift 5s ease-in-out infinite,gemGlow 2.6s ease-in-out infinite;box-shadow:inset 0 0 12px rgba(255,255,255,.3),inset 0 -6px 10px rgba(120,10,0,.45);text-shadow:0 1px 6px rgba(80,10,0,.8);transition:transform .15s}
.gem-btn::before{content:"";position:absolute;top:-30%;left:-70%;width:38%;height:160%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);transform:skewX(-22deg);animation:gemSweep 2.9s ease-in-out infinite;pointer-events:none}
.gem-btn::after{content:"✦";position:absolute;top:2px;right:9px;font-size:9px;color:#fff;opacity:.9;animation:gemTwinkle 1.7s ease-in-out infinite;pointer-events:none}
.gem-btn:hover{transform:translateY(-2px) scale(1.03)}
.gem-btn:active{transform:scale(.96)}
.gem-btn.big{font-size:13px;padding:13px 30px}
@keyframes gemShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes gemSweep{0%{left:-70%}55%,100%{left:140%}}
@keyframes gemGlow{0%,100%{box-shadow:0 0 12px rgba(255,100,0,.5),inset 0 0 12px rgba(255,255,255,.3),inset 0 -6px 10px rgba(120,10,0,.45)}50%{box-shadow:0 0 26px rgba(255,170,40,.95),inset 0 0 14px rgba(255,255,255,.45),inset 0 -6px 10px rgba(120,10,0,.45)}}
@keyframes gemTwinkle{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.25)}}
.pick-ph{width:100%;height:100%;border-radius:18px;overflow:hidden;border:3px solid #ffd966;box-shadow:0 0 22px rgba(255,150,0,.8);background:linear-gradient(160deg,#4a0f26,#120604);display:flex;align-items:center;justify-content:center;font-size:38px}
.pick-ph img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block}
.vm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:16px}
.vc{background:none;border:0;padding:0;cursor:pointer;text-align:center;color:#fff}
.vc-ph{position:relative;aspect-ratio:3/4;border-radius:16px;overflow:hidden;border:2px solid rgba(255,140,40,.45);background:#120704;box-shadow:0 8px 22px rgba(0,0,0,.7);transition:transform .2s,box-shadow .2s,border-color .2s}
.vc:hover .vc-ph{transform:translateY(-4px)}
.vc-ph img{width:100%;height:100%;object-fit:cover;display:block}
.vc-ph.ph{display:flex;align-items:center;justify-content:center;font-size:46px;background:linear-gradient(160deg,#4a0f26,#120604)}
.vc.sel .vc-ph{border-color:#ffd966;box-shadow:0 0 0 2px #ff8a00,0 0 28px rgba(255,150,0,.85)}
.vc-ck{position:absolute;top:8px;right:8px;width:26px;height:26px;border-radius:50%;background:#ff8a00;color:#fff;display:none;align-items:center;justify-content:center;font-weight:800;box-shadow:0 0 10px rgba(255,140,0,.9)}
.vc.sel .vc-ck{display:flex}
.vc-nm{margin-top:8px;font-family:'Russo One','Orbitron',sans-serif;letter-spacing:.05em;font-size:13px;color:#ffc88a}
.vc.sel .vc-nm{color:#fff}
.pz-reset{border:1px solid rgba(255,140,40,.6);background:rgba(40,14,4,.75);color:#ffd9b0;border-radius:10px;cursor:pointer}
.pz-reset:hover{box-shadow:0 0 14px rgba(255,100,0,.45)}
.vc-sub{font-size:11px;color:rgba(255,220,180,.65);margin-top:2px}
.vm-grid.works{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
.vc-ph.w{aspect-ratio:1/1;background:#000}
.vc-ph.w img,.pick-ph.w img{object-fit:contain}
.vc-ph img.a{display:none}
.vc:hover .vc-ph.alt img.m,.vc.sel .vc-ph.alt img.m{display:none}
.vc:hover .vc-ph.alt img.a,.vc.sel .vc-ph.alt img.a{display:block}
.vc-zm{position:absolute;left:6px;top:6px;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.7);border:1px solid rgba(255,160,60,.6);display:flex;align-items:center;justify-content:center;font-size:13px;z-index:2}
`;
document.head.appendChild(st);

/* ---------- новые иконки ---------- */
_ICONS.fail=`<circle cx="60" cy="54" r="38" ${_R}/><circle cx="60" cy="54" r="38" fill="url(#amberFacet)" opacity=".3"/><path d="M60,16 L54,34 L65,44 L56,60" stroke="#fff4bf" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M36,38 L52,52 M52,38 L36,52 M68,38 L84,52 M84,38 L68,52" stroke="#2b0301" stroke-width="5" stroke-linecap="round"/><path d="M38,78 Q49,66 60,78 T82,78" stroke="#2b0301" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const _sw=`<rect x="55" y="4" width="10" height="74" rx="3" ${_A}/><polygon points="55,4 65,4 60,-8" fill="#fff6c4" stroke="#ffe099" stroke-width="1"/><rect x="40" y="76" width="40" height="8" rx="3" ${_G}/><rect x="56" y="84" width="8" height="22" rx="3" ${_D}/>`;
_ICONS.swords=`<g transform="rotate(42 60 56)">${_sw}</g><g transform="rotate(-42 60 56)">${_sw}</g>`;
_ICONS.truck=`<rect x="8" y="34" width="64" height="44" rx="5" ${_R}/><rect x="8" y="34" width="64" height="14" rx="4" fill="url(#amberFacet)" opacity=".45"/><path d="M72,48 H96 L110,64 V78 H72 Z" ${_A}/><rect x="80" y="54" width="14" height="10" rx="2" fill="#2b0301" opacity=".8"/><circle cx="30" cy="82" r="11" fill="#1a0604" stroke="#ffd280" stroke-width="3.5"/><circle cx="90" cy="82" r="11" fill="#1a0604" stroke="#ffd280" stroke-width="3.5"/><circle cx="30" cy="82" r="3.5" fill="#ffd280"/><circle cx="90" cy="82" r="3.5" fill="#ffd280"/>`;
_ICONS.nozavoz=`<g opacity=".85">${_ICONS.crate}</g><circle cx="60" cy="58" r="42" fill="none" stroke="#ff2a1a" stroke-width="9"/><line x1="30" y1="88" x2="90" y2="28" stroke="#ff2a1a" stroke-width="9" stroke-linecap="round"/>`;
_ICONS.shield=`<path d="M60,8 L100,22 V54 C100,80 80,98 60,108 C40,98 20,80 20,54 V22 Z" ${_R}/><path d="M60,8 L100,22 V54 C100,80 80,98 60,108 Z" fill="url(#crimsonDeep)" opacity=".4"/><path d="M40,58 L55,73 L82,42" stroke="#fff4bf" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- люди ---------- */
const PEOPLE={
  danya:{name:'Даня',img:IMG.danya}, danyaM:{name:'Даня',img:IMG.danyaM},
  dimon:{name:'Димон',img:IMG.dimon}, kirill:{name:'Кирилл',img:IMG.kirill},
  mike:{name:'Майк',img:IMG.mike}, egor:{name:'Егор',img:IMG.egor}, egorM:{name:'Егор',img:IMG.egorM}
};
const ALL=['danya','dimon','kirill','mike','egor'];

const photo=JSON.parse(document.getElementById("fsn-photo").textContent);
const actor={name:'Андрей Гайдулян',img:photo.actor};
const QUEEN=[actor,
  {id:'Наталья Теряева',name:'Наталья Терентьева',img:X.nat,imgAlt:X.natB},
  {name:'Алла Алексеевна',img:X.alla},
  {name:'Ирина Новикова',img:X.irina}
];
const PROJ=[
  {name:'FSN Ablaze',sub:'Создатели: Кирилл, Даня, Майк',img:X.ablaze,work:true},
  {name:'Всесквадовская викторина',sub:'Создатель: Даня',img:X.sigame,work:true},
  {name:'Сервер FSN',sub:'Создатели: Даня, Димон',img:X.skull,work:true}
];
const FAIL=[
  {name:'Гражданка в Сиам',sub:'Кирилл',img:X.siam,work:true},
  {name:'Димон за ВБ',sub:'Димон',img:X.uk,work:true},
  {name:'Гражданка в ВБ',sub:'Майк',img:X.ukSplit,work:true},
  {name:'Высадка Италии в Бельгию',sub:'Егор',img:X.europe,work:true},
  {name:'Инцидент в США',sub:'Майк и Кирилл',img:X.mac,work:true}
];
/* Работы Арт магистра: чтобы переименовать, меняй name (оно же хранится как выбор) */
const ART=['w1','w3','w4','w5','w6','w7','w8','w9','w10'].map((k,n)=>({name:'Работа №'+(n+1),img:X[k],work:true}));
const CANDS={
  'Шеф года':['danyaM','dimon'],
  'Королева года':QUEEN,
  'КСер':['danya','dimon','egor','mike'],
  'Хойщик года':ALL,
  'Занятой года':['dimon','mike','egor'],
  'Свободный года':['danya','kirill','dimon'],
  'Человек мем года':[...ALL,actor],
 'Завоз года':[
 {name:'Лев Димон на викторине',img:photo.lion,work:true},
 {name:'Хочу напомнить ТикТоку',sub:'Егор',img:photo.tik,work:true},
 {name:'Привет из Африки',sub:'Димон и Даня',emoji:'🌍'},
 {name:'Файлы Егора',sub:'Димон',emoji:'📂'},
 {name:'Файлы Димона',sub:'Егор',emoji:'🗃️'},
 {name:'Просмотр телика',sub:'Дед Димона',emoji:'📺'},actor],
 'Шок года':[
 {name:'Присоединение Егора в сквад',img:IMG.egor},
 {name:'Некий инцидент',img:photo.incident,work:true},
 {name:'Приезд в Германию',emoji:'✈️'},actor],
 'Мем года':[
 {name:'Ba.65 — чертолёт',img:photo.ba,work:true},
 {name:'Дисциплина',img:photo.disc,work:true},
 {name:'Воландеморт',img:photo.vol,work:true},
 {name:'Еврейская пропаганда',img:photo.prop,work:true}],
  'Трудоголик года':['danya','kirill','mike'],
  'Аморал года':['dimon','egorM'],
  'Воздухан года':['danya','dimon','mike'],
  'Руинер года':['kirill','dimon','mike'],
  'Громкий года':['mike','danya','dimon'],
  'Дипломат года':['dimon','danya'],
  'Пинг года':ALL,
  'Цитатник года':['danya','dimon','kirill','mike'],
  'Комфортик года':ALL,
  'Рейджбайтер года':ALL,
  'Конфликтёр года':['mike','dimon'],
  'Завозность года':ALL,
  'Антизавозник года':['mike','dimon'],
  'Рейджбайтоустойчивость года':ALL,
  'Проект года':PROJ,
  'Фейл года':FAIL,
  'Лучшая работа Арт магистра':ART
};

/* ---------- 5 новых номинаций ---------- */
const NEW=[
  {title:'Фейл года',desc:'Когда кто-то жёстко протупил или позорно откис в катке',icon:'fail'},
  {title:'Конфликтёр года',desc:'',icon:'swords'},
  {title:'Завозность года',desc:'Человек Завозер',icon:'truck'},
  {title:'Антизавозник года',desc:'',icon:'nozavoz'},
  {title:'Рейджбайтоустойчивость года',desc:'',icon:'shield'}
];
NEW.forEach(n=>{ NOMINATIONS.push(n); CAROUSEL_NOMS.push(n); });
NOMINATIONS.forEach(n=>{ n.cands=CANDS[n.title]||[]; });
/* описания номинаций */
const DESC={
 "Шеф года": "Тот, кто больше всех старался для сквада: организованностью, проектами, завозами, объединением сквада.",
 "Королева года": "Лучшая женщина, которая заставляла наши сердца биться чаще.",
 "Завоз года": "Самый лучший завоз в этом году.",
 "Проект года": "Лучший проект, который стал самым полезным или самым весёлым.",
 "Лучшая работа Арт магистра": "Самое прикольное или смешное творение Майка.",
 "КСер": "Человек, который лучше всех показывал себя в КС: дисциплиной и талантом.",
 "Хойщик года": "Лучший хойщик: самый стабильный, самый скилловый и меньше всех руинивший в этом году.",
 "Занятой года": "Тот, из-за кого чаще всего не получается собраться: он вечно занят.",
 "Свободный года": "Тот, кто готов пойти со сквадом в любой момент.",
 "Человек мем года": "Самый смешной человек или главное вдохновение для мемов сквада.",
 "Мем года": "Самый лучший сквадовский мем.",
 "Трудоголик года": "Человек, который больше всех трудится и старается на благо сквада.",
 "Аморал года": "Человек, который шутит самые аморальные шутки и кайфует от этого.",
 "Воздухан года": "Разве тут что-то надо объяснять? Тот, кто больше всех нагонял воздуха в этом году.",
 "Руинер года": "Тот, кто чаще всех руинит катки.",
 "Громкий года": "Человек, который чаще и громче всех орёт, а то и говорит так, что его громкость приходится понижать.",
 "Дипломат года": "Человек, который чаще всех мирит остальных.",
 "Шок года": "Самое шокирующее событие этого года.",
 "Пинг года": "Человек, у которого чаще всего проблемы с интернетом или с ноутбуком.",
 "Цитатник года": "Человек с самыми лучшими и смешными цитатами.",
 "Комфортик года": "Человек, с которым приятнее и комфортнее всего поговорить на обычные и душевные темы.",
 "Рейджбайтер года": "Разве тут нужно что-то говорить? Тот, кто любит рейджбайты больше мамы.",
 "Фейл года": "Самый смешной или позорный фейл в хойке во время катки.",
 "Конфликтёр года": "Человек, который чаще всех ссорится или бывает недоволен.",
 "Завозность года": "Человек, который смешнее всего или чаще всего завозит.",
 "Антизавозник года": "Человек, который часто делает антизавозы.",
 "Рейджбайтоустойчивость года": "Человек, который чаще всех попадается на рейджбайты и агрится."
};
NOMINATIONS.forEach(n=>{ if(DESC[n.title]!==undefined) n.desc=DESC[n.title]; });



/* ---------- выбор пользователя (хранится локально, голос не засчитывается) ---------- */
const cid=c=>typeof c==='string'?c:(c.id||c.name);
const cobj=c=>typeof c==='string'?PEOPLE[c]:c;
const pkey=()=>'fsn_slay_picks_2026_'+((typeof currentUser!=='undefined'&&currentUser)?currentUser.id:'guest');
function getPicks(){ try{return JSON.parse(localStorage.getItem(pkey())||'{}');}catch(e){return {};} }
function setPick(title,id){ const p=getPicks(); p[title]=id; try{localStorage.setItem(pkey(),JSON.stringify(p));}catch(e){} }
function pickOf(nom){ const id=getPicks()[nom.title]; if(!id) return null; const c=nom.cands.find(x=>cid(x)===id); return c?cobj(c):null; }
function iconHTML(nom){
  const p=pickOf(nom); if(!p) return getCrystalSvg(NI(nom));
  const im=p.imgAlt||p.img;
  return `<div class="pick-ph${p.work?' w':''}">${im?`<img src="${im}" alt="">`:`<span>${p.emoji||'👑'}</span>`}</div>`;
}
function applyCrownPicks(){
  document.querySelectorAll('.crown-card').forEach((card,i)=>{
    const g=card.querySelector('.crown-glow'); if(!g) return;
    if(card._orig===undefined) card._orig=g.innerHTML;
    const n=NOMINATIONS[i], p=pickOf(n);
    if(p){ g.innerHTML=iconHTML(n); g.dataset.fsn='1'; }
    else if(g.dataset.fsn){ g.innerHTML=card._orig; delete g.dataset.fsn; }
  });
}
function refreshAll(){ renderGrid(); updateCarousel(); applyCrownPicks(); }

/* ---------- окно голосования ---------- */
function closeVote(){
  const o=document.getElementById('voteModal'); if(o) o.remove();
  document.body.style.overflow='';
  document.removeEventListener('keydown',onKey);
}
function onKey(e){ if(e.key==='Escape'&&!document.querySelector('dialog[open]')) closeVote(); }

function zoomImg(src){
  const z=document.createElement('div');
  z.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.95);display:flex;align-items:center;justify-content:center;padding:12px;cursor:zoom-out';
  z.innerHTML=`<img src="${src}" alt="" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:12px">`;
  z.onclick=()=>z.remove();
  document.body.appendChild(z);
}
const skin=document.createElement('style');
skin.textContent=`
.gem-btn,.gem-btn.big{--cut:polygon(0 50%,10% 0,90% 0,100% 50%,90% 100%,10% 100%);clip-path:var(--cut);isolation:isolate;border:0;border-radius:0;animation:none;background:linear-gradient(140deg,#212022,#fff 9%,#171517 12%,#85776c 35%,#111 70%,#eee 88%,#121010 92%);width:min(100%,230px);aspect-ratio:4.55;padding:0;min-height:34px;font:bold clamp(9px,1vw,14px) Georgia,serif;letter-spacing:.03em;text-shadow:0 1px 4px #000,0 0 4px #000}
.gem-btn.big{font-size:14px}
.gem-btn::before,.gem-btn::after{content:"";position:absolute;inset:4% 5%;width:auto;height:auto;animation:none;transform:none;clip-path:var(--cut);z-index:-2;opacity:1;background:conic-gradient(from 30deg at 14% 52%,#ffeb88,#8e0800,#ff5200,#fff6a1,#a51400,#ff7000,#700500,#ffeb88) left/51% 100% no-repeat,conic-gradient(at 86% 45%,#ff5200,#fff6cb,#911000,#ff7200,#ffdb79,#730000,#ff5200) right/51% 100% no-repeat}
.gem-btn::after{inset:17% 10%;z-index:-1;background:linear-gradient(165deg,#ff5f0e,#590000 33%,#a41400 58%,#420000 74%,#ff5900);box-shadow:inset 0 1px #ffcf91,inset 0 -1px #ff9d58}
.gem-btn:hover{filter:brightness(1.28)}
.fsn-d{margin:auto;width:min(94vw,530px);max-height:95dvh;padding:50px 18px;text-align:center;color:#e9d7ca;background:radial-gradient(ellipse at bottom left,#9d2609,transparent 21%),radial-gradient(ellipse at top right,#722009,transparent 20%),#050302;border:1px solid #874323;box-shadow:0 0 45px #fc510026;font:16px/1.55 system-ui}
.fsn-d::backdrop{background:#000c}
.fsn-d h2{font:24px Georgia;color:#ffb589;text-transform:uppercase;margin:16px auto}
.fsn-d button{cursor:pointer}
.fsn-d .exit{position:absolute;right:12px;top:5px;color:coral;font-size:26px}
.fsn-d .gem-btn{margin-top:24px}
.fsn-d.ritual{width:min(96vw,790px);background:radial-gradient(ellipse,#172721,#030806 75%);border-color:#aa9256;color:#e6ce92;padding:36px 12px}
.ritual::backdrop{background:#000e;animation:veil 2.4s both}
@keyframes veil{from{background:transparent}to{background:#000e}}
.ritual .atlas{position:relative;margin:18px auto;aspect-ratio:2/1;background:repeating-linear-gradient(90deg,#c6bc7312 0 1px,transparent 1px 10%),repeating-linear-gradient(#c6bc7312 0 1px,transparent 1px 20%)}
.atlas button{position:absolute;transform:translate(-50%,-50%);border-radius:50%;width:clamp(30px,5vw,43px);aspect-ratio:1;background:#14221e;border:1px solid #948762;color:#b1a584}
.atlas button.live{background:#ffdc85;color:#281605;box-shadow:0 0 19px #ffc364}
.atlas button.done{background:#30604e;color:white}
.atlas button.last{outline:2px solid white;outline-offset:3px}
#fsnEye{position:fixed;width:68px;height:56px;cursor:pointer;z-index:9999;touch-action:manipulation;filter:drop-shadow(0 0 8px #cf9b48)}
`;
document.head.append(skin);
function panel(extra=''){
 const d=document.createElement('dialog');
 d.className='fsn-d '+extra;
 d.innerHTML='<button class="exit" aria-label="Закрыть">×</button><main></main>';
 d.querySelector('button').onclick=()=>d.close();
 d.onclose=()=>d.remove();
 document.body.append(d);
 d.showModal();
 return d;
}
function confirmChoice(p,save){
 const d=panel();
 d.querySelector('main').innerHTML=`<h2>Уверен в своём<br>выборе?</h2>Ты выбрал номинанта<br><strong style="color:#ffb479">${p.name}</strong><br>Если уверен в своём выборе, нажми<br>«Подтвердить»<br><button class="gem-btn big">Подтвердить</button>`;
 d.querySelector('.gem-btn').onclick=()=>{d.close();save()};
}
function ritual(){
 const d=panel('ritual'),m=d.querySelector('main');
 const words=['ᚨ ᚱ ᚲ ᚨ   ◇   ᚷ ᛖ','⟁   ᛗᛁᚱ   ⊙   ᚦᛟᚱ','ᛟᚲᛟ   ·   ᚹᛁᛞᛁᛏ'];
 function step(i){
 if(!d.open)return;
 if(i===3)return play();
 m.innerHTML=`<div style="padding:12vh 0;font:clamp(20px,5vw,43px) serif;letter-spacing:.12em;text-shadow:0 0 22px gold">${words[i]}</div>`;
 setTimeout(()=>step(i+1),950);
 }
 step(0);
 function play(){
 const cities=[[15,30,'Ванкувер'],[26,45,'Нью-Йорк'],[32,73,'Рио'],[49,28,'Париж'],[52,53,'Каир'],[54,83,'Кейптаун'],[69,48,'Дели'],[85,36,'Токио'],[85,80,'Сидней']];
 const links=[[0,1],[1,2],[1,3],[2,5],[3,4],[3,6],[4,5],[4,6],[6,7],[6,8],[7,8]];
 let path=[0];
 function draw(){
 const last=path.at(-1),next=links.filter(e=>e.includes(last)).flat().filter(i=>!path.includes(i));
 if(path.length===cities.length){
 m.innerHTML='<h2>Масоны благодарны и следят за тобой</h2>Может, они тебе помогут, кто его знает.<br><button class="gem-btn big">Вернуться</button>';
 m.querySelector('button').onclick=()=>d.close();reward();return;
 }
 m.innerHTML=`<h2>Всемирная ложа</h2>Открой ложи во всех городах за один путь. Выбирай золотые точки. Повторно заходить в город нельзя.
 <div class="atlas"><svg viewBox="0 0 200 100" width="100%" height="100%" style="position:absolute;inset:0">
 <path fill="#28483c" stroke="#537060" stroke-width=".4" d="M5 21L32 9 67 16 54 40 39 48 49 60 29 48 19 30ZM47 59L66 57 79 71 60 98 57 79ZM68 6L88 8 76 26ZM88 36L105 15 136 9 191 19 166 45 155 64 138 46 133 61 116 39 102 32ZM91 42L111 39 122 59 107 90 97 66 83 58ZM154 78L176 67 187 88 164 91Z"/>
 ${links.map(([a,b])=>`<line x1="${cities[a][0]*2}" y1="${cities[a][1]}" x2="${cities[b][0]*2}" y2="${cities[b][1]}" stroke="${path.includes(a)&&path.includes(b)&&Math.abs(path.indexOf(a)-path.indexOf(b))===1?'#ffda80':'#928569'}" stroke-dasharray="2 1"/>`).join('')}</svg>
 ${cities.map(([x,y,n],i)=>`<button title="${n}" aria-label="${n}" style="left:${x}%;top:${y}%" class="${next.includes(i)?'live':path.includes(i)?'done':''} ${last===i?'last':''}" ${next.includes(i)?'':'disabled'} data-city="${i}">${path.includes(i)?'✓':i+1}</button>`).join('')}</div>
 <b>${cities[last][2]} · ${path.length} / 9</b><br>${next.length?'Куда дальше?':'Тупик. Отмени последний ход.'}<br>
 <button id="undo" style="padding:10px;text-decoration:underline" ${path.length===1?'disabled':''}>Ход назад</button> · <button id="restart" style="padding:10px">Начать заново</button>`;
 m.querySelectorAll('.live').forEach(b=>b.onclick=()=>{path.push(+b.dataset.city);draw()});
 m.querySelector('#undo').onclick=()=>{path.pop();draw()};
 m.querySelector('#restart').onclick=play;
 }
 draw();
 }
}
let eyeTimer,eyeState;
try{eyeState=JSON.parse(localStorage.getItem('fsnWatcher'))}catch{}
function reward(){
 if(!eyeState)eyeState={pos:0,until:0};
 showEye();
}
function showEye(){
 clearTimeout(eyeTimer);
 try{localStorage.setItem('fsnWatcher',JSON.stringify(eyeState))}catch{}
 if(eyeState.until>Date.now()){eyeTimer=setTimeout(showEye,eyeState.until-Date.now());return}
 if(document.getElementById('fsnEye'))return;
 const b=document.createElement('button');
 b.id='fsnEye';b.ariaLabel='Всевидящее око';
 b.style.cssText=['right:12px;top:12px','left:12px;top:30%','right:12px;bottom:18%','left:12px;bottom:12%'][eyeState.pos];
 b.innerHTML='<svg viewBox="0 0 80 66"><path d="M40 3L77 63H3Z" stroke="#ffd786" stroke-width="2" fill="#171108"/><path d="M13 42Q40 14 67 42Q40 67 13 42" fill="#ffe9b5"/><g><circle cx="40" cy="41" r="10" fill="#a56411"/><circle cx="40" cy="41" r="6"/><circle cx="43" cy="38" r="2" fill="white"/></g></svg>';
 document.body.append(b);
 const iris=b.querySelector('g');
 function look(e){
 const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.62,s=Math.max(50,Math.hypot(x,y));
 iris.setAttribute('transform',`translate(${10*x/s} ${3*y/s})`);
 }
 window.addEventListener('pointermove',look);
 let clicks=0;
 b.onclick=()=>{
 if(++clicks<10)return;
 window.removeEventListener('pointermove',look);b.remove();
 eyeState={pos:(eyeState.pos+1)%4,until:Date.now()+120000};showEye();
 };
}
if(eyeState)showEye();
window.addEventListener('focus',()=>{if(eyeState && !document.getElementById('fsnEye'))showEye()});

function openVote(nom){
  let taps=0;
  closeVote();
  const list=nom.cands.map(c=>typeof c==='string'?PEOPLE[c]:c);
  const o=document.createElement('div'); o.id='voteModal';
  o.style.cssText='position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.9);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow-y:auto;backdrop-filter:blur(6px)';
  const card=(p,i)=>{
    const im=p.img?`<img class="m" src="${p.img}" alt="">${p.imgAlt?`<img class="a" src="${p.imgAlt}" alt="">`:''}`:`<span>${p.emoji||'👑'}</span>`;
    return `<button type="button" class="vc" data-i="${i}"><div class="vc-ph${p.img?'':' ph'}${p.imgAlt?' alt':''}${p.work?' w':''}">${im}${p.work&&p.img?`<span class="vc-zm" data-zoom="${i}">🔍</span>`:''}<span class="vc-ck">✓</span></div><div class="vc-nm">${p.name}</div>${p.sub?`<div class="vc-sub">${p.sub}</div>`:''}</button>`;
  };
  const cands=list.length?`<div class="vm-grid${list.some(p=>p.work)?' works':''}">${list.map(card).join('')}</div>`
    :`<div style="text-align:center;padding:36px 8px;color:rgba(255,220,180,.7);font-size:14px">Кандидаты в этой номинации скоро появятся</div>`;
  o.innerHTML=`<div class="obsidian-card" style="width:100%;max-width:720px;border-radius:26px;padding:22px;margin:auto">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(255,120,0,.3);padding-bottom:14px;margin-bottom:16px">
      <div style="display:flex;align-items:center;gap:12px;min-width:0">
        <div style="width:58px;height:58px;flex:none">${getCrystalSvg(NI(nom))}</div>
        <div style="min-width:0"><div class="font-display text-slay-orange" style="font-size:20px;line-height:1.15;text-transform:uppercase">${nom.title}</div>${nom.desc?`<div style="font-size:12px;color:rgba(255,225,190,.7);margin-top:3px">${nom.desc}</div>`:''}</div>
      </div>
      <button type="button" id="vmClose" class="w-9 h-9 rounded-xl border border-orange-500/40 text-orange-300 hover:bg-orange-500/20 cursor-pointer" style="flex:none">✕</button>
    </div>
    <div style="text-align:center;margin-bottom:16px"><span style="display:inline-block;padding:4px 12px;border-radius:999px;border:1px solid rgba(255,140,40,.5);background:rgba(60,20,4,.7);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#ffc88a;font-weight:700">Предпросмотр · голоса пока не засчитываются</span></div>
    <div style="text-align:center;margin-bottom:16px"><span style="display:inline-block;padding:4px 12px;border-radius:999px;border:1px solid rgba(255,140,40,.5);background:rgba(60,20,4,.7);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#ffc88a;font-weight:700">Предварительный выбор · голоса не засчитываются</span></div>
    ${cands}
    <div id="vmNote" style="min-height:22px;text-align:center;margin-top:18px;font-size:13px;font-weight:600;color:#ffc88a"></div>
    ${list.length?`<div style="text-align:center;margin-top:6px"><button type="button" id="vmGo" class="gem-btn big">Проголосовать</button></div>`:''}
  </div>`;
  document.body.appendChild(o);
  document.body.style.overflow='hidden';
  document.addEventListener('keydown',onKey);
  o.addEventListener('click',e=>{ if(e.target===o) closeVote(); });
  o.querySelector('#vmClose').onclick=closeVote;
  let sel=nom.cands.findIndex(c=>cid(c)===getPicks()[nom.title]);
  if(sel>=0) o.querySelectorAll('.vc')[sel].classList.add('sel');
  const note=o.querySelector('#vmNote');
  o.querySelectorAll('.vc').forEach(b=>b.onclick=(e)=>{
    const z=e.target.closest&&e.target.closest('.vc-zm');
    if(z){ zoomImg(list[+z.dataset.zoom].img); return; }
    sel=+b.dataset.i;
    if(list[sel].imgAlt){
      if(++taps>=5){taps=0;ritual();return}
    }else taps=0;
    o.querySelectorAll('.vc').forEach(x=>x.classList.toggle('sel',x===b));
    note.textContent='';
  });
  const go=o.querySelector('#vmGo');
  if(go) go.onclick=()=>{
    note.style.color='#ffc88a';
    if(sel<0){ note.textContent='Сначала выбери кандидата'; return; }
    confirmChoice(list[sel],()=>{
    setPick(nom.title,cid(nom.cands[sel]));
    note.textContent=`Выбор сохранён на этом устройстве: ${list[sel].name} (голос пока не засчитывается)`;
    refreshAll();
    setTimeout(()=>{if(o.isConnected)closeVote()},1100);
    });
  };
}
window.openVote=openVote;

/* ---------- сетка номинаций (с кнопкой) ---------- */
window.renderGrid=function(){
  const grid=document.getElementById('nominationsGrid'); grid.innerHTML='';
  const grid=document.getElementById('nominationsGrid'); grid.innerHTML='';
  document.getElementById('voteCount').textContent='Выбрано '+NOMINATIONS.filter(pickOf).length+' из '+NOMINATIONS.length;
  NOMINATIONS.forEach((nom,idx)=>{
    const card=document.createElement('div');
    card.className='nom-grid-card flex flex-col items-center text-center p-4 sm:p-5 rounded-2xl cursor-pointer group';
    card.setAttribute('role','button'); card.tabIndex=0;
    card.innerHTML=`
      <div class="w-20 h-20 sm:w-24 sm:h-24 mb-3 group-hover:scale-110 transition drop-shadow-[0_0_20px_rgba(255,95,0,0.5)]">${iconHTML(nom)}</div>
      <div class="font-display text-xs sm:text-sm uppercase tracking-wider text-orange-300 group-hover:text-white transition leading-snug">${nom.title}</div>
      ${pickOf(nom)?`<div style="font-size:11px;color:#ffc88a;margin-top:6px;font-weight:700">Твой выбор: ${pickOf(nom).name}</div>`:''}
      <button type="button" class="gem-btn mt-3">Проголосовать</button>
      <div class="text-[10px] text-white/35 font-slay mt-1.5">#${String(idx+1).padStart(2,'0')}</div>`;
    card.onclick=()=>openVote(nom);
    card.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openVote(nom); } };
    grid.appendChild(card);
  });
};

/* ---------- кнопка в карусели ---------- */
const cd=document.getElementById('carouselDesc');
if(cd && !document.getElementById('carouselVoteBtn')){
  const w=document.createElement('div'); w.style.marginTop='16px';
  w.innerHTML='<button type="button" id="carouselVoteBtn" class="gem-btn big">Проголосовать</button>';
  cd.insertAdjacentElement('afterend',w);
  w.querySelector('button').onclick=()=>openVote(CAROUSEL_NOMS[carouselIdx]);
}
let voteBtn=document.getElementById('carouselVoteBtn');
if(!voteBtn){
 voteBtn=document.createElement('button');
 voteBtn.id='carouselVoteBtn'; voteBtn.className='gem-btn big';voteBtn.textContent='Проголосовать';
 document.getElementById('carouselDesc').after(voteBtn);
}
voteBtn.onclick=()=>openVote(CAROUSEL_NOMS[carouselIdx]);

/* ---------- кнопки под Шефом и Королевой ---------- */
document.querySelectorAll('.crown-card').forEach((card,i)=>{
  card.removeAttribute('onclick');
  card.onclick=()=>openVote(NOMINATIONS[i]);
  const b=document.createElement('button'); b.type='button'; b.className='gem-btn big'; b.style.marginTop='16px'; b.textContent='Проголосовать';
  card.appendChild(b);
});

const mainIcon=document.getElementById('carouselMainIcon');
mainIcon.onclick=()=>{const n=CAROUSEL_NOMS[carouselIdx];if(NI(n)!=='lemon'||pickOf(n))openVote(n)};
const _uc=window.updateCarousel;
window.updateCarousel=function(){
  _uc.apply(this,arguments);
  const n=CAROUSEL_NOMS[carouselIdx];
  mainIcon.style.cursor='pointer';
  const len=CAROUSEL_NOMS.length;
  for(const [id,offset] of [['carouselPrevPreview',-1],['carouselNextPreview',1]]){
    const item=CAROUSEL_NOMS[(carouselIdx+offset+len)%len];
    if(pickOf(item))document.getElementById(id).innerHTML=iconHTML(item);
  }
  if(n && pickOf(n)) document.getElementById('carouselMainIcon').innerHTML=iconHTML(n);
};
if(typeof window.applyPersona==='function'){
  const _ap=window.applyPersona;
  window.applyPersona=function(){ const r=_ap.apply(this,arguments); applyCrownPicks(); return r; };
}
if(typeof window.syncPersona==='function'){
  const _sp=window.syncPersona;
  window.syncPersona=function(){ const r=_sp.apply(this,arguments); refreshAll(); return r; };
}

/* ---------- кнопка «Сбросить голоса» рядом с персонализацией ---------- */
document.querySelectorAll('.pz-toggle').forEach(t=>{
  const mob=t.classList.contains('md:hidden');
  const b=document.createElement('button'); b.type='button';
  b.className='pz-reset '+(mob?'md:hidden w-10 h-10 flex flex-col items-center justify-center leading-none':'px-2.5 py-1 text-[10px] uppercase tracking-widest font-bold');
  b.title='Сбросить голоса'; b.setAttribute('aria-label','Сбросить голоса');
  b.style.visibility='hidden';
  const label=mob?'<span class="text-base">🗑️</span><span class="text-[8px] tracking-wider mt-0.5">СБРОС</span>':'🗑️ Сбросить голоса';
  const ask=mob?'<span class="text-base">❓</span><span class="text-[8px] tracking-wider mt-0.5">ТОЧНО?</span>':'❓ Точно сбросить?';
  b.innerHTML=label;
  let armed=null;
  b.onclick=()=>{
    if(!(typeof currentUser!=='undefined'&&currentUser)) return;
    if(!armed){
      b.innerHTML=ask;
      armed=setTimeout(()=>{ armed=null; b.innerHTML=label; },3000);
      return;
    }
    clearTimeout(armed); armed=null; b.innerHTML=label;
    try{ localStorage.removeItem(pkey()); }catch(e){}
    closeVote(); refreshAll();
    if(typeof showToast==='function') showToast('Голоса сброшены, можно голосовать заново');
  };
  t.insertAdjacentElement('afterend',b);
});
function syncReset(){
  const ok=typeof currentUser!=='undefined'&&currentUser;
  document.querySelectorAll('.pz-reset').forEach(b=>b.style.visibility=ok?'visible':'hidden');
}
{ const _sp2=window.syncPersona;
  if(typeof _sp2==='function') window.syncPersona=function(){ const r=_sp2.apply(this,arguments); syncReset(); return r; }; }
syncReset();

refreshAll();
}
if(document.readyState==='complete') boot(); else window.addEventListener('load',boot);
window.fsnBoot20261222f=boot;
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot,{once:true}); else boot();
})();