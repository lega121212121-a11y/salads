setTimeout(()=>{let i=document.getElementById('intro');if(i)i.classList.add('hide')},3500);
const SUP="https://max.ru";
const TG_TOKEN="9132188044:AAGJjftWWhsI7CpL0pbl3A_RU9Vu3ry8jEs";
const TG_CHAT_ID="7846686483";

const DEFAULT_S=[
  ["Морковь",70,"🥗 Классика и овощи"],["Спаржа",95,"🥗 Классика и овощи"],["Фунчоза",50,"🥗 Классика и овощи"],
  ["Баклажаны вял.",65,"🥗 Классика и овощи"],["Баклажаны хе",80,"🥗 Классика и овощи"],["Баклажаны грибы",100,"🥗 Классика и овощи"],
  ["Кабачки",100,"🥗 Классика и овощи"],["Помидоры",100,"🥗 Классика и овощи"],["Огурцы битые",100,"🥗 Классика и овощи"],
  ["Цветная кап.",120,"🥗 Классика и овощи"],["Брокколи",120,"🥗 Классика и овощи"],["Кукуруза",150,"🥗 Классика и овощи"],
  ["Ким чи",90,"🥗 Классика и овощи"],["Витаминный",70,"🥗 Классика и овощи"],["Весенний",80,"🥗 Классика и овощи"],
  ["Провансаль",80,"🥗 Классика и овощи"],["Шафран",70,"🥗 Классика и овощи"],["Гурьевская",70,"🥗 Классика и овощи"],
  ["Лечо",100,"🥗 Классика и овощи"],["Дайкон",90,"🥗 Классика и овощи"],["Перец",70,"🥗 Классика и овощи"],
  ["Перец халапеньо",100,"🥗 Классика и овощи"],["Перец черри",350,"🥗 Классика и овощи"],["Мясо соевое",70,"🥗 Классика и овощи"],
  ["Голубцы",70,"🥗 Классика и овощи"],
  ["Грузди",150,"🍄 Грибы"],["Опята",150,"🍄 Грибы"],["Маслята",150,"🍄 Грибы"],["Шампиньоны",150,"🍄 Грибы"],["Кораллы",150,"🍄 Грибы"],
  ["Креветки",350,"🦐 Морепродукты и рыба"],["Креветка сурими",200,"🦐 Морепродукты и рыба"],["Кальмары",250,"🦐 Морепродукты и рыба"],
  ["Осьминожки",350,"🦐 Морепродукты и рыба"],["Гребешки",150,"🦐 Морепродукты и рыба"],["Рыба хе",150,"🦐 Морепродукты и рыба"],
  ["Сельдь",150,"🦐 Морепродукты и рыба"],["Морская",70,"🦐 Морепродукты и рыба"],["Морская витамин",70,"🦐 Морепродукты и рыба"],
  ["Чука",150,"🦐 Морепродукты и рыба"],
  ["Курица Хе",200,"🥩 Мясные закуски"],["Язык Хе",200,"🥩 Мясные закуски"],["Уши",150,"🥩 Мясные закуски"],["Рубец",150,"🥩 Мясные закуски"],
  ["Огурцы бочка",35,"🥒 Бочковые соленья"],["Помидоры бочка",35,"🥒 Бочковые соленья"],["Капуста кислая",35,"🥒 Бочковые соленья"],["Капуста сладкая",35,"🥒 Бочковые соленья"]
];

function getMenu(){try{let m=JSON.parse(localStorage.getItem('vrn_menu'));return Array.isArray(m)&&m.length?m:JSON.parse(JSON.stringify(DEFAULT_S))}catch(e){return JSON.parse(JSON.stringify(DEFAULT_S))}}
function saveMenu(m){localStorage.setItem('vrn_menu',JSON.stringify(m));draw()}
let S=getMenu();

