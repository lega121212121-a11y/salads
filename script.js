      html+=`<div style="background:#fff;border:1.5px solid ${w>0?'var(--a)':'var(--b)'};border-radius:18px;padding:16px;box-shadow:var(--sh);display:flex;flex-direction:column;justify-content:space-between;gap:12px"><div><div style="font-weight:800;font-size:1.05rem">${it.name}</div><div style="color:var(--pd);font-weight:700;font-size:.92rem;margin-top:2px">${it.price} ₽ <span style="color:var(--m);font-weight:400;font-size:.82rem">/ 100 г</span></div></div><div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--bg);padding:6px;border-radius:12px"><button class="qbtn" onclick="chgW('${safe}',-50)">−</button><input type="number" min="0" step="50" value="${w}" onchange="setW('${safe}',this.value)" style="width:72px;text-align:center;border:1px solid var(--b);border-radius:8px;padding:4px;font:700 .9rem inherit"><span style="font-size:.8rem;color:var(--m)">г</span><button class="qbtn" onclick="chgW('${safe}',50)">+</button></div></div>`;
    }
    html+=`</div></div>`;
  }
  sh.innerHTML=html||'Ничего не найдено по вашему запросу.';
  updCart();
}
function chgW(n,d){let next=Math.max(0,(cart[n]||0)+d);if(next===0)delete cart[n];else cart[n]=next;draw()}
function setW(n,v){let num=Math.max(0,parseInt(v,10)||0);if(num===0)delete cart[n];else cart[n]=num;draw()}
function updCart(){
  let ci=document.getElementById('ci');if(!ci)return;
  let keys=Object.keys(cart);
  if(!keys.length){ci.innerHTML='Корзина пока пуста. Выберите салаты на полочках выше.';return}
  let total=0,html='';
  for(let i=0;i<keys.length;i++){
    let name=keys[i],item=S.find(x=>x.at(0)===name);if(!item)continue;
    let w=cart[name],sum=Math.round((item.at(1)*w)/100);total+=sum;
    html+=`<div class="citem"><span><b>${name}</b> (${w} г)</span><span><b>${sum} ₽</b> <button class="qbtn" style="margin-left:6px;color:var(--p)" onclick="setW('${name.replace(/'/g,"\\'")}',0)">✕</button></span></div>`;
  }
  let payType=(document.querySelector('input[name="pay"]:checked')||{}).value||'cash';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;font-size:1.1rem;font-weight:800"><span>Итого:</span><span>${total} ₽</span></div>`;
  if(payType==='card')html+=`<div style="font-size:.85rem;color:var(--pd);margin-top:4px;font-weight:600">Предоплата 50% сейчас: ${Math.ceil(total/2)} ₽ (остаток у киоска: ${Math.floor(total/2)} ₽)</div>`;
  ci.innerHTML=html;
}
if(document.getElementById('q'))document.getElementById('q').oninput=draw;

function toggleDrop(id){let el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'flex':'none'}
function pickKiosk(el){let b=document.getElementById('kioskBtn');if(b)b.firstElementChild.textContent='📍 '+el.value;document.getElementById('kioskList').style.display='none'}
function pickPay(el){
  let b=document.getElementById('payBtn'),n=document.getElementById('pnote');
  if(el.value==='cash'){if(b)b.firstElementChild.textContent='💵 Наличными — оплата только у киоска';if(n)n.innerHTML='💵 <b>Наличными:</b> оплата только у киоска при получении.'}
  else{if(b)b.firstElementChild.textContent='💳 Картой — 50% сейчас, остаток у киоска';if(n)n.innerHTML='💳 <b>Картой:</b> часть заказа (50%) сейчас, остаток при получении у киоска.'}
  document.getElementById('payList').style.display='none';updCart();
}
function sendOrder(){
  let keys=Object.keys(cart);if(!keys.length)return alert('Сначала выберите хотя бы один салат на полочках выше!');
  let kiosk=(document.querySelector('input[name="kiosk"]:checked')||{}).value||'Киоск № 9';
  let pay=(document.querySelector('input[name="pay"]:checked')||{}).value==='card'?'Картой (50% предоплата)':'Наличными у киоска';
  let cm=(document.getElementById('cm')?document.getElementById('cm').value:'').trim();
  let user=(getCurUser()||{}).l||'Гость',total=0,lines=new Array();
  for(let i=0;i<keys.length;i++){
    let name=keys[i],item=S.find(x=>x.at(0)===name);if(!item)continue;
    let w=cart[name],sum=Math.round((item.at(1)*w)/100);total+=sum;
    lines.push(`• ${name} — ${w} г (${sum} ₽)`);
  }
  let txt=`🥗 НОВЫЙ ПРЕДЗАКАЗ (Воронеж)\n👤 Клиент: ${user}\n📍 Точка: ${kiosk}\n💳 Оплата: ${pay}\n\nСостав:\n${lines.join('\n')}\n\n💰 Итого: ${total} ₽${cm?'\n💬 Комментарий: '+cm:''}`;
  if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(()=>{});
  alert('Заказ сформирован и скопирован! Сейчас откроется чат техподдержки.');
  window.open(SUP,'_blank');
}

