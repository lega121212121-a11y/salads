setTimeout(()=>{let i=document.getElementById('intro');if(i)i.classList.add('hide')},4000);
const SUP="https://max.ru";

(function initNewYear(){
  let h=document.querySelector('header');
  if(h){
    let g=document.createElement('div');
    g.className='xmas-garland';
    g.innerHTML='<span class="xmas-bulb"></span><span class="xmas-bulb"></span><span class="xmas-bulb"></span><span>🎄 С наступающим Новым годом! 🎄</span><span class="xmas-bulb"></span><span class="xmas-bulb"></span><span class="xmas-bulb"></span>';
    h.insertBefore(g,h.firstChild);
  }
  let layer=document.createElement('div');
  layer.className='snow-layer';
  document.body.appendChild(layer);
  let flakes=['❄','❅','❆','•'];
  for(let i=0;i<36;i++){
    let s=document.createElement('div');
    s.className='snowflake';
    s.textContent=flakes[i%flakes.length];
    s.style.left=Math.random()*100+'vw';
    s.style.fontSize=(10+Math.random()*14)+'px';
    s.style.opacity=(0.45+Math.random()*0.55).toFixed(2);
    s.style.animationDuration=(6+Math.random()*8)+'s';
    s.style.animationDelay=(-Math.random()*10)+'s';
    layer.appendChild(s);
  }
})();

let authMode='reg';
function initO(){let u=JSON.parse(localStorage.getItem('vu'))||{};u['melodies']='121212121_1337';localStorage.setItem('vu',JSON.stringify(u))}
initO();
function openAuth(m){switchTab(m);document.getElementById('authModal').classList.add('open')}
function closeAuth(){document.getElementById('authModal').classList.remove('open')}
function switchTab(m){authMode=m;document.getElementById('tabReg').className=m==='reg'?'tab act':'tab';document.getElementById('tabLog').className=m==='log'?'tab act':'tab';document.getElementById('authSubmitBtn').textContent=m==='reg'?'Создать аккаунт':'Войти'}
function isO(n){return n&&n.toLowerCase()==='melodies'}
function renU(){let u=JSON.parse(localStorage.getItem('vcu')),b=document.getElementById('authBar');if(!b)return;if(u){b.innerHTML=`<span class="badge">👤 ${u.l}${isO(u.l)?' <span class="otag">Владелец</span>':''}</span> <button class="ab" onclick="localStorage.removeItem('vcu');renU();lR()">Выйти</button>`;if(document.getElementById('rn'))document.getElementById('rn').value=u.l}else b.innerHTML=`<button class="ab" onclick="openAuth('reg')">👤 Регистрация / Вход</button>`}
document.getElementById('authForm').onsubmit=e=>{e.preventDefault();initO();let l=document.getElementById('authLogin').value.trim(),p=document.getElementById('authPass').value.trim(),u=JSON.parse(localStorage.getItem('vu'))||{};if(authMode==='reg'){if(u[l])return alert('Аккаунт занят!');u[l]=p;localStorage.setItem('vu',JSON.stringify(u))}else if(!u[l]||u[l]!==p)return alert('Неверный пароль');localStorage.setItem('vcu',JSON.stringify({l}));e.target.reset();closeAuth();renU();lR()};renU();

function toggleDrop(id){let el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'flex':'none'}
function pickKiosk(el){document.getElementById('kioskBtn').innerHTML=`<span>📍 ${el.value}</span><span class="sel-tag">Выбрать ▾</span>`;document.getElementById('kioskList').style.display='none'}
function pickPay(el){let t=el.value==='cash'?'💵 Наличными — оплата только у киоска':'💳 Картой — 50% сейчас, остаток у киоска';document.getElementById('payBtn').innerHTML=`<span>${t}</span><span class="sel-tag">Выбрать ▾</span>`;document.getElementById('payList').style.display='none';updPay()}

