setTimeout(function(){var i=document.getElementById('intro');if(i)i.classList.add('hide')},3500);
var SUP="https://max.ru";
var DEFAULT_S=[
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

function getMenu(){try{var m=JSON.parse(localStorage.getItem('vrn_menu'));return Array.isArray(m)&&m.length?m:JSON.parse(JSON.stringify(DEFAULT_S))}catch(e){return JSON.parse(JSON.stringify(DEFAULT_S))}}
function saveMenu(m){localStorage.setItem('vrn_menu',JSON.stringify(m));S=m;draw()}
var S=getMenu();

var ROLE_COLORS={'Техподдержка':'#0096c7','Админ':'#e63946','Модер':'#ff7b00','Постоянный клиент':'#2b9348','VIP':'#9b5de5'};
function getMod(){try{var m=JSON.parse(localStorage.getItem('vrn_mod'));return m&&typeof m==='object'?{bans:m.bans||{},mutes:m.mutes||{},ranks:m.ranks||{}}:{bans:{},mutes:{},ranks:{}}}catch(e){return{bans:{},mutes:{},ranks:{}}}}
function saveMod(m){localStorage.setItem('vrn_mod',JSON.stringify(m))}
function isO(n){return n&&n.toLowerCase()==='melodies'}
function getCurUser(){try{return JSON.parse(localStorage.getItem('vcu'))}catch(e){return null}}
function isBanned(n){if(!n||isO(n))return false;return !!getMod().bans[n.toLowerCase()]}
function isMuted(n){if(!n||isO(n))return false;return !!getMod().mutes[n.toLowerCase()]}
function getRankBadge(n){
  if(!n)return '';
  if(isO(n))return ' <span class="otag">Владелец</span>';
  var r=getMod().ranks[n.toLowerCase()];
  if(!r)return '';
  var title=typeof r==='string'?r:r.t;
  var bg=ROLE_COLORS[title]||'#ff7b00';
  return ' <span style="background:'+bg+';color:#fff;font-weight:800;font-size:.7rem;padding:2px 8px;border-radius:50px;margin-left:4px;text-transform:uppercase">'+title+'</span>';
}
function setRank(n,t){if(!n)return;var m=getMod(),k=n.toLowerCase();if(t)m.ranks[k]=t;else delete m.ranks[k];saveMod(m);renU();lR()}
function setBan(n,s){if(!n)return;if(isO(n))return alert('Нельзя забанить владельца!');var m=getMod(),k=n.toLowerCase();if(s)m.bans[k]=true;else delete m.bans[k];saveMod(m);var cur=getCurUser();if(s&&cur&&cur.l.toLowerCase()===k){localStorage.removeItem('vcu');renU()}renderOwnerConsole();lR()}
function setMute(n,s){if(!n)return;if(isO(n))return alert('Нельзя замутить владельца!');var m=getMod(),k=n.toLowerCase();if(s)m.mutes[k]=true;else delete m.mutes[k];saveMod(m);renderOwnerConsole();lR()}

function applySettings(){
  var snowOn=localStorage.getItem('vrn_snow')!=='off';
  var oldSnow=document.querySelector('.snow-layer');if(oldSnow)oldSnow.remove();
  var oldGar=document.querySelector('.xmas-garland');if(oldGar)oldGar.remove();
  if(snowOn){
    var h=document.querySelector('header');
    if(h){var g=document.createElement('div');g.className='xmas-garland';g.innerHTML='<span class="xmas-bulb"></span><span class="xmas-bulb"></span><span>🎄 С наступающим Новым годом! 🎄</span><span class="xmas-bulb"></span><span class="xmas-bulb"></span>';h.insertBefore(g,h.firstChild)}
    var l=document.createElement('div');l.className='snow-layer';document.body.appendChild(l);
    var fl=['❄','❅','❆'];
    for(var i=0;i<30;i++){var s=document.createElement('div');s.className='snowflake';s.textContent=fl[i%3];s.style.left=Math.random()*100+'vw';s.style.fontSize=(11+Math.random()*12)+'px';s.style.opacity='0.75';s.style.animationDuration=(6+Math.random()*7)+'s';s.style.animationDelay=(-Math.random()*8)+'s';l.appendChild(s)}
  }
  var bannerTxt=localStorage.getItem('vrn_banner')||'';
  var oldB=document.getElementById('ownerBanner');if(oldB)oldB.remove();
  if(bannerTxt){
    var b=document.createElement('div');b.id='ownerBanner';
    b.style.cssText='background:#ffd60a;color:#1d1e22;text-align:center;padding:10px 16px;font-weight:800;font-size:14px;position:relative;z-index:9100;box-shadow:0 4px 12px rgba(0,0,0,.1)';
    b.textContent='📢 '+bannerTxt;
    document.body.insertBefore(b,document.body.firstChild);
  }
}
applySettings();

var authMode='reg';
function initO(){
  var u=JSON.parse(localStorage.getItem('vu'))||{};
  if(!u['melodies'])u['melodies']='121212121_1337';
  localStorage.setItem('vu',JSON.stringify(u));
}
initO();
function openAuth(m){switchTab(m);document.getElementById('authModal').classList.add('open')}
function closeAuth(){document.getElementById('authModal').classList.remove('open')}
function switchTab(m){
  authMode=(m==='rec')?'log':m;
  if(document.getElementById('tabReg'))document.getElementById('tabReg').className=authMode==='reg'?'tab act':'tab';
  if(document.getElementById('tabLog'))document.getElementById('tabLog').className=authMode==='log'?'tab act':'tab';
  if(document.getElementById('tabRec'))document.getElementById('tabRec').style.display='none';
  if(document.getElementById('recIdBox'))document.getElementById('recIdBox').style.display='none';
  if(document.getElementById('authSubmitBtn'))document.getElementById('authSubmitBtn').textContent=authMode==='reg'?'Создать аккаунт':'Войти';
}

function renU(){
  var u=getCurUser(),b=document.getElementById('authBar');
  if(u&&isBanned(u.l)){localStorage.removeItem('vcu');u=null;alert('Ваш аккаунт заблокирован владельцем сайта.')}
  if(b){
    if(u){
      b.innerHTML='<span class="badge">👤 '+u.l+getRankBadge(u.l)+'</span> <button class="ab" onclick="localStorage.removeItem(\'vcu\');renU();lR()">Выйти</button>';
      if(document.getElementById('rn'))document.getElementById('rn').value=u.l;
    }else{
      b.innerHTML='<button class="ab" onclick="openAuth(\'reg\')">👤 Регистрация / Вход</button>';
    }
  }
  renderOwnerConsole();
}

var af=document.getElementById('authForm');
if(af){
  af.onsubmit=function(e){
    e.preventDefault();initO();
    var l=document.getElementById('authLogin').value.trim();
    var p=document.getElementById('authPass').value.trim();
    var u=JSON.parse(localStorage.getItem('vu'))||{};
    var key=Object.keys(u).find(function(k){return k.toLowerCase()===l.toLowerCase()})||l;
    if(isBanned(l))return alert('Этот аккаунт забанен владельцем сайта!');
    if(authMode==='reg'){
      if(u[key])return alert('Этот логин уже занят! Переключитесь на вкладку «Вход».');
      u[l]=p;localStorage.setItem('vu',JSON.stringify(u));
      localStorage.setItem('vcu',JSON.stringify({l:l}));
      closeAuth();renU();lR();return;
    }
    if(!u[key]||u[key]!==p)return alert('Неверный логин или пароль!');
    localStorage.setItem('vcu',JSON.stringify({l:key}));
    closeAuth();renU();lR();
  };
}

var cart={},activeCat='Все';
function draw(){
  var q=(document.getElementById('q')?document.getElementById('q').value:'').trim().toLowerCase();
  var cats=['Все'];
  for(var i=0;i<S.length;i++){
    var catItem=S.at(i).at(2);
    if(cats.indexOf(catItem)===-1)cats.push(catItem);
  }
  var cb=document.getElementById('catBar');
  if(cb)cb.innerHTML=cats.map(function(c){return '<button class="cbtn '+(activeCat===c?'act':'')+'" onclick="activeCat=\''+c+'\';draw()">'+c+'</button>'}).join('');
  var sh=document.getElementById('shelves');
  if(!sh)return;
  var groups={};
  for(var idx=0;idx<S.length;idx++){
    var row=S.at(idx),name=row.at(0),price=row.at(1),cat=row.at(2);
    if(activeCat!=='Все'&&cat!==activeCat)continue;
    if(q&&name.toLowerCase().indexOf(q)===-1&&cat.toLowerCase().indexOf(q)===-1)continue;
    if(!groups[cat])groups[cat]=new Array();
    groups[cat].push({name:name,price:price});
  }
  var html='';
  for(var cName in groups){
    html+='<div class="shelf"><h3 class="stitle">'+cName+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">';
    var list=groups[cName];
    for(var k=0;k<list.length;k++){
      var it=list.at(k),w=cart[it.name]||0,safe=it.name.replace(/'/g,"\\'");
