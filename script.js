  if (s) m.mutes[k] = true; else delete m.mutes[k];
  saveMod(m); renderOwnerConsole(); lR();
}

function applySettings() {
  var snowOn = localStorage.getItem('vrn_snow') !== 'off';
  var oldSnow = document.querySelector('.snow-layer');
  if (oldSnow) oldSnow.remove();
  var oldGar = document.querySelector('.xmas-garland');
  if (oldGar) oldGar.remove();
  if (snowOn) {
    var h = document.querySelector('header');
    if (h) {
      var g = document.createElement('div');
      g.className = 'xmas-garland';
      g.innerHTML = '<span class="xmas-bulb"></span><span class="xmas-bulb"></span><span>🎄 С наступающим Новым годом! 🎄</span><span class="xmas-bulb"></span><span class="xmas-bulb"></span>';
      h.insertBefore(g, h.firstChild);
    }
    var l = document.createElement('div');
    l.className = 'snow-layer';
    document.body.appendChild(l);
    var flakes = ['❄', '❅', '❆'];
    for (var i = 0; i < 30; i++) {
      var s = document.createElement('div');
      s.className = 'snowflake';
      s.textContent = flakes[i % 3];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.fontSize = (11 + Math.random() * 12) + 'px';
      s.style.opacity = '0.75';
      s.style.animationDuration = (6 + Math.random() * 7) + 's';
      s.style.animationDelay = (-Math.random() * 8) + 's';
      l.appendChild(s);
    }
  }
  var bannerTxt = localStorage.getItem('vrn_banner') || '';
  var oldB = document.getElementById('ownerBanner');
  if (oldB) oldB.remove();
  if (bannerTxt) {
    var b = document.createElement('div');
    b.id = 'ownerBanner';
    b.style.cssText = 'background:#ffd60a;color:#1d1e22;text-align:center;padding:10px 16px;font-weight:800;font-size:14px;position:relative;z-index:9100;box-shadow:0 4px 12px rgba(0,0,0,.1)';
    b.textContent = '📢 ' + bannerTxt;
    document.body.insertBefore(b, document.body.firstChild);
  }
}
applySettings();

var authMode = 'reg', failCount = {};
function initO() {
  var u = JSON.parse(localStorage.getItem('vu')) || {};
  if (!u['melodies']) u['melodies'] = '121212121_1337';
  localStorage.setItem('vu', JSON.stringify(u));
  var r = getRecIds();
  if (!r['melodies']) { r['melodies'] = 'VRN-1337-OW'; saveRecIds(r); }
}
initO();
function openAuth(m) { switchTab(m); document.getElementById('authModal').classList.add('open'); }
function closeAuth() { document.getElementById('authModal').classList.remove('open'); }
function switchTab(m) {
  authMode = m;
  if (document.getElementById('tabReg')) document.getElementById('tabReg').className = m === 'reg' ? 'tab act' : 'tab';
  if (document.getElementById('tabLog')) document.getElementById('tabLog').className = m === 'log' ? 'tab act' : 'tab';
  if (document.getElementById('tabRec')) document.getElementById('tabRec').className = m === 'rec' ? 'tab act' : 'tab';
  var recBox = document.getElementById('recIdBox');
  var recInp = document.getElementById('authRecId');
  var passLbl = document.getElementById('authPassLbl');
  var btn = document.getElementById('authSubmitBtn');
  if (m === 'rec') {
    if (recBox) recBox.style.display = 'flex';
    if (recInp) recInp.required = true;
    if (passLbl) passLbl.textContent = 'Новый пароль';
    if (btn) btn.textContent = 'Восстановить и сменить пароль';
  } else {
    if (recBox) recBox.style.display = 'none';
    if (recInp) recInp.required = false;
    if (passLbl) passLbl.textContent = 'Пароль';
    if (btn) btn.textContent = m === 'reg' ? 'Создать аккаунт' : 'Войти';
  }
}
function isO(n) { return n && n.toLowerCase() === 'melodies'; }
function getCurUser() { try { return JSON.parse(localStorage.getItem('vcu')); } catch (e) { return null; } }

