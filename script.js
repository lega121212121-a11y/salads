const SUP = "https://max.ru";
const BOT_USERNAME = "Koreinmellbot";
const ADMIN_TG_ID = "7846686483";
const TG_TOKEN = "9028044056:AAG5ef_BLj_b85ZP0ELZXIwO-VMh6Y7zCKM";

setTimeout(function() {
  var i = document.getElementById('intro');
  if (i) i.classList.add('hide');
}, 3500);

var DEFAULT_S = [
  ["Морковь", 70, "🥗 Классика и овощи"], ["Спаржа", 95, "🥗 Классика и овощи"], ["Фунчоза", 50, "🥗 Классика и овощи"],
  ["Баклажаны вял.", 65, "🥗 Классика и овощи"], ["Баклажаны хе", 80, "🥗 Классика и овощи"], ["Баклажаны грибы", 100, "🥗 Классика и овощи"],
  ["Кабачки", 100, "🥗 Классика и овощи"], ["Помидоры", 100, "🥗 Классика и овощи"], ["Огурцы битые", 100, "🥗 Классика и овощи"],
  ["Цветная кап.", 120, "🥗 Классика и овощи"], ["Брокколи", 120, "🥗 Классика и овощи"], ["Кукуруза", 150, "🥗 Классика и овощи"],
  ["Ким чи", 90, "🥗 Классика и овощи"], ["Витаминный", 70, "🥗 Классика и овощи"], ["Весенний", 80, "🥗 Классика и овощи"],
  ["Провансаль", 80, "🥗 Классика и овощи"], ["Шафран", 70, "🥗 Классика и овощи"], ["Гурьевская", 70, "🥗 Классика и овощи"],
  ["Лечо", 100, "🥗 Классика и овощи"], ["Дайкон", 90, "🥗 Классика и овощи"], ["Перец", 70, "🥗 Классика и овощи"],
  ["Перец халапеньо", 100, "🥗 Классика и овощи"], ["Перец черри", 350, "🥗 Классика и овощи"], ["Мясо соевое", 70, "🥗 Классика и овощи"],
  ["Голубцы", 70, "🥗 Классика и овощи"],
  ["Грузди", 150, "🍄 Грибы"], ["Опята", 150, "🍄 Грибы"], ["Маслята", 150, "🍄 Грибы"], ["Шампиньоны", 150, "🍄 Грибы"], ["Кораллы", 150, "🍄 Грибы"],
  ["Креветки", 350, "🦐 Морепродукты и рыба"], ["Креветка сурими", 200, "🦐 Морепродукты и рыба"], ["Кальмары", 250, "🦐 Морепродукты и рыба"],
  ["Осьминожки", 350, "🦐 Морепродукты и рыба"], ["Гребешки", 150, "🦐 Морепродукты и рыба"], ["Рыба хе", 150, "🦐 Морепродукты и рыба"],
  ["Сельдь", 150, "🦐 Морепродукты и рыба"], ["Морская", 70, "🦐 Морепродукты и рыба"], ["Морская витамин", 70, "🦐 Морепродукты и рыба"],
  ["Чука", 150, "🦐 Морепродукты и рыба"],
  ["Курица Хе", 200, "🥩 Мясные закуски"], ["Язык Хе", 200, "🥩 Мясные закуски"], ["Уши", 150, "🥩 Мясные закуски"], ["Рубец", 150, "🥩 Мясные закуски"],
  ["Огурцы бочка", 35, "🥒 Бочковые соленья"], ["Помидоры бочка", 35, "🥒 Бочковые соленья"], ["Капуста кислая", 35, "🥒 Бочковые соленья"], ["Капуста сладкая", 35, "🥒 Бочковые соленья"]
];

function getTgBaseUrl() {
  return ['https://', 'api.telegram.org', '/bot', TG_TOKEN].join('');
}

function getMenu() {
  try {
    var m = JSON.parse(localStorage.getItem('vrn_menu'));
    return (Array.isArray(m) && m.length) ? m : JSON.parse(JSON.stringify(DEFAULT_S));
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_S));
  }
}
function saveMenu(m) {
  localStorage.setItem('vrn_menu', JSON.stringify(m));
  S = m;
  draw();
}
var S = getMenu();