const S=[["Морковь",70,"🥗 Классика и овощи"],["Спаржа",95,"🥗 Классика и овощи"],["Фунчоза",50,"🥗 Классика и овощи"],["Баклажаны вял.",65,"🥗 Классика и овощи"],["Баклажаны хе",80,"🥗 Классика и овощи"],["Баклажаны грибы",100,"🥗 Классика и овощи"],["Кабачки",100,"🥗 Классика и овощи"],["Помидоры",100,"🥗 Классика и овощи"],["Огурцы битые",100,"🥗 Классика и овощи"],["Цветная кап.",120,"🥗 Классика и овощи"],["Брокколи",120,"🥗 Классика и овощи"],["Кукуруза",150,"🥗 Классика и овощи"],["Ким чи",90,"🥗 Классика и овощи"],["Витаминный",70,"🥗 Классика и овощи"],["Весенний",80,"🥗 Классика и овощи"],["Провансаль",80,"🥗 Классика и овощи"],["Шафран",70,"🥗 Классика и овощи"],["Гурьевская",70,"🥗 Классика и овощи"],["Лечо",100,"🥗 Классика и овощи"],["Дайкон",90,"🥗 Классика и овощи"],["Перец",70,"🥗 Классика и овощи"],["Перец халапеньо",100,"🥗 Классика и овощи"],["Перец черри",350,"🥗 Классика и овощи"],["Мясо соевое",70,"🥗 Классика и овощи"],["Голубцы",70,"🥗 Классика и овощи"],["Грузди",150,"🍄 Грибы"],["Опята",150,"🍄 Грибы"],["Маслята",150,"🍄 Грибы"],["Шампиньоны",150,"🍄 Грибы"],["Кораллы",150,"🍄 Грибы"],["Креветки",350,"🦐 Морепродукты и рыба"],["Креветка сурими",200,"🦐 Морепродукты и рыба"],["Кальмары",250,"🦐 Морепродукты и рыба"],["Осьминожки",350,"🦐 Морепродукты и рыба"],["Гребешки",150,"🦐 Морепродукты и рыба"],["Рыба хе",150,"🦐 Морепродукты и рыба"],["Сельдь",150,"🦐 Морепродукты и рыба"],["Морская",70,"🦐 Морепродукты и рыба"],["Морская витамин",70,"🦐 Морепродукты и рыба"],["Чука",150,"🦐 Морепродукты и рыба"],["Курица Хе",200,"🥩 Мясные закуски"],["Язык Хе",200,"🥩 Мясные закуски"],["Уши",150,"🥩 Мясные закуски"],["Рубец",150,"🥩 Мясные закуски"],["Огурцы бочка",35,"🥒 Бочковые соленья"],["Помидоры бочка",35,"🥒 Бочковые соленья"],["Капуста кислая",35,"🥒 Бочковые соленья"],["Капуста сладкая",35,"🥒 Бочковые соленья"]];
let ac="Все",cs=["Все","🥗 Классика и овощи","🍄 Грибы","🦐 Морепродукты и рыба","🥩 Мясные закуски","🥒 Бочковые соленья"],cart=[];
function getG(n){let f=cart.find(x=>x.n===n);return f?f.g:0}
function fmtKg(g){return +(g/1000).toFixed(3)+' кг'}
function chg(n,p,d){let f=cart.find(x=>x.n===n);if(f){f.g=Math.min(50000,f.g+d);if(f.g<=0)cart=cart.filter(x=>x.n!==n)}else if(d>0)cart.push({n,p,g:Math.min(50000,d)});draw();upd()}
function askKg(n,p){
  let cur=getG(n)/1000;
  let val=prompt(`Сколько килограммов «${n}» вам нужно? (максимум 50 кг)\nНапример: 0.25 это 250 г, 1.5 это 1.5 кг`, cur>0?cur:'0.5');
  if(val===null)return;
  let kg=parseFloat(val.replace(',','.'));
  if(kg>50){alert('Максимальный вес одной позиции — 50 кг');kg=50}
  let grams=Math.round(kg*1000);
  cart=cart.filter(x=>x.n!==n);
  if(!isNaN(grams)&&grams>0)cart.push({n,p,g:grams});
  draw();upd();
}
function rC(){document.getElementById('catBar').innerHTML=cs.map(c=>`<button type="button" class="cbtn ${ac===c?'act':''}" onclick="ac='${c}';rC();draw()">${c}</button>`).join('')}
function draw(){
  let v=document.getElementById('q').value.toLowerCase().trim(),fl=S.filter(x=>(ac==="Все"||x[2]===ac)&&x[0].toLowerCase().includes(v)),gr={};
  fl.forEach(x=>{(gr[x[2]]=gr[x[2]]||[]).push(x)});
  let h='';
  for(let k in gr){
    h+=`<div class="shelf"><h3 class="stitle">${k}</h3><div style="display:flex;flex-direction:column;gap:10px">`+gr[k].map(x=>{
      let g=getG(x[0]),sum=Math.round((x[1]/100)*g);
      return `<div style="background:#fff;border:1px solid #f0e6dc;border-radius:16px;padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;box-shadow:0 4px 12px rgba(0,0,0,.03)">`
        +`<div><b style="font-size:1.05rem">${x[0]}</b> <span style="color:#b81421;font-weight:800;margin-left:8px">${x[1]} ₽</span> <span style="color:#6c757d;font-size:13px">/ 100 г</span>`
        +(g>0?`<div style="margin-top:4px;font-size:13px;color:#e56b00;font-weight:700">В заказе: ${fmtKg(g)} (~${sum} ₽)</div>`:'')
        +`</div>`
        +`<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">`
        +`<button type="button" onclick="askKg('${x[0]}',${x[1]})" style="background:#fff0e5;color:#e56b00;border:1px solid #ffd5b5;padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer">✏️ Добавить свое число</button>`
        +`<div style="display:inline-flex;align-items:center;gap:8px;background:#fffaf5;border:1.5px solid #f0e6dc;padding:4px 8px;border-radius:12px">`
        +`<button type="button" onclick="chg('${x[0]}',${x[1]},-50)" style="width:30px;height:30px;border:none;background:#fff;border-radius:8px;font-weight:900;font-size:16px;cursor:pointer;color:#b81421;box-shadow:0 2px 5px rgba(0,0,0,.06)">−</button>`
        +`<span style="min-width:68px;text-align:center;font-weight:800;font-size:14px">${fmtKg(g)}</span>`
        +`<button type="button" onclick="chg('${x[0]}',${x[1]},50)" style="width:30px;height:30px;border:none;background:#ff7b00;border-radius:8px;font-weight:900;font-size:16px;cursor:pointer;color:#fff">+</button>`
        +`</div></div></div>`;
    }).join('')+`</div></div>`;
  }
  document.getElementById('shelves').innerHTML=h||'<p style="text-align:center">Ничего не найдено</p>';
}
rC();draw();document.getElementById('q').oninput=draw;

