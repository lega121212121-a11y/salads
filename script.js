setTimeout(function(){var i=document.getElementById('intro');if(i)i.classList.add('hide');},4000);
var SUP="https://max.ru";

var authMode='reg';
function initOwner(){
  var us=JSON.parse(localStorage.getItem('vrn_us'))||{};
  us['melodies']='121212121_1337';
  localStorage.setItem('vrn_us',JSON.stringify(us));
}
initOwner();

function openAuth(m){switchTab(m);document.getElementById('authModal').classList.add('open');}
function closeAuth(){document.getElementById('authModal').classList.remove('open');}
function switchTab(m){
  authMode=m;
  document.getElementById('tabReg').className=m==='reg'?'tab act':'tab';
  document.getElementById('tabLog').className=m==='log'?'tab act':'tab';
  document.getElementById('authSubmitBtn').textContent=m==='reg'?'Создать аккаунт':'Войти';
}
function isOwner(n){return n&&n.toLowerCase()==='melodies';}
function renderUser(){
  var u=JSON.parse(localStorage.getItem('vrn_u')),b=document.getElementById('authBar');
  if(!b)return;
  if(u){
    var tag=isOwner(u.l)?' <span class="otag">Владелец</span>':'';
    b.innerHTML='<span class="badge">👤 '+u.l+tag+'</span> <button class="ab" onclick="logoutUser()">Выйти</button>';
    if(document.getElementById('cn'))document.getElementById('cn').value=u.l;
    if(document.getElementById('rn'))document.getElementById('rn').value=u.l;
  }else{
    b.innerHTML='<button class="ab" onclick="openAuth(\'reg\')">👤 Регистрация / Вход</button>';
  }
}
function logoutUser(){localStorage.removeItem('vrn_u');renderUser();}
var af=document.getElementById('authForm');
if(af){
  af.onsubmit=function(e){
    e.preventDefault();initOwner();
    var l=document.getElementById('authLogin').value.trim(),p=document.getElementById('authPass').value.trim();
    var us=JSON.parse(localStorage.getItem('vrn_us'))||{};
    if(authMode==='reg'){
      if(us[l]){alert('Аккаунт уже есть! Нажмите «Вход».');return;}
      us[l]=p;localStorage.setItem('vrn_us',JSON.stringify(us));
    }else if(!us[l]||us[l]!==p){alert('Неверный логин или пароль.');return;}
    localStorage.setItem('vrn_u',JSON.stringify({l:l}));e.target.reset();closeAuth();renderUser();
  };
}
renderUser();