function getRevs(){try{let r=JSON.parse(localStorage.getItem('vrn_revs'));return Array.isArray(r)?r:new Array()}catch(e){return new Array()}}
function saveRevs(r){localStorage.setItem('vrn_revs',JSON.stringify(r))}
function lR(){
  let rl=document.getElementById('rl');if(!rl)return;
  let revs=getRevs(),cur=getCurUser();
  let isAdmin=cur&&(isO(cur.l)||['Админ','Модер'].indexOf(getMod().ranks[cur.l.toLowerCase()])!==-1);
  if(!revs.length){rl.innerHTML='Пока нет отзывов. Будьте первым!';return}
  rl.innerHTML=revs.map((r,i)=>`<div class="ccard"><div class="chead"><span>${r.n}${getRankBadge(r.n)} • ${'⭐'.repeat(Math.min(5,Math.max(1,r.r)))}</span><span>${r.t}${isAdmin?` <button class="qbtn" style="margin-left:8px;color:var(--p)" onclick="delRev(${i})">🗑️</button>`:''}</span></div><div>${r.txt}</div></div>`).join('');
}
function delRev(idx){let r=getRevs();r.splice(idx,1);saveRevs(r);lR()}
if(document.getElementById('rf')){
  document.getElementById('rf').onsubmit=e=>{
    e.preventDefault();let cur=getCurUser(),name=cur?cur.l:document.getElementById('rn').value.trim();
    if(isBanned(name))return alert('Вы заблокированы и не можете оставлять отзывы.');
    if(isMuted(name))return alert('Вам запрещено оставлять комментарии (мут).');
    let rate=parseInt(document.getElementById('rr').value,10)||5,txt=document.getElementById('rt').value.trim();
    if(!name||!txt)return;
    let r=getRevs();r.unshift({n:name,r:rate,txt,t:new Date().toLocaleString('ru-RU')});saveRevs(r);
    document.getElementById('rt').value='';lR();
  };
}

function renderOwnerConsole(){
  let old=document.getElementById('ownerConsole');if(old)old.remove();
  let cur=getCurUser();if(!cur||!isO(cur.l))return;
  let users=JSON.parse(localStorage.getItem('vu'))||{},mod=getMod(),snowOn=localStorage.getItem('vrn_snow')!=='off';
  let userRows=Object.keys(users).map(u=>{
    if(isO(u))return '';
    let b=isBanned(u),m=isMuted(u),rk=mod.ranks[u.toLowerCase()]||'';
    let opts=`<option value="" ${!rk?'selected':''}>Без роли</option>`+Object.keys(ROLE_COLORS).map(r=>`<option value="${r}" ${rk===r?'selected':''}>${r}</option>`).join('');
    return `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--b)"><span><b>${u}</b>${getRankBadge(u)}${b?' [БАН]':''}${m?' [МУТ]':''}</span><div style="display:flex;gap:6px;flex-wrap:wrap"><select onchange="setRank('${u}',this.value)" style="padding:4px 8px;border-radius:8px;border:1px solid var(--b)">${opts}</select><button class="qbtn" onclick="setMute('${u}',${!m})">${m?'Размутить':'Мут'}</button><button class="qbtn" style="color:var(--p)" onclick="setBan('${u}',${!b})">${b?'Разбанить':'Бан'}</button></div></div>`;
  }).join('');
  let box=document.createElement('section');box.id='ownerConsole';box.className='wrap';
  box.innerHTML=`<div class="box" style="border:2px solid var(--p);max-width:none"><h2 class="st" style="color:var(--pd)">👑 Панель владельца (${cur.l})</h2><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:18px"><button class="btn bp" onclick="localStorage.setItem('vrn_snow','${snowOn?'off':'on'}');applySettings();renderOwnerConsole()">❄️ Снег: ${snowOn?'ВКЛ':'ВЫКЛ'}</button><button class="btn ba" onclick="let t=prompt('Текст объявления сверху сайта (пусто — убрать):',localStorage.getItem('vrn_banner')||'');if(t!==null){localStorage.setItem('vrn_banner',t.trim());applySettings()}">📢 Баннер</button></div><h3 style="margin-bottom:8px">👥 Пользователи и модерация</h3><div>${userRows||'<p style="color:var(--m)">Пока нет зарегистрированных пользователей.</p>'}</div></div>`;
  let main=document.querySelector('main');if(main)main.insertBefore(box,main.firstChild);
}

renU();draw();lR();