function tot(){return cart.reduce((s,x)=>s+Math.round((x.p/100)*x.g),0)}
function upd(){
  let el=document.getElementById('ci'),s=tot();
  if(!cart.length){el.innerHTML='Корзина пока пуста. Выберите салаты на полочках выше.';updPay();return}
  el.innerHTML=cart.map(x=>`<div class="citem"><div><b>${x.n}</b> — ${Math.round((x.p/100)*x.g)} ₽ (<b>${fmtKg(x.g)}</b>)</div><div style="display:inline-flex;align-items:center;gap:6px"><button type="button" class="qbtn" onclick="chg('${x.n}',${x.p},-50)">−</button> <span style="font-weight:700">${fmtKg(x.g)}</span> <button type="button" class="qbtn" onclick="chg('${x.n}',${x.p},50)">+</button> <button type="button" class="qbtn" onclick="askKg('${x.n}',${x.p})">✏️</button></div></div>`).join('')+`<div style="margin-top:8px;font-weight:800;color:#b81421">Итого: ~${s} ₽</div>`;
  updPay();
}
function updPay(){
  let r=document.querySelector('input[name="pay"]:checked').value,n=document.getElementById('pnote'),s=tot();
  n.innerHTML=r==='cash'?`💵 <b>Наличными:</b> оплата только у киоска.${s?` К оплате: <b>~${s} ₽</b>.`:''}`:`💳 <b>Картой:</b> 50% сейчас, остаток у киоска.${s?` Сейчас: <b>~${Math.ceil(s/2)} ₽</b>, у киоска: <b>~${s-Math.ceil(s/2)} ₽</b>.`:''}`;
}
updPay();

