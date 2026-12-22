const SUP = "https://max.ru"; // Техподдержка и заказы (не трогаем)
const BOT_USERNAME = "Koreinmellbot"; // Бот модерации, 2FA-кодов и кика
const ADMIN_TG_ID = "7846686483";
const TG_TOKEN =  9028044056:AAG5ef_BLj_b85ZP0ELZXIwO-VMh6Y7zCKM

setTimeout(()=>{let i=document.getElementById('intro');if(i)i.classList.add('hide')},3500);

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
function saveMenu(m){localStorage.setItem('vrn_menu',JSON.stringify(m));S=m;draw()}
let S=getMenu();

/* УПРАВЛЕНИЕ СЕССИЯМИ И ЗАЩИТА ОТ ВЗЛОМА */
function getDeviceSessionId(){
  let sid = sessionStorage.getItem('vrn_sid');
  if(!sid){
    sid = 'SES-' + Math.floor(100000 + Math.random() * 900000);
    sessionStorage.setItem('vrn_sid', sid);
  }
  return sid;
}
function getKickMap(){try{return JSON.parse(localStorage.getItem('vrn_kicks'))||{}}catch(e){return{}}}
function saveKickMap(k){localStorage.setItem('vrn_kicks',JSON.stringify(k))}

/* ОТПРАВКА В БОТА + ID-ДОКАЗАТЕЛЬСТВО В КАЖДОМ СООБЩЕНИИ */
function sendTgAlert(text, forceLogin){
  let cur = getCurUser();
  let login = forceLogin || (cur ? cur.l : 'Гость');
  let rids = getRecIds();
  let accId = (login !== 'Гость') ? (rids[login] || rids[login.toLowerCase()] || 'Не присвоен') : 'Без аккаунта';
  let sid = getDeviceSessionId();

  let fullText = `${text}\n\n🆔 Аккаунт: ${login}\n🔑 ID-доказательство: ${accId}\n📱 Сессия: ${sid}` +
    (login !== 'Гость' ? `\n⚡ Выкинуть взломщика: /kick ${login}` : '');

  if(TG_TOKEN && !TG_TOKEN.includes('ВСТАВЬ')){
    let msg = encodeURIComponent(fullText);
    fetch(`https://telegram.org{TG_TOKEN}/sendMessage?chat_id=${ADMIN_TG_ID}&text=${msg}`).catch(()=>{});
  }
  return fullText;
}

function openModBot(payload){
  let url = `https://t.me{BOT_USERNAME}` + (payload ? `?start=${encodeURIComponent(payload)}` : '');
  window.open(url, '_blank');
}

/* ПРИЁМ КОМАНД ИЗ БОТА (/kick логин, /kickall) ДЛЯ ВЫБРОСА ВЗЛОМЩИКОВ */
async function pollBotCommands(){
  if(!TG_TOKEN || TG_TOKEN.includes('ВСТАВЬ')) return;
  try{
    let lastUpd = parseInt(localStorage.getItem('vrn_tg_offset') || '0');
    let res = await fetch(`https://telegram.org{TG_TOKEN}/getUpdates?offset=${lastUpd + 1}&timeout=1`);
    let data = await res.json();
    if(!data.ok || !Array.isArray(data.result)) return;

    let kicks = getKickMap();
    let changed = false;

    for(let upd of data.result){
      localStorage.setItem('vrn_tg_offset', String(upd.update_id));
      let msg = upd.message;
      if(!msg || String(msg.chat.id) !== String(ADMIN_TG_ID) || !msg.text) continue;

      let txt = msg.text.trim();
      if(txt.toLowerCase().startsWith('/kickall')){
        kicks['*'] = Date.now();
        changed = true;
        sendTgAlert('🛡️ Команда /kickall выполнена: все активные сессии принудительно завершены!', 'Система');
      } else if(txt.toLowerCase().startsWith('/kick ')){
        let target = txt.slice(6).trim().toLowerCase();
        if(target){
          kicks[target] = Date.now();
          changed = true;
          sendTgAlert(`🛡️ Сессия аккаунта "${target}" принудительно завершена по команде /kick!`, target);
        }
      }
    }

    if(changed) saveKickMap(kicks);
    checkCurrentSessionKick();
  }catch(e){}
}

function checkCurrentSessionKick(){
  let cur = getCurUser();
  if(!cur) return;
  let kicks = getKickMap();
  let loginTime = cur.ts || 0;
  let kickTime = Math.max(kicks['*'] || 0, kicks[cur.l.toLowerCase()] || 0);

  if(kickTime > loginTime){
    localStorage.removeItem('vcu');
    sessionStorage.removeItem('vrn_sid');
    renU();
    lR();
    alert('🚨 Ваша сессия была принудительно завершена через Telegram-бота безопасности! Выполните вход заново с кодом подтверждения.');
  }
}

setInterval(pollBotCommands, 5000);

function genRecId(){
  let chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let p1=Math.floor(1000+Math.random()*9000);
  let p2=chars[Math.floor(Math.random()*chars.length)]+chars[Math.floor(Math.random()*chars.length)];
  return `VRN-${p1}-${p2}`;
}
function getRecIds(){try{return JSON.parse(localStorage.getItem('vrn_recids'))||{}}catch(e){return{}}}
function saveRecIds(r){localStorage.setItem('vrn_recids',JSON.stringify(r))}
function getSecLogs(){try{let l=JSON.parse(localStorage.getItem('vrn_seclogs'));return Array.isArray(l)?l:[]}catch(e){return[]}}
function logSecurity(event,login,details){
  let logs=getSecLogs();
  let time=new Date().toLocaleString('ru-RU');
  logs.unshift({time,event,login,details});
  if(logs.length>50)logs.pop();
  localStorage.setItem('vrn_seclogs',JSON.stringify(logs));
  sendTgAlert(`🚨 ОХРАНА САЙТА (${time})\nСобытие: ${event}\nДетали: ${details}`, login);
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
function setBan(n,s){if(!n)return;if(isO(n))return alert('Нельзя забанить владельца!');let m=getMod(),k=n.toLowerCase();if(s)m.bans[k]=true;else delete m.bans[k];saveMod(m);let cur=getCurUser();if(s&&cur&&cur.l.toLowerCase()===k){localStorage.removeItem('vcu');renU()}renderOwnerConsole();lR()}
function setMute(n,s){if(!n)return;if(isO(n))return alert('Нельзя замутить владельца!');let m=getMod(),k=n.toLowerCase();if(s)m.mutes[k]=true;else delete m.mutes[k];saveMod(m);renderOwnerConsole();lR()}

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
