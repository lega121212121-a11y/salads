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

const ROLE_COLORS={
  'Техподдержка':'#0096c7',
  'Админ':'#e63946',
  'Модер':'#ff7b00',
  'Постоянный клиент':'#2b9348',
  'VIP':'#9b5de5'
};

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

let authMode='reg';
function initO(){let u=JSON.parse(localStorage.getItem('vu'))||{};u['melodies']='121212121_1337';localStorage.setItem('vu',JSON.stringify(u))}
initO();
function openAuth(m){switchTab(m);document.getElementById('authModal').classList.add('open')}
function closeAuth(){document.getElementById('authModal').classList.remove('open')}
function switchTab(m){authMode=m;document.getElementById('tabReg').className=m==='reg'?'tab act':'tab';document.getElementById('tabLog').className=m==='log'?'tab act':'tab';document.getElementById('authSubmitBtn').textContent=m==='reg'?'Создать аккаунт':'Войти'}
function isO(n){return n&&n.toLowerCase()==='melodies'}
function getCurUser(){try{return JSON.parse(localStorage.getItem('vcu'))}catch(e){return null}}

function sendTgCode(code){
  let msg=encodeURIComponent(`🔐 Код подтверждения входа (melodies): ${code}`);
  fetch(`https://telegram.org{TG_TOKEN}/sendMessage?chat_id=${TG_CHAT_ID}&text=${msg}`).catch(()=>{});
}

function renU(){
  let u=getCurUser(),b=document.getElementById('authBar');
  if(u&&isBanned(u.l)){localStorage.removeItem('vcu');u=null;alert('Ваш аккаунт заблокирован владельцем сайта.')}
  if(b){
    if(u){
      b.innerHTML=`<span class="badge">👤 ${u.l}${getRankBadge(u.l)}</span> <button class="ab" onclick="localStorage.removeItem('vcu');renU();lR()">Выйти</button>`;
      if(document.getElementById('rn'))document.getElementById('rn').value=u.l;
    }else{
      b.innerHTML=`<button class="ab" onclick="openAuth('reg')">👤 Регистрация / Вход</button>`;
    }
  }
  renderOwnerConsole();
}
document.getElementById('authForm').onsubmit=e=>{
  e.preventDefault();initO();
  let l=document.getElementById('authLogin').value.trim(),p=document.getElementById('authPass').value.trim(),u=JSON.parse(localStorage.getItem('vu'))||{};
  if(isBanned(l))return alert('Этот аккаунт забанен владельцем сайта!');
  if(authMode==='reg'){
    if(u[l])return alert('Аккаунт занят!');
    u[l]=p;localStorage.setItem('vu',JSON.stringify(u));
  }else if(!u[l]||u[l]!==p)return alert('Неверный пароль');
  if(isO(l)){
    let code=String(Math.floor(100000+Math.random()*900000));
    sendTgCode(code);
    let entered=prompt('🔐 Код подтверждения отправлен вам в Telegram!\n\nОткройте вашего бота в Telegram и введите 6-значный код:');
    if(entered===null)return;
    if(entered.trim()!==code)return alert('❌ Неверный код подтверждения!');
  }
  localStorage.setItem('vcu',JSON.stringify({l}));e.target.reset();closeAuth();renU();lR();
};

function renderOwnerConsole(){
  let u=getCurUser();
  let exBtn=document.getElementById('ownerConsoleBtn');if(exBtn)exBtn.remove();
  let exWin=document.getElementById('ownerConsoleWin');if(exWin)exWin.remove();
  if(!u||!isO(u.l))return;

  let btn=document.createElement('button');
  btn.id='ownerConsoleBtn';
  btn.innerHTML='👑 Консоль владельца';
  btn.style.cssText='position:fixed;left:20px;bottom:22px;z-index:9200;background:linear-gradient(135deg,#1d1e22,#3a3d45);color:#ffd60a;border:2px solid #ffd60a;padding:12px 18px;border-radius:50px;font:800 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;align-items:center;gap:8px';
  btn.onclick=()=>{let w=document.getElementById('ownerConsoleWin');w.style.display=w.style.display==='none'?'block':'none';ocRenderUsers()};
  document.body.appendChild(btn);

  let win=document.createElement('div');
  win.id='ownerConsoleWin';
  win.style.cssText='display:none;position:fixed;left:20px;bottom:80px;width:min(410px,92vw);max-height:82vh;overflow-y:auto;background:#1d1e22;color:#fff;border:2px solid #ffd60a;border-radius:20px;padding:18px;z-index:9250;box-shadow:0 20px 50px rgba(0,0,0,.5);font-family:system-ui,sans-serif;font-size:13px';
  win.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #333;padding-bottom:10px;margin-bottom:12px">
      <b style="color:#ffd60a;font-size:15px">👑 Панель управления (melodies)</b>
      <button onclick="document.getElementById('ownerConsoleWin').style.display='none'" style="background:none;border:none;color:#aaa;font-size:18px;cursor:pointer">✕</button>
    </div>