function getDeviceSessionId() {
  var sid = sessionStorage.getItem('vrn_sid');
  if (!sid) {
    sid = 'SES-' + Math.floor(100000 + Math.random() * 900000);
    sessionStorage.setItem('vrn_sid', sid);
  }
  return sid;
}
function getKickMap() {
  try { return JSON.parse(localStorage.getItem('vrn_kicks')) || {}; } catch (e) { return {}; }
}
function saveKickMap(k) {
  localStorage.setItem('vrn_kicks', JSON.stringify(k));
}

function tgSendDirect(chatId, text) {
  if (!TG_TOKEN || TG_TOKEN.indexOf('ВСТАВЬ') !== -1) return;
  var msg = encodeURIComponent(text);
  fetch(getTgBaseUrl() + '/sendMessage?chat_id=' + chatId + '&text=' + msg).catch(function() {});
}

function sendTgAlert(text, forceLogin) {
  var cur = getCurUser();
  var login = forceLogin || (cur ? cur.l : 'Гость');
  var rids = getRecIds();
  var accId = (login !== 'Гость') ? (rids[login] || rids[login.toLowerCase()] || 'Не присвоен') : 'Без аккаунта';
  var sid = getDeviceSessionId();

  var fullText = text + '\n\n🆔 Аккаунт: ' + login + '\n🔑 ID-доказательство: ' + accId + '\n📱 Сессия: ' + sid +
    (login !== 'Гость' ? '\n⚡ Выкинуть взломщика: /kick ' + login : '');

  tgSendDirect(ADMIN_TG_ID, fullText);
  return fullText;
}

function openModBot(payload) {
  var url = ['https://', 't.me/', BOT_USERNAME].join('') + (payload ? '?start=' + encodeURIComponent(payload) : '');
  window.open(url, '_blank');
}

async function pollBotCommands() {
  if (!TG_TOKEN || TG_TOKEN.indexOf('ВСТАВЬ') !== -1) return;
  try {
    var lastUpd = parseInt(localStorage.getItem('vrn_tg_offset') || '0', 10);
    var res = await fetch(getTgBaseUrl() + '/getUpdates?offset=' + (lastUpd + 1) + '&timeout=1');
    var data = await res.json();
    if (!data.ok || !Array.isArray(data.result)) return;

    var kicks = getKickMap();
    var changed = false;

    for (var j = 0; j < data.result.length; j++) {
      var upd = data.result.item ? data.result.item(j) : data.result[j];
      localStorage.setItem('vrn_tg_offset', String(upd.update_id));
      var msg = upd.message;
      if (!msg || !msg.text) continue;
      var chatId = msg.chat.id;
      var txt = msg.text.trim();

      if (txt.toLowerCase().indexOf('/start') === 0) {
        tgSendDirect(chatId,
          '👋 Привет! Я бот модерации и защиты сайта «Воронеж — Корейские салаты».\n\n' +
          '• При входе на сайт я присылаю сюда 6-значный код подтверждения.\n' +
          '• Для восстановления аккаунта или апелляции напишите сюда свой логин и ID аккаунта (VRN-XXXX-XX) как доказательство владения.\n' +
          '• Команды админа: /kick логин или /kickall'
        );
        if (String(chatId) !== String(ADMIN_TG_ID)) {
          tgSendDirect(ADMIN_TG_ID, '🤖 Пользователь написал боту (' + chatId + '): ' + txt);
        }
        continue;
      }

      if (String(chatId) !== String(ADMIN_TG_ID)) {
        tgSendDirect(ADMIN_TG_ID, '📩 Сообщение в боте от TG ID ' + chatId + ':\n' + txt + '\n\n(Проверьте ID аккаунта VRN-XXXX-XX как доказательство)');
        tgSendDirect(chatId, '✅ Ваше обращение и указанный ID переданы администратору на проверку.');
        continue;
      }

      if (txt.toLowerCase().indexOf('/kickall') === 0) {
        kicks['*'] = Date.now();
        changed = true;
        tgSendDirect(ADMIN_TG_ID, '🛡️ Команда /kickall выполнена: все сессии завершены!');
      } else if (txt.toLowerCase().indexOf('/kick ') === 0) {
        var target = txt.slice(6).trim().toLowerCase();
        if (target) {
          kicks[target] = Date.now();
          changed = true;
          tgSendDirect(ADMIN_TG_ID, '🛡️ Аккаунт "' + target + '" выкинут из сессии по команде /kick!');
        }
      }
    }

    if (changed) saveKickMap(kicks);
    checkCurrentSessionKick();
  } catch (e) {}
}