/* СИСТЕМА ОХРАНЫ И TELEGRAM-УВЕДОМЛЕНИЙ */
function sendTgAlert(text){
  let msg=encodeURIComponent(text);
  fetch(`https://telegram.org{TG_TOKEN}/sendMessage?chat_id=${TG_CHAT_ID}&text=${msg}`).catch(()=>{});
}
function genRecId(){
  let chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let p1=Math.floor(1000+Math.random()*9000);
  let p2=chars[Math.floor(Math.random()*chars.length)]+chars[Math.floor(Math.random()*chars.length)];
  return `VRN-${p1}-${p2}`;
}
function getRecIds(){try{return JSON.parse(localStorage.getItem('vrn_recids'))||{}}catch(e){return{}}}
function saveRecIds(r){localStorage.setItem('vrn_recids',JSON.stringify(r))}
function getSecLogs(){try{let l=JSON.parse(localStorage.getItem('vrn_seclogs'));return Array.isArray(l)?l:new Array()}catch(e){return new Array()}}
function logSecurity(event,login,details){
  let logs=getSecLogs();
  let time=new Date().toLocaleString('ru-RU');
  logs.unshift({time,event,login,details});
  if(logs.length>50)logs.pop();
  localStorage.setItem('vrn_seclogs',JSON.stringify(logs));
  sendTgAlert(`🚨 ОХРАНА САЙТА (${time})\nСобытие: ${event}\nАккаунт: ${login}\nДетали: ${details}`);
}

const ROLE_COLORS={'Техподдержка':'#0096c7','Админ':'#e63946','Модер':'#ff7b00','Постоянный клиент':'#2b9348','VIP':'#9b5de5'};
function getMod(){try{let m=JSON.parse(localStorage.getItem('vrn_mod'));return m&&typeof m==='object'?{bans:m.bans||{},mutes:m.mutes||{},ranks:m.ranks||{}}:{bans:{},mutes:{},ranks:{}}}catch(e){return{bans:{},mutes:{},ranks:{}}}}
function saveMod(m){localStorage.setItem('vrn_mod',JSON.stringify(m))}
function isBanned(n){if(!n||isO(n))return false;return !!getMod().bans[n.toLowerCase()]}
function isMuted(n){if(!n||isO(n))return false;return !!getMod().mutes[n.toLowerCase()]}
function getRankBadge(n){
  if(!n)return '';
  if(isO(n))return ' <span class="otag">Владелец</span>';
  let r=getMod().ranks[n.toLowerCase()];
  if(!r)return '';
  let title=typeof r==='string'?r:r.t;
  let bg=ROLE_COLORS[title]||'#ff7b00';
  return ` <span style="background:${bg};color:#fff;font-weight:800;font-size:.7rem;padding:2px 8px;border-radius:50px;margin-left:4px;text-transform:uppercase">${title}</span>`;
}
function setRank(n,t){if(!n)return;let m=getMod(),k=n.toLowerCase();if(t)m.ranks[k]=t;else delete m.ranks[k];saveMod(m);renU();lR()}
function setBan(n,s){if(!n)return;if(isO(n))return alert('Нельзя забанить владельца!');let m=getMod(),k=n.toLowerCase();if(s)m.bans[k]=true;else delete m.bans[k];saveMod(m);let cur=getCurUser();if(s&&cur&&cur.l.toLowerCase()===k){localStorage.removeItem('vcu');renU()}if(typeof ocRenderUsers==='function')ocRenderUsers();lR()}
function setMute(n,s){if(!n)return;if(isO(n))return alert('Нельзя замутить владельца!');let m=getMod(),k=n.toLowerCase();if(s)m.mutes[k]=true;else delete m.mutes[k];saveMod(m);if(typeof ocRenderUsers==='function')ocRenderUsers();lR()}

function applySettings(){
  let snowOn=localStorage.getItem('vrn_snow')!=='off';
  let oldSnow=document.querySelector('.snow-layer');if(oldSnow)oldSnow.remove();
  let oldGar=document.querySelector('.xmas-garland');if(oldGar)oldGar.remove();
  if(snowOn){
    let h=document.querySelector('header');
    if(h){let g=document.createElement('div');g.className='xmas-garland';g.innerHTML='<span class="xmas-bulb"></span><span class="xmas-bulb"></span><span>🎄 С наступающим Новым годом! 🎄</span><span class="xmas-bulb"></span><span class="xmas-bulb"></span>';h.insertBefore(g,h.firstChild)}
    let l=document.createElement('div');l.className='snow-layer';document.body.appendChild(l);
    for(let i=0;i<30;i++){let s=document.createElement('div');s.className='snowflake';s.textContent=['❄','❅','❆'][i%3];s.style.left=Math.random()*100+'vw';s.style.fontSize=(11+Math.random()*12)+'px';s.style.opacity='0.75';s.style.animationDuration=(6+Math.random()*7)+'s';s.style.animationDelay=(-Math.random()*8)+'s';l.appendChild(s)}
  }
  let bannerTxt=localStorage.getItem('vrn_banner')||'';
  let oldB=document.getElementById('ownerBanner');if(oldB)oldB.remove();
  if(bannerTxt){
    let b=document.createElement('div');b.id='ownerBanner';
    b.style.cssText='background:#ffd60a;color:#1d1e22;text-align:center;padding:10px 16px;font-weight:800;font-size:14px;position:relative;z-index:9100;box-shadow:0 4px 12px rgba(0,0,0,.1)';
    b.textContent='📢 '+bannerTxt;
    document.body.insertBefore(b,document.body.firstChild);
  }
}
applySettings();