function sendOrder(){
  let k=document.querySelector('input[name="kiosk"]:checked').value,r=document.querySelector('input[name="pay"]:checked').value;
  let u=JSON.parse(localStorage.getItem('vcu'));
  let list=cart.length?cart.map(x=>`• ${x.n} — ${fmtKg(x.g)} (${x.g} г) (~${Math.round((x.p/100)*x.g)} ₽)`).join('\n'):'• Указано в комментарии';
  let txt=`Здравствуйте! Предзаказ (Воронеж):\n`+(u?`👤 Аккаунт: ${u.l}\n`:'')+`📍 Киоск: ${k}\n💳 Оплата: ${r==='cash'?'Наличными у киоска':'Картой (50% сейчас, остаток у киоска)'}\n🥗 Заказ:\n${list}\n💰 Итого: ~${tot()} ₽\n💬 Комментарий: ${document.getElementById('cm').value||'нет'}`;
  if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(()=>{});
  alert('Заказ скопирован! Сейчас откроется чат — просто нажмите «Вставить».');
  window.open("https://max.ru"+encodeURIComponent(txt),'_blank');
}

function getRevs(){try{let d=JSON.parse(localStorage.getItem('vr'));return Array.isArray(d)?d:[]}catch(e){return []}}
function toggleReply(idx){let f=document.getElementById('repF'+idx);if(f)f.style.display=f.style.display==='none'?'block':'none'}
function addReply(e,idx){
  e.preventDefault();
  let a=getRevs();
  let u=JSON.parse(localStorage.getItem('vcu'));
  let name=document.getElementById('repN'+idx).value.trim()||(u?u.l:'Гость');
  let text=document.getElementById('repT'+idx).value.trim();
  if(!text)return;
  if(!Array.isArray(a[idx].rep))a[idx].rep=[];
  a[idx].rep.push({n:name,d:new Date().toLocaleDateString('ru-RU'),t:text});
  localStorage.setItem('vr',JSON.stringify(a));
  lR();
}
function lR(){
  let a=getRevs();
  let u=JSON.parse(localStorage.getItem('vcu'));
  let defName=u?u.l:'';
  document.getElementById('rl').innerHTML=a.map((x,idx)=>{
    let reps=(x.rep||[]).map(rp=>`<div style="margin-top:8px;margin-left:16px;padding:10px 12px;background:#fffaf5;border-left:3px solid #ff7b00;border-radius:10px;font-size:.9rem"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px"><span>↳ ${rp.n}${isO(rp.n)?' <span class="otag">Владелец</span>':''}</span><span style="font-weight:400;font-size:.78rem;color:#6c757d">${rp.d}</span></div><div>${rp.t}</div></div>`).join('');
    return `<div class="ccard"><div class="chead"><span>${x.n}${isO(x.n)?' <span class="otag">Владелец</span>':''}</span><span>${x.d}</span></div><div style="color:#ff9f1c;margin-bottom:4px">${'★'.repeat(x.r||5)}</div><p>${x.t}</p>${reps}<div style="margin-top:10px"><button type="button" onclick="toggleReply(${idx})" style="background:none;border:none;color:#e56b00;font-weight:700;font-size:.85rem;cursor:pointer">💬 Ответить</button></div><form id="repF${idx}" onsubmit="addReply(event,${idx})" style="display:none;margin-top:10px;background:#fffaf5;padding:10px;border-radius:12px"><input id="repN${idx}" value="${defName}" required placeholder="Ваше имя" style="width:100%;padding:8px;border:1px solid #f0e6dc;border-radius:8px;margin-bottom:6px"><textarea id="repT${idx}" rows="2" required placeholder="Текст ответа..." style="width:100%;padding:8px;border:1px solid #f0e6dc;border-radius:8px;margin-bottom:6px"></textarea><button type="submit" class="btn ba" style="padding:7px 14px;font-size:.85rem">Отправить ответ</button></form></div>`;
  }).join('');
}
document.getElementById('rf').onsubmit=e=>{
  e.preventDefault();
  let a=getRevs();
  a.unshift({n:document.getElementById('rn').value.trim(),r:parseInt(document.getElementById('rr').value)||5,d:new Date().toLocaleDateString('ru-RU'),t:document.getElementById('rt').value.trim(),rep:[]});
  localStorage.setItem('vr',JSON.stringify(a));e.target.reset();renU();lR();
};
document.querySelectorAll('a.fab').forEach(el=>el.href="https://max.ru");
lR();