function checkCurrentSessionKick() {
  var cur = getCurUser();
  if (!cur) return;
  var kicks = getKickMap();
  var loginTime = cur.ts || 0;
  var kickTime = Math.max(kicks['*'] || 0, kicks[cur.l.toLowerCase()] || 0);

  if (kickTime > loginTime) {
    localStorage.removeItem('vcu');
    sessionStorage.removeItem('vrn_sid');
    renU();
    lR();
    alert('🚨 Ваша сессия была принудительно завершена через Telegram-бота безопасности! Выполните вход заново с кодом подтверждения.');
  }
}

setInterval(pollBotCommands, 5000);

function genRecId() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var p1 = Math.floor(1000 + Math.random() * 9000);
  var p2 = chars.charAt(Math.floor(Math.random() * chars.length)) + chars.charAt(Math.floor(Math.random() * chars.length));
  return 'VRN-' + p1 + '-' + p2;
}
function getRecIds() {
  try { return JSON.parse(localStorage.getItem('vrn_recids')) || {}; } catch (e) { return {}; }
}
function saveRecIds(r) {
  localStorage.setItem('vrn_recids', JSON.stringify(r));
}
function getSecLogs() {
  try { var l = JSON.parse(localStorage.getItem('vrn_seclogs')); return Array.isArray(l) ? l : new Array(); } catch (e) { return new Array(); }
}
function logSecurity(event, login, details) {
  var logs = getSecLogs();
  var time = new Date().toLocaleString('ru-RU');
  logs.unshift({ time: time, event: event, login: login, details: details });
  if (logs.length > 50) logs.pop();
  localStorage.setItem('vrn_seclogs', JSON.stringify(logs));
  sendTgAlert('🚨 ОХРАНА САЙТА (' + time + ')\nСобытие: ' + event + '\nДетали: ' + details, login);
}

var ROLE_COLORS = { 'Техподдержка': '#0096c7', 'Админ': '#e63946', 'Модер': '#ff7b00', 'Постоянный клиент': '#2b9348', 'VIP': '#9b5de5' };
function getMod() {
  try {
    var m = JSON.parse(localStorage.getItem('vrn_mod'));
    return (m && typeof m === 'object') ? { bans: m.bans || {}, mutes: m.mutes || {}, ranks: m.ranks || {} } : { bans: {}, mutes: {}, ranks: {} };
  } catch (e) {
    return { bans: {}, mutes: {}, ranks: {} };
  }
}
function saveMod(m) {
  localStorage.setItem('vrn_mod', JSON.stringify(m));
}
function isBanned(n) {
  if (!n || isO(n)) return false;
  return !!getMod().bans[n.toLowerCase()];
}
function isMuted(n) {
  if (!n || isO(n)) return false;
  return !!getMod().mutes[n.toLowerCase()];
}
function getRankBadge(n) {
  if (!n) return '';
  if (isO(n)) return ' <span class="otag">Владелец</span>';
  var r = getMod().ranks[n.toLowerCase()];
  if (!r) return '';
  var title = typeof r === 'string' ? r : r.t;
  var bg = ROLE_COLORS[title] || '#ff7b00';
  return ' <span style="background:' + bg + ';color:#fff;font-weight:800;font-size:.7rem;padding:2px 8px;border-radius:50px;margin-left:4px;text-transform:uppercase">' + title + '</span>';
}
function setRank(n, t) {
  if (!n) return;
  var m = getMod(), k = n.toLowerCase();
  if (t) m.ranks[k] = t; else delete m.ranks[k];
  saveMod(m); renU(); lR();
}
function setBan(n, s) {
  if (!n) return;
  if (isO(n)) return alert('Нельзя забанить владельца!');
  var m = getMod(), k = n.toLowerCase();
  if (s) m.bans[k] = true; else delete m.bans[k];
  saveMod(m);
  var cur = getCurUser();
  if (s && cur && cur.l.toLowerCase() === k) { localStorage.removeItem('vcu'); renU(); }
  renderOwnerConsole(); lR();
}
function setMute(n, s) {
  if (!n) return;
  if (isO(n)) return alert('Нельзя замутить владельца!');
  var m = getMod(), k = n.toLowerCase();
