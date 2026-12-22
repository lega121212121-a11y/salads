function getRevs(){try{var r=JSON.parse(localStorage.getItem('vrn_revs'));return Array.isArray(r)?r:new Array()}catch(e){return new Array()}}
function saveRevs(r){localStorage.setItem('vrn_revs',JSON.stringify(r))}
function lR(){
  var rl=document.getElementById('rl');if(!rl)return;
  var revs=getRevs(),cur=getCurUser();
  var isAdmin=cur&&(isO(cur.l)||['Админ','Модер'].indexOf(getMod().ranks[cur.l.toLowerCase()])!==-1);
  if(!revs.length){rl.innerHTML='<p style="text-align:center;color:var(--m);margin-top:16px">Пока нет отзывов. Будьте первым!</p>';return}
  rl.innerHTML='';
  revs.forEach(function(r,i){
    var card=document.createElement('div');card.className='ccard';
    var head=document.createElement('div');head.className='chead';
    var stars='';for(var s=0;s<Math.min(5,Math.max(1,r.r));s++)stars+='⭐';
    var left=document.createElement('span');left.innerHTML=r.n+getRankBadge(r.n)+' • '+stars;
    var right=document.createElement('span');right.textContent=r.t+' ';
    if(isAdmin){
      var del=document.createElement('button');del.className='qbtn';del.style.color='var(--p)';del.textContent='🗑️';
      del.onclick=function(){delRev(i)};right.appendChild(del);
    }
    var body=document.createElement('div');body.textContent=r.txt;
    head.append(left,right);card.append(head,body);rl.appendChild(card);
  });
}
function delRev(idx){var r=getRevs();r.splice(idx,1);saveRevs(r);lR()}
var rf=document.getElementById('rf');
if(rf){
  rf.onsubmit=function(e){
    e.preventDefault();var cur=getCurUser(),name=cur?cur.l:document.getElementById('rn').value.trim();
    if(isBanned(name))return alert('Вы заблокированы и не можете оставлять отзывы.');
    if(isMuted(name))return alert('Вам запрещено оставлять комментарии (мут).');
    var rate=parseInt(document.getElementById('rr').value,10)||5,txt=document.getElementById('rt').value.trim();
    if(!name||!txt)return;
    var r=getRevs();r.unshift({n:name,r:rate,txt:txt,t:new Date().toLocaleString('ru-RU')});saveRevs(r);
    document.getElementById('rt').value='';lR();
  };
}

function renderOwnerConsole(){
  var old=document.getElementById('ownerConsole');if(old)old.remove();
  var cur=getCurUser();if(!cur||!isO(cur.l))return;
  var users=JSON.parse(localStorage.getItem('vu'))||{},mod=getMod(),snowOn=localStorage.getItem('vrn_snow')!=='off';
  var box=document.createElement('section');box.id='ownerConsole';box.className='wrap';
  var inner=document.createElement('div');inner.className='box';inner.style.cssText='border:2px solid var(--p);max-width:none';
  inner.innerHTML='<h2 class="st" style="color:var(--pd)">👑 Панель владельца ('+cur.l+')</h2>';
  var btns=document.createElement('div');btns.style.cssText='display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:18px';
  var bSnow=document.createElement('button');bSnow.className='btn bp';bSnow.textContent='❄️ Снег: '+(snowOn?'ВКЛ':'ВЫКЛ');
  bSnow.onclick=function(){localStorage.setItem('vrn_snow',snowOn?'off':'on');applySettings();renderOwnerConsole()};
  var bBan=document.createElement('button');bBan.className='btn ba';bBan.textContent='📢 Баннер';
  bBan.onclick=function(){var t=prompt('Текст объявления сверху сайта (пусто — убрать):',localStorage.getItem('vrn_banner')||'');if(t!==null){localStorage.setItem('vrn_banner',t.trim());applySettings()}};
  btns.append(bSnow,bBan);inner.appendChild(btns);
  var h3=document.createElement('h3');h3.style.marginBottom='8px';h3.textContent='👥 Пользователи и модерация';inner.appendChild(h3);
  var listDiv=document.createElement('div');
  var count=0;
  Object.keys(users).forEach(function(u){
    if(isO(u))return;count++;
    var b=isBanned(u),m=isMuted(u),rk=mod.ranks[u.toLowerCase()]||'';
    var row=document.createElement('div');row.style.cssText='display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--b)';
    var left=document.createElement('span');left.innerHTML='<b>'+u+'</b>'+getRankBadge(u)+(b?' [БАН]':'')+(m?' [МУТ]':'');
    var right=document.createElement('div');right.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
    var sel=document.createElement('select');sel.style.cssText='padding:4px 8px;border-radius:8px;border:1px solid var(--b)';
    var opt0=document.createElement('option');opt0.value='';opt0.textContent='Без роли';sel.appendChild(opt0);
    Object.keys(ROLE_COLORS).forEach(function(r){var o=document.createElement('option');o.value=r;o.textContent=r;if(rk===r)o.selected=true;sel.appendChild(o)});
    sel.onchange=function(){setRank(u,this.value)};
    var bm=document.createElement('button');bm.className='qbtn';bm.textContent=m?'Размутить':'Мут';bm.onclick=function(){setMute(u,!m)};
    var bb=document.createElement('button');bb.className='qbtn';bb.style.color='var(--p)';bb.textContent=b?'Разбанить':'Бан';bb.onclick=function(){setBan(u,!b)};
    right.append(sel,bm,bb);row.append(left,right);listDiv.appendChild(row);
  });
  if(!count)listDiv.innerHTML='<p style="color:var(--m)">Пока нет зарегистрированных пользователей.</p>';
  inner.appendChild(listDiv);box.appendChild(inner);
  var main=document.querySelector('main');if(main)main.insertBefore(box,main.firstChild);
}

renU();draw();lR();