function kickUserNow(login) {
  var kicks = getKickMap();
  kicks[login.toLowerCase()] = Date.now();
  saveKickMap(kicks);
  sendTgAlert('⚡ Владелец принудительно выкинул аккаунт "' + login + '" из сессии!', login);
  checkCurrentSessionKick();
  alert('Пользователь ' + login + ' выкинут из аккаунта!');
}

function renU() {
  var u = getCurUser(), b = document.getElementById('authBar');
  if (u && isBanned(u.l)) { localStorage.removeItem('vcu'); u = null; alert('Ваш аккаунт заблокирован модерацией.'); }
  if (b) {
    if (u) {
      var rids = getRecIds();
      var myId = rids[u.l] || rids[u.l.toLowerCase()] || '';
      b.innerHTML = '<span class="badge" title="Ваш ID доказательства: ' + myId + '">👤 ' + u.l + getRankBadge(u.l) + '</span> ' +
        '<button class="ab" onclick="alert(\'🔑 Ваш ID аккаунта (доказательство владения): ' + myId + '\\nОбязательно сохраните его!\')">🔑 ID</button> ' +
        '<button class="ab" onclick="openModBot(\'link_' + u.l + '_' + myId + '\')">🤖 Бот</button> ' +
        '<button class="ab" onclick="localStorage.removeItem(\'vcu\');renU();lR()">Выйти</button>';
      if (document.getElementById('rn')) document.getElementById('rn').value = u.l;
    } else {
      b.innerHTML = '<button class="ab" onclick="openAuth(\'reg\')">👤 Регистрация / Вход</button>';
    }
  }
  renderOwnerConsole();
}

function verify2FAAndLogin(loginKey) {
  if (!TG_TOKEN || TG_TOKEN.indexOf('ВСТАВЬ') !== -1) {
    localStorage.setItem('vcu', JSON.stringify({ l: loginKey, ts: Date.now() }));
    closeAuth(); renU(); lR();
    return;
  }
  var code = String(Math.floor(100000 + Math.random() * 900000));
  sendTgAlert('🔐 КОД ПОДТВЕРЖДЕНИЯ ВХОДА: ' + code + '\n\nЕсли это входите НЕ ВЫ — отправьте боту команду:\n/kick ' + loginKey, loginKey);

  setTimeout(function() {
    var entered = prompt('🔐 В Telegram-бота @Koreinmellbot отправлен 6-значный код подтверждения входа.\nВведите код из сообщения бота:');
    if (entered && entered.trim() === code) {
      localStorage.setItem('vcu', JSON.stringify({ l: loginKey, ts: Date.now() }));
      logSecurity('Успешный вход по 2FA-коду', loginKey, 'Вход подтверждён кодом из Telegram');
      closeAuth(); renU(); lR();
    } else {
      logSecurity('Неверный 2FA-код при входе', loginKey, 'Попытка входа отклонена (введено: ' + (entered || 'отмена') + ')');
      alert('❌ Неверный код подтверждения! Вход заблокирован.');
    }
  }, 200);
}