var S=[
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

var activeCat="Все";
var cats=["Все","🥗 Классика и овощи","🍄 Грибы","🦐 Морепродукты и рыба","🥩 Мясные закуски","🥒 Бочковые соленья"];
var cart=[];

function getGrams(name){
  var f=cart.find(function(x){return x.n===name;});
  return f?f.g:0;
}
function chgByName(name,price,delta){
  var f=cart.find(function(x){return x.n===name;});
  if(f){
    f.g+=delta;
    if(f.g<=0)cart=cart.filter(function(x){return x.n!==name;});
  }else if(delta>0){
    cart.push({n:name,p:price,g:delta});
  }
  draw();upd();
}
function setByName(name,price,val){
  var num=parseInt(val,10);
  cart=cart.filter(function(x){return x.n!==name;});
  if(!isNaN(num)&&num>0)cart.push({n:name,p:price,g:num});
  draw();upd();
}

function renderCats(){
  var cb=document.getElementById('catBar');
  if(!cb)return;
  cb.innerHTML=cats.map(function(c){
    return '<button type="button" class="cbtn'+(activeCat===c?' act':'')+'" onclick="setCat(\''+c+'\')">'+c+'</button>';
  }).join('');
}
function setCat(c){activeCat=c;renderCats();draw();}

function draw(){
  var sh=document.getElementById('shelves');
  if(!sh)return;
  var qEl=document.getElementById('q');
  var v=qEl?qEl.value.toLowerCase().trim():'';
  var fl=S.filter(function(x){return(activeCat==="Все"||x[2]===activeCat)&&x[0].toLowerCase().indexOf(v)>-1;});
  var gr={};
  fl.forEach(function(x){if(!gr[x[2]])gr[x[2]]=[];gr[x[2]].push(x);});
  var h='';
  Object.keys(gr).forEach(function(k){
    h+='<div class="shelf"><h3 class="stitle">'+k+'</h3><div style="display:flex;flex-direction:column;gap:8px">';
    h+=gr[k].map(function(x){
      var g=getGrams(x[0]);
      var sum=Math.round((x[1]/100)*g);
      return '<div style="background:#fff;border:1px solid #f0e6dc;border-radius:14px;padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">'
        +'<div><b>'+x[0]+'</b> <span style="color:#b81421;font-weight:800;margin-left:8px">'+x[1]+' ₽</span> <span style="color:#6c757d;font-size:.82rem">/ 100 г</span>'
        +(g>0?'<span style="margin-left:10px;background:#fff0e5;color:#e56b00;padding:2px 8px;border-radius:8px;font-size:.82rem;font-weight:700">В заказе: '+g+' г (~'+sum+' ₽)</span>':'')
        +'</div>'
        +'<div style="display:inline-flex;align-items:center;gap:6px">'
        +'<button type="button" class="qbtn" onclick="chgByName(\''+x[0]+'\','+x[1]+',-50)">-50 г</button>'
        +'<input type="number" class="qinp" value="'+g+'" min="0" step="50" onchange="setByName(\''+x[0]+'\','+x[1]+',this.value)" title="Введите граммы">'
        +'<button type="button" class="qbtn" onclick="chgByName(\''+x[0]+'\','+x[1]+',50)">+50 г</button>'
        +'</div></div>';
    }).join('');
    h+='</div></div>';
  });
  sh.innerHTML=h||'<p style="text-align:center;color:var(--m)">Ничего не найдено</p>';
}
renderCats();draw();
var qi=document.getElementById('q');
if(qi)qi.oninput=draw;

function getTot(){var s=0;for(var i=0;i<cart.length;i++)s+=Math.round((cart[i].p/100)*cart[i].g);return s;}
function fmtW(g){return g>=1000?(g/1000)+' кг ('+g+' г)':g+' г';}

function upd(){
  var el=document.getElementById('ci'),s=getTot();
  if(!el)return;
  if(!cart.length){el.innerHTML='Корзина пуста. Выберите вес кнопками +50 г в списке выше.';updPay();return;}
  el.innerHTML=cart.map(function(x){
    var sum=Math.round((x.p/100)*x.g);
    return '<div class="citem"><div><b>'+x.n+'</b> — '+sum+' ₽ ('+fmtW(x.g)+')</div><div><button type="button" class="qbtn" onclick="chgByName(\''+x.n+'\','+x.p+',-50)">-50 г</button> <input type="number" class="qinp" value="'+x.g+'" min="0" step="50" onchange="setByName(\''+x.n+'\','+x.p+',this.value)"> <button type="button" class="qbtn" onclick="chgByName(\''+x.n+'\','+x.p+',50)">+50 г</button></div></div>';
  }).join('')+'<div style="margin-top:8px;font-weight:800;color:var(--pd)">Итого: ~'+s+' ₽</div>';
  updPay();
}

function updPay(){
  var checked=document.querySelector('input[name="pay"]:checked');
  var n=document.getElementById('pnote');
  if(!checked||!n)return;
  var r=checked.value,s=getTot();
  if(r==='cash'){
    n.innerHTML='💵 <b>Наличными:</b> оплата только у киоска.'+(s?' К оплате: <b>~'+s+' ₽</b>.':'');
  }else{
    var h=Math.ceil(s/2);
    n.innerHTML='💳 <b>Картой:</b> 50% сейчас, остаток у киоска.'+(s?' Сейчас: <b>~'+h+' ₽</b>, у киоска: <b>~'+(s-h)+' ₽</b>.':'');
  }
}
updPay();

function sendOrder(){
  var kEl=document.querySelector('input[name="kiosk"]:checked');
  var pEl=document.querySelector('input[name="pay"]:checked');
  var k=kEl?kEl.value:'Киоск № 9 — ул. 9 Января';
  var r=pEl?pEl.value:'cash';
  var pay=r==='cash'?'Наличными у киоска':'Картой (50% сейчас, остаток у киоска)';
  var list=cart.length?cart.map(function(x){return '• '+x.n+' — '+fmtW(x.g)+' (~'+Math.round((x.p/100)*x.g)+' ₽)';}).join('\n'):'• Указано в комментарии';
  var tot=getTot();
  var txt='Здравствуйте! Предзаказ (Воронеж):\n👤 Имя: '+(document.getElementById('cn').value||'Покупатель')+'\n📍 Киоск: '+k+'\n💳 Оплата: '+pay+'\n🥗 Заказ:\n'+list+'\n'+(tot?'💰 Итого: ~'+tot+' ₽\n':'')+'💬 Комментарий: '+(document.getElementById('cm').value||'нет');
  if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
  alert('Заказ скопирован! Сейчас откроется чат — просто нажмите «Вставить».');
  window.open(SUP+'?text='+encodeURIComponent(txt),'_blank');
}

var defR=[{n:"Елена К.",r:5,d:"18.12.2026",t:"Беру спаржу и морковку на 9 Января! Всё свежее."}];
function loadR(){
  var rl=document.getElementById('rl');
  if(!rl)return;
  var a=JSON.parse(localStorage.getItem('vrn_r'))||defR;
  rl.innerHTML=a.map(function(x){
    var tag=isOwner(x.n)?' <span class="otag">Владелец</span>':'';
    return '<div class="ccard"><div class="chead"><span>'+x.n+tag+'</span><span>'+x.d+'</span></div><div style="color:#ff9f1c">'+'★'.repeat(x.r||5)+'</div><p>'+x.t+'</p></div>';
  }).join('');
}
var rf=document.getElementById('rf');
