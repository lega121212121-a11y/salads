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
  sh.innerHTML='';
  var groups={};
  for(var idx=0;idx<S.length;idx++){
    var row=S.at(idx),name=row.at(0),price=row.at(1),cat=row.at(2);
    if(activeCat!=='Все'&&cat!==activeCat)continue;
    if(q&&name.toLowerCase().indexOf(q)===-1&&cat.toLowerCase().indexOf(q)===-1)continue;
    if(!groups[cat])groups[cat]=new Array();
    groups[cat].push({name:name,price:price});
  }
  var hasAny=false;
  for(var cName in groups){
    hasAny=true;
    var shelf=document.createElement('div');shelf.className='shelf';
    var h3=document.createElement('h3');h3.className='stitle';h3.textContent=cName;
    var grid=document.createElement('div');
    grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px';
    var list=groups[cName];
    for(var k=0;k<list.length;k++){
      (function(it){
        var w=cart[it.name]||0;
        var card=document.createElement('div');
        card.style.cssText='background:#fff;border:1.5px solid '+(w>0?'var(--a)':'var(--b)')+';border-radius:18px;padding:16px;box-shadow:var(--sh);display:flex;flex-direction:column;justify-content:space-between;gap:12px';
        var top=document.createElement('div');
        top.innerHTML='<div style="font-weight:800;font-size:1.05rem">'+it.name+'</div><div style="color:var(--pd);font-weight:700;font-size:.92rem;margin-top:2px">'+it.price+' ₽ <span style="color:var(--m);font-weight:400;font-size:.82rem">/ 100 г</span></div>';
        var ctrl=document.createElement('div');
        ctrl.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--bg);padding:6px;border-radius:12px';
        var bMinus=document.createElement('button');bMinus.className='qbtn';bMinus.textContent='−';bMinus.onclick=function(){chgW(it.name,-50)};
        var inp=document.createElement('input');inp.type='number';inp.min='0';inp.step='50';inp.value=w;
        inp.style.cssText='width:72px;text-align:center;border:1px solid var(--b);border-radius:8px;padding:4px;font:700 .9rem inherit';
        inp.onchange=function(){setW(it.name,this.value)};
        var unit=document.createElement('span');unit.style.cssText='font-size:.8rem;color:var(--m)';unit.textContent='г';
        var bPlus=document.createElement('button');bPlus.className='qbtn';bPlus.textContent='+';bPlus.onclick=function(){chgW(it.name,50)};
        ctrl.append(bMinus,inp,unit,bPlus);
        card.append(top,ctrl);
        grid.appendChild(card);
      })(list.at(k));
    }
    shelf.append(h3,grid);
    sh.appendChild(shelf);
  }
  if(!hasAny)sh.innerHTML='<p style="text-align:center;color:var(--m)">Ничего не найдено по вашему запросу.</p>';
  updCart();
}

function chgW(n,d){var next=Math.max(0,(cart[n]||0)+d);if(next===0)delete cart[n];else cart[n]=next;draw()}
function setW(n,v){var num=Math.max(0,parseInt(v,10)||0);if(num===0)delete cart[n];else cart[n]=num;draw()}

function updCart(){
  var ci=document.getElementById('ci');if(!ci)return;
  var keys=Object.keys(cart);
  if(!keys.length){ci.textContent='Корзина пока пуста. Выберите салаты на полочках выше.';return}
  ci.innerHTML='';
  var total=0;
  for(var i=0;i<keys.length;i++){
    (function(name){
      var item=S.find(function(x){return x.at(0)===name});if(!item)return;
      var w=cart[name],sum=Math.round((item.at(1)*w)/100);total+=sum;
      var row=document.createElement('div');row.className='citem';
      var left=document.createElement('span');left.innerHTML='<b>'+name+'</b> ('+w+' г)';
      var right=document.createElement('span');right.innerHTML='<b>'+sum+' ₽</b> ';
      var del=document.createElement('button');del.className='qbtn';del.style.cssText='margin-left:6px;color:var(--p)';del.textContent='✕';
      del.onclick=function(){setW(name,0)};
      right.appendChild(del);row.append(left,right);ci.appendChild(row);
    })(keys.at(i));
  }
  var payEl=document.querySelector('input[name="pay"]:checked');
  var payType=payEl?payEl.value:'cash';
  var totDiv=document.createElement('div');
  totDiv.style.cssText='display:flex;justify-content:space-between;align-items:center;padding-top:12px;font-size:1.1rem;font-weight:800';
  totDiv.innerHTML='<span>Итого:</span><span>'+total+' ₽</span>';
  ci.appendChild(totDiv);
  if(payType==='card'){
    var pre=document.createElement('div');
    pre.style.cssText='font-size:.85rem;color:var(--pd);margin-top:4px;font-weight:600';
    pre.textContent='Предоплата 50% сейчас: '+Math.ceil(total/2)+' ₽ (остаток у киоска: '+Math.floor(total/2)+' ₽)';
    ci.appendChild(pre);
  }
}
if(document.getElementById('q'))document.getElementById('q').oninput=draw;

function toggleDrop(id){var el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'flex':'none'}
function pickKiosk(el){var b=document.getElementById('kioskBtn');if(b)b.firstElementChild.textContent='📍 '+el.value;document.getElementById('kioskList').style.display='none'}
function pickPay(el){
  var b=document.getElementById('payBtn'),n=document.getElementById('pnote');
  if(el.value==='cash'){if(b)b.firstElementChild.textContent='💵 Наличными — оплата только у киоска';if(n)n.innerHTML='💵 <b>Наличными:</b> оплата только у киоска при получении.'}
  else{if(b)b.firstElementChild.textContent='💳 Картой — 50% сейчас, остаток у киоска';if(n)n.innerHTML='💳 <b>Картой:</b> часть заказа (50%) сейчас, остаток при получении у киоска.'}
  document.getElementById('payList').style.display='none';updCart();
}
function sendOrder(){
  var keys=Object.keys(cart);if(!keys.length)return alert('Сначала выберите хотя бы один салат на полочках выше!');
  var kioskEl=document.querySelector('input[name="kiosk"]:checked');
  var kiosk=kioskEl?kioskEl.value:'Киоск № 9';
  var payEl=document.querySelector('input[name="pay"]:checked');
  var pay=(payEl&&payEl.value==='card')?'Картой (50% предоплата)':'Наличными у киоска';
  var cm=(document.getElementById('cm')?document.getElementById('cm').value:'').trim();
  var cur=getCurUser(),user=cur?cur.l:'Гость',total=0,lines=new Array();
  for(var i=0;i<keys.length;i++){
    var name=keys.at(i),item=S.find(function(x){return x.at(0)===name});if(!item)continue;
    var w=cart[name],sum=Math.round((item.at(1)*w)/100);total+=sum;
    lines.push('• '+name+' — '+w+' г ('+sum+' ₽)');
  }
  var txt='🥗 НОВЫЙ ПРЕДЗАКАЗ (Воронеж)\n👤 Клиент: '+user+'\n📍 Точка: '+kiosk+'\n💳 Оплата: '+pay+'\n\nСостав:\n'+lines.join('\n')+'\n\n💰 Итого: '+total+' ₽'+(cm?'\n💬 Комментарий: '+cm:'');
  if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
  alert('Заказ сформирован и скопирован! Сейчас откроется чат техподдержки.');
  window.open(SUP,'_blank');
}

function getRevs(){try{var r=JSON.parse(localStorage.getItem('vrn_revs'));return Array.isArray(r)?r:new Array()}catch(e){return new Array()}}}