var authForm = document.getElementById('authForm');
if (authForm) {
  authForm.onsubmit = function(e) {
    e.preventDefault(); initO();
    var l = document.getElementById('authLogin').value.trim();
    var p = document.getElementById('authPass').value.trim();
    var u = JSON.parse(localStorage.getItem('vu')) || {};
    var rids = getRecIds();
    var key = Object.keys(u).find(function(k) { return k.toLowerCase() === l.toLowerCase(); }) || l;

    if (isBanned(l)) {
      logSecurity('Попытка входа забаненного', l, 'Заблокированный пользователь пытался войти');
      if (confirm('Ваш аккаунт заблокирован модерацией.\nОткрыть бота @Koreinmellbot для разбора (потребуется ваш ID аккаунта)?')) {
        openModBot('ban_' + l);
      }
      return;
    }

    if (authMode === 'rec') {
      var enteredId = (document.getElementById('authRecId').value || '').trim().toUpperCase();
      var realId = (rids[key] || rids[l.toLowerCase()] || '').toUpperCase();
      if (!u[key] || !realId || enteredId !== realId) {
        logSecurity('Запрос восстановления через бота', l, 'Введён ID: ' + (enteredId || 'не указан'));
        if (confirm('Автоматически восстановить не удалось (неверный или забытый ID).\nОткрыть бота @Koreinmellbot для проверки и восстановления? Подготовьте ваш ID аккаунта (VRN-XXXX-XX) как доказательство.')) {
          openModBot('rec_' + l + '_' + (enteredId || 'noid'));
        }
        return;
      }
      u[key] = p;
      localStorage.setItem('vu', JSON.stringify(u));
      logSecurity('Смена пароля по ID', key, 'Пароль изменён, запрошен код входа');
      verify2FAAndLogin(key);
      return;
    }

    if (authMode === 'reg') {
      if (u[key]) return alert('Этот логин уже занят! Переключитесь на вкладку «Вход».');
      var newId = genRecId();
      u[l] = p;
      rids[l] = newId;
      localStorage.setItem('vu', JSON.stringify(u));
      saveRecIds(rids);
      localStorage.setItem('vcu', JSON.stringify({ l: l, ts: Date.now() }));
      logSecurity('Новая регистрация', l, 'Выдан ID-доказательство: ' + newId);
      closeAuth(); renU(); lR();
      if (confirm('Аккаунт создан!\n🔑 Ваш ID аккаунта: ' + newId + '\n(Это главное доказательство владения при восстановлении).\n\nНажмите ОК, чтобы привязать аккаунт к боту @Koreinmellbot.')) {
        openModBot('reg_' + l + '_' + newId);
      }
      return;
    }

    if (authMode === 'log') {
      if (!u[key] || u[key] !== p) {
        failCount[l] = (failCount[l] || 0) + 1;
        if (failCount[l] >= 3 || isO(l)) {
          logSecurity('Неудачный вход (подозрение на взлом)', l, 'Попытка #' + failCount[l]);
        }
        return alert('Неверный логин или пароль! Если забыли пароль — перейдите на вкладку «Восстановить».');
      }
      failCount[l] = 0;
      verify2FAAndLogin(key);
    }
  };
}

/* МЕНЮ, ПОЛОЧКИ И КОРЗИНА */
var cart = {}, activeCat = 'Все';
function draw() {
  var q = (document.getElementById('q') ? document.getElementById('q').value : '').trim().toLowerCase();
  var cats = ['Все'];
  for (var i = 0; i < S.length; i++) {
    var row = S[i];
    if (cats.indexOf(row[2]) === -1) cats.push(row[2]);
  }
  var cb = document.getElementById('catBar');
  if (cb) {
    cb.innerHTML = cats.map(function(c) {
      return '<button class="cbtn ' + (activeCat === c ? 'act' : '') + '" onclick="activeCat=\'' + c + '\';draw()">' + c + '</button>';
    }).join('');
  }
  var sh = document.getElementById('shelves');
  if (!sh) return;
  var groups = {};
  for (var idx = 0; idx < S.length; idx++) {
    var r = S[idx];
    var name = r[0], price = r[1], cat = r[2];
    if (activeCat !== 'Все' && cat !== activeCat) continue;
    if (q && name.toLowerCase().indexOf(q) === -1 && cat.toLowerCase().indexOf(q) === -1) continue;
    if (!groups[cat]) groups[cat] = new Array();
    groups[cat].push({ name: name, price: price, idx: idx });
  }

  var html = '';