let authMode='reg',failCount={};
function initO(){
  let u=JSON.parse(localStorage.getItem('vu'))||{};
  if(!u['melodies'])u['melodies']='121212121_1337';
  localStorage.setItem('vu',JSON.stringify(u));
  let r=getRecIds();
  if(!r['melodies']){r['melodies']='VRN-1337-OW';saveRecIds(r)}
}
initO();
function openAuth(m){switchTab(m);document.getElementById('authModal').classList.add('open')}
function closeAuth(){document.getElementById('authModal').classList.remove('open')}
function switchTab(m){
  authMode=m;
  if(document.getElementById('tabReg'))document.getElementById('tabReg').className=m==='reg'?'tab act':'tab';
  if(document.getElementById('tabLog'))document.getElementById('tabLog').className=m==='log'?'tab act':'tab';
  if(document.getElementById('tabRec'))document.getElementById('tabRec').className=m==='rec'?'tab act':'tab';
  let recBox=document.getElementById('recIdBox');
  let recInp=document.getElementById('authRecId');
  let passLbl=document.getElementById('authPassLbl');
  let btn=document.getElementById('authSubmitBtn');
  if(m==='rec'){
    if(recBox)recBox.style.display='flex';
    if(recInp)recInp.required=true;
    if(passLbl)passLbl.textContent='Новый пароль';
    if(btn)btn.textContent='Восстановить и сменить пароль';
  }else{
    if(recBox)recBox.style.display='none';
    if(recInp)recInp.required=false;
    if(passLbl)passLbl.textContent='Пароль';
    if(btn)btn.textContent=m==='reg'?'Создать аккаунт':'Войти';
  }
}
function isO(n){return n&&n.toLowerCase()==='melodies'}
function getCurUser(){try{return JSON.parse(localStorage.getItem('vcu'))}catch(e){return null}}

function renU(){
  let u=getCurUser(),b=document.getElementById('authBar');
  if(u&&isBanned(u.l)){localStorage.removeItem('vcu');u=null;alert('Ваш аккаунт заблокирован владельцем сайта.')}
  if(b){
    if(u){
      let rids=getRecIds();
      let myId=rids[u.l]||rids[u.l.toLowerCase()]||'';
      b.innerHTML=`<span class="badge" title="Ваш ID восстановления: ${myId}">👤 ${u.l}${getRankBadge(u.l)}</span> <button class="ab" onclick="alert('🔑 Ваш ID восстановления: ${myId}\\nСохраните его в надёжном месте!')" title="Показать ID восстановления">🔑 ID</button> <button class="ab" onclick="localStorage.removeItem('vcu');renU();lR()">Выйти</button>`;
      if(document.getElementById('rn'))document.getElementById('rn').value=u.l;
    }else{
      b.innerHTML=`<button class="ab" onclick="openAuth('reg')">👤 Регистрация / Вход</button>`;
    }
  }
  renderOwnerConsole();
}

document.getElementById('authForm').onsubmit=e=>{
  e.preventDefault();initO();
  let l=document.getElementById('authLogin').value.trim();
  let p=document.getElementById('authPass').value.trim();
  let u=JSON.parse(localStorage.getItem('vu'))||{};
  let rids=getRecIds();

  if(isBanned(l)){
    logSecurity('Попытка входа забаненного',l,'Заблокированный пользователь пытался войти');
    return alert('Этот аккаунт забанен владельцем сайта!');
  }

  if(authMode==='rec'){
    let enteredId=(document.getElementById('authRecId').value||'').trim().toUpperCase();
