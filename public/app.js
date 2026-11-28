(() => {
const T = {
  bg: {
    tagline: 'Всички знаят думата. Освен един.', name: 'Твоето име', create: 'Създай стая', join: 'Влез в стая', code: 'Код на стаята',
    or: 'или', rules: 'Как се играе', room: 'Стая', share: 'Сподели линк', copied: 'Линкът е копиран', players: 'Играчи', host: 'домакин',
    kick: 'Махни', settings: 'Настройки', wlang: 'Език на думите', category: 'Категория', all: 'Всички', turnTime: 'Време за дума (сек)',
    laps: 'Обиколки преди гласуване', discussTime: 'Време за обсъждане (сек)', voteTime: 'Време за гласуване (сек)',
    secret: 'Таен импостър (не знае, че е импостър)', start: 'Започни игра', need: 'Нужни са поне {n} играчи', waitHost: 'Чакаме домакина да започне…',
    leave: 'Напусни', yourWord: 'Твоята дума', youImp: 'Ти си ИМПОСТЪРЪТ', impHint: 'Твоята подсказка', tapShow: 'Натисни, за да видиш картата си',
    tapHide: 'Натисни, за да скриеш', impTip: 'Не знаеш думата. Казвай думи, които да пасват, и разбери каква е.', crewTip: 'Кажи свързана дума, но не прекалено очевидна — импостърът слуша!',
    ready: 'Готов', readyN: 'Готови: {a}/{b}', words: 'Думи', yourTurn: 'Твой ред! Кажи една свързана дума', send: 'Изпрати',
    turnOf: 'Ред е на {n}', lap: 'Обиколка {a}/{b}', flag: 'Не е свързана', flagged: 'Отбелязана', ok: 'свързана', unknown: 'провери', invalid: 'невалидна',
    skipped: 'пропусна', discuss: 'Обсъждане', discussTip: 'Кой е импостърът? Пишете в чата. Отбележете думите, които не са свързани.',
    toVote: 'Готов за гласуване', skipTimer: 'Пропусни таймера', vote: 'Гласуване', voteTip: 'Кой е импостърът?', voted: 'Гласували: {a}/{b}',
    guess: 'Последен шанс', guessMe: 'Хванаха те! Познай думата и пак печелиш.', guessWait: '{n} е импостърът! Сега се опитва да познае думата…',
    guessBtn: 'Познай', crewWin: 'Играчите печелят!', impWin: 'Импостърът печели!', oCaught: '{n} беше хванат и не позна думата.',
    oGuessed: '{n} беше хванат, но позна думата!', oWrong: '{n} оцеля, докато останаха само двама.', oTie: '',
    oLeft: 'Импостърът напусна играта.', oFew: 'Останаха твърде малко играчи.', theWord: 'Думата', theHint: 'Подсказката', hisGuess: 'Опитът му',
    score: 'Класиране', next: 'Нов рунд', toLobby: 'Към лобито', resetScores: 'Нулирай точките', chat: 'Чат', say: 'Напиши…',
    category2: 'Категория', round: 'Рунд', votesFor: 'гласа', mine: '(ти)',
    e_noroom: 'Стаята не съществува', e_full: 'Стаята е пълна', e_started: 'Играта вече е започнала — изчакай края на рунда',
    e_few: 'Нужни са поне 3 играчи', e_empty: 'Напиши нещо', e_toolong: 'Твърде дълго — максимум {n} дума(и) на ход', e_letters: 'Само букви и цифри',
    e_sameword: 'Не може да казваш самата дума', e_repeat: 'Тази дума вече е казана', e_notyourturn: 'Не е твой ред', e_host: 'Само домакинът може това',
    e_phase: 'Не сега', e_out: 'Ти си отпаднал от този рунд',
    wpt: 'Думи на ход', oldRounds: 'Предишни кръгове ({n})', hideOld: 'Скрий предишните кръгове', myTurnBig: 'ТВОЙ РЕД!', voteNow: 'ГЛАСУВАНЕ!', discussNow: 'ОБСЪЖДАНЕ', nowords: 'няма думи',
    youOut: 'Отпадна — гледаш до края на рунда', cycleN: 'Кръг {n}', lvTie: 'Равен вот — никой не отпада. Нов кръг думи!', lvWrong: '{a} не беше импостърът и отпада. Нов кръг думи!', myVoteIs: 'Твоят глас: {n} (можеш да смениш)', e_vote: 'Невалиден глас', e_net: 'Няма връзка със сървъра',
    rulesText: '<b>1.</b> Всички получават една и съща дума. Импостърът получава близка дума (подсказка).<br><b>2.</b> По ред всеки казва по една свързана дума — не прекалено очевидна.<br><b>3.</b> Думите, които са в списъка на играта, се маркират ✓. Останалите може да се отбележат като „не е свързана“ — ако повече от половината се съгласят, авторът губи 1 точка.<br><b>4.</b> Обсъждате и гласувате кой е импостърът. Ако изгоните грешния човек, той отпада и продължавате с нов кръг думи. При равен вот никой не отпада.<br><b>5.</b> Ако го хванете, той има последен шанс да познае думата.<br><b>Точки:</b> хванат импостър → всеки играч +1, и още +1 за верен глас. Импостърът оцелее до последните двама → +3. Хванат, но позна → +2.'
  },
  en: {
    tagline: 'Everyone knows the word. Except one.', name: 'Your name', create: 'Create room', join: 'Join room', code: 'Room code',
    or: 'or', rules: 'How to play', room: 'Room', share: 'Share link', copied: 'Link copied', players: 'Players', host: 'host',
    kick: 'Kick', settings: 'Settings', wlang: 'Word language', category: 'Category', all: 'All', turnTime: 'Time per word (sec)',
    laps: 'Laps before voting', discussTime: 'Discussion time (sec)', voteTime: 'Voting time (sec)',
    secret: 'Secret imposter (doesn\'t know it)', start: 'Start game', need: 'At least {n} players needed', waitHost: 'Waiting for the host…',
    leave: 'Leave', yourWord: 'Your word', youImp: 'You are the IMPOSTER', impHint: 'Your hint', tapShow: 'Tap to see your card',
    tapHide: 'Tap to hide', impTip: 'You don\'t know the word. Say words that fit and figure it out.', crewTip: 'Say a related word, but not too obvious — the imposter is listening!',
    ready: 'Ready', readyN: 'Ready: {a}/{b}', words: 'Words', yourTurn: 'Your turn! Say one related word', send: 'Send',
    turnOf: '{n}\'s turn', lap: 'Lap {a}/{b}', flag: 'Not related', flagged: 'Flagged', ok: 'related', unknown: 'check', invalid: 'invalid',
    skipped: 'skipped', discuss: 'Discussion', discussTip: 'Who is the imposter? Use the chat. Flag words that aren\'t related.',
    toVote: 'Ready to vote', skipTimer: 'Skip timer', vote: 'Vote', voteTip: 'Who is the imposter?', voted: 'Voted: {a}/{b}',
    guess: 'Last chance', guessMe: 'You were caught! Guess the word and you still win.', guessWait: '{n} is the imposter! Now trying to guess the word…',
    guessBtn: 'Guess', crewWin: 'The players win!', impWin: 'The imposter wins!', oCaught: '{n} was caught and missed the word.',
    oGuessed: '{n} was caught but guessed the word!', oWrong: '{n} survived until only two were left.', oTie: '',
    oLeft: 'The imposter left the game.', oFew: 'Too few players left.', theWord: 'The word', theHint: 'The hint', hisGuess: 'Their guess',
    score: 'Scoreboard', next: 'Next round', toLobby: 'Back to lobby', resetScores: 'Reset scores', chat: 'Chat', say: 'Type…',
    category2: 'Category', round: 'Round', votesFor: 'votes', mine: '(you)',
    e_noroom: 'Room not found', e_full: 'Room is full', e_started: 'Game in progress — wait for the round to end',
    e_few: 'At least 3 players needed', e_empty: 'Type something', e_toolong: 'Too long — max {n} word(s) per turn', e_letters: 'Letters and numbers only',
    e_sameword: 'You can\'t say the word itself', e_repeat: 'That word was already said', e_notyourturn: 'Not your turn', e_host: 'Only the host can do that',
    e_phase: 'Not now', e_out: 'You are out this round',
    wpt: 'Words per turn', oldRounds: 'Earlier rounds ({n})', hideOld: 'Hide earlier rounds', myTurnBig: 'YOUR TURN!', voteNow: 'VOTE!', discussNow: 'DISCUSSION', nowords: 'no words',
    youOut: 'You\'re out — watching until the round ends', cycleN: 'Round {n}', lvTie: 'Tied vote — nobody is out. New round of words!', lvWrong: '{a} was not the imposter and is out. New round of words!', myVoteIs: 'Your vote: {n} (you can change it)', e_vote: 'Invalid vote', e_net: 'No connection to the server',
    rulesText: '<b>1.</b> Everyone gets the same word. The imposter gets a close word (hint).<br><b>2.</b> In turn, each player says one related word — not too obvious.<br><b>3.</b> Words on the game\'s list get ✓. Others can be flagged "not related" — if more than half agree, the author loses 1 point.<br><b>4.</b> Discuss and vote for the imposter. If you vote out the wrong person, they are out and you play another round of words. On a tie nobody is out.<br><b>5.</b> If caught, the imposter gets one last chance to guess the word.<br><b>Points:</b> imposter caught → every player +1, plus +1 for a correct vote. Imposter survives to the final two → +3. Caught but guessed → +2.'
  }
};

const $app = document.getElementById('app');
let ui = localStorage.getItem('imp_ui') || ((navigator.language || '').startsWith('bg') ? 'bg' : 'en');
let sess = JSON.parse(localStorage.getItem('imp_sess') || 'null');
let S = null, es = null, offset = 0, cardOpen = false, showRules = false, lastRound = 0, showOld = false;

const getSeen = () => { try { return JSON.parse(localStorage.getItem('imp_seen') || '[]'); } catch (e) { return []; } };
function addSeen(k) { const a = getSeen().filter(x => x !== k); a.push(k); localStorage.setItem('imp_seen', JSON.stringify(a.slice(-200))); }
const t = (k, v = {}) => (T[ui][k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const alive = id => !S.game || !S.game.alive || S.game.alive.includes(id);
const amOut = () => S && S.game && S.phase !== 'results' && !alive(S.me);
const nm = id => { const p = S && S.players.find(x => x.id === id); return p ? p.name : '?'; };

function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 2200); }

async function post(url, data) {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const j = await r.json();
    if (!j.ok && j.error) toast(t('e_' + j.error, { n: S ? S.settings.wordsPerTurn : 1 }));
    return j;
  } catch (e) { toast(t('e_net')); return { ok: false }; }
}
const act = (type, extra = {}) => post('/api/action', { code: sess.code, token: sess.token, type, ...extra });

function connect() {
  if (es) es.close();
  es = new EventSource(`/api/stream?code=${sess.code}&token=${sess.token}`);
  es.onmessage = e => {
    S = JSON.parse(e.data);
    if (S.phase === 'results' && S.game && S.game.word) addSeen(S.game.lang + ':' + S.game.word);
    offset = S.now - Date.now();
    if (S.roundNo !== lastRound) { lastRound = S.roundNo; cardOpen = false; }
    render();
  };
  es.onerror = async () => {
    // проверка дали стаята още съществува
    const j = await fetch('/api/join', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: sess.code, token: sess.token, seen: getSeen() }) }).then(r => r.json()).catch(() => null);
    if (j && !j.ok && j.error === 'noroom') { es.close(); es = null; S = null; sess = null; localStorage.removeItem('imp_sess'); render(); toast(t('e_noroom')); }
  };
}

async function enter(kind) {
  const name = (document.getElementById('name').value || '').trim();
  if (!name) return toast(t('name'));
  localStorage.setItem('imp_name', name);
  const code = kind === 'join' ? (document.getElementById('code').value || '').trim().toUpperCase() : '';
  if (kind === 'join' && code.length !== 4) return toast(t('e_noroom'));
  const j = await post(kind === 'join' ? '/api/join' : '/api/create', { name, code, ui, seen: getSeen() });
  if (!j.ok) return;
  sess = { code: j.code, token: j.token };
  localStorage.setItem('imp_sess', JSON.stringify(sess));
  history.replaceState(null, '', '?room=' + j.code);
  connect();
}

function leave() {
  if (sess) act('leave');
  if (es) es.close();
  es = null; S = null; sess = null; localStorage.removeItem('imp_sess');
  history.replaceState(null, '', '/');
  render();
}

// ---------- rendering ----------
function timeLeft() { return S && S.deadline ? Math.max(0, Math.ceil((S.deadline - (Date.now() + offset)) / 1000)) : null; }
function timerHtml() { const s = timeLeft(); return s === null ? '' : `<span class="timer ${s <= 5 ? 'low' : ''}" id="timer">${s}</span>`; }
setInterval(() => { const el = document.getElementById('timer'); if (el) { const s = timeLeft(); el.textContent = s; el.classList.toggle('low', s <= 5); } }, 250);

function langSwitch() {
  return `<div class="lang"><button data-ui="bg" class="${ui === 'bg' ? 'on' : ''}">BG</button><button data-ui="en" class="${ui === 'en' ? 'on' : ''}">EN</button></div>`;
}

function home() {
  const q = new URLSearchParams(location.search).get('room') || '';
  return `<div class="top"><span></span>${langSwitch()}</div>
  <h1>IMPO<span>S</span>TER</h1><p class="sub">${t('tagline')}</p>
  <div class="card">
    <label>${t('name')}</label><input id="name" maxlength="16" value="${esc(localStorage.getItem('imp_name') || '')}" autocomplete="nickname">
    <button class="btn primary" data-a="create">${t('create')}</button>
    <p class="mute center" style="margin:14px 0 0">${t('or')}</p>
    <label>${t('code')}</label>
    <div class="row"><input id="code" maxlength="4" value="${esc(q)}" style="text-transform:uppercase;letter-spacing:4px;font-weight:700" autocomplete="off"><button class="primary" data-a="join" style="flex:0 0 auto">${t('join')}</button></div>
  </div>
  <button class="btn ghost" data-a="rules">${t('rules')}</button>
  ${showRules ? `<div class="card rules">${t('rulesText')}</div>` : ''}`;
}

function header() {
  return `<div class="top"><span class="code">${t('room')} <b>${S.code}</b></span>${langSwitch()}</div>`;
}

function playersList(withKick) {
  const isHost = S.hostId === S.me;
  return `<ul class="players">${S.players.map(p => `<li><span class="dot ${p.online ? '' : 'off'}"></span><span class="grow">${esc(p.name)} ${p.id === S.me ? `<span class="mute">${t('mine')}</span>` : ''}</span>
    ${p.id === S.hostId ? `<span class="tag host">★ ${t('host')}</span>` : ''}<span class="tag">${p.score}</span>
    ${withKick && isHost && p.id !== S.me ? `<button class="small ghost" data-kick="${p.id}">${t('kick')}</button>` : ''}</li>`).join('')}</ul>`;
}

function settingsHtml() {
  const s = S.settings, h = S.hostId === S.me, dis = h ? '' : 'disabled';
  const num = (k, lo, hi, step) => `<select data-set="${k}" ${dis}>${Array.from({ length: Math.floor((hi - lo) / step) + 1 }, (_, i) => lo + i * step).map(v => `<option ${v === s[k] ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
  return `<div class="card"><h2>${t('settings')}</h2>
    <div class="row"><div><label>${t('wlang')}</label><select data-set="lang" ${dis}><option value="bg" ${s.lang === 'bg' ? 'selected' : ''}>Български</option><option value="en" ${s.lang === 'en' ? 'selected' : ''}>English</option></select></div>
    <div><label>${t('category')}</label><select data-set="category" ${dis}><option value="all">${t('all')}</option>${S.categories.map(c => `<option value="${c.id}" ${s.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div></div>
    <div class="row"><div><label>${t('turnTime')}</label>${num('turnTime', 15, 90, 5)}</div><div><label>${t('laps')}</label>${num('rounds', 1, 3, 1)}</div></div>
    <div class="row"><div><label>${t('wpt')}</label>${num('wordsPerTurn', 1, 3, 1)}</div><div></div></div>
    <div class="row"><div><label>${t('discussTime')}</label>${num('discussTime', 15, 180, 15)}</div><div><label>${t('voteTime')}</label>${num('voteTime', 15, 90, 15)}</div></div>
    <div class="switch"><span class="mute">${t('secret')}</span><input type="checkbox" data-set="secretImposter" ${s.secretImposter ? 'checked' : ''} ${dis}></div>
  </div>`;
}

function lobby() {
  const h = S.hostId === S.me, enough = S.players.length >= S.minPlayers;
  return header() + `<div class="card center"><div class="mute">${t('code')}</div><div class="bigcode">${S.code}</div>
    <button class="small ghost" data-a="share">${t('share')}</button></div>
    <div class="card"><h2>${t('players')} (${S.players.length})</h2>${playersList(true)}</div>
    ${settingsHtml()}
    ${h ? `<button class="btn primary" data-a="start" ${enough ? '' : 'disabled'}>${t('start')}</button>${enough ? '' : `<p class="mute center">${t('need', { n: S.minPlayers })}</p>`}`
        : `<p class="mute center">${t('waitHost')}</p>`}
    <button class="btn ghost" data-a="rules">${t('rules')}</button>${showRules ? `<div class="card rules">${t('rulesText')}</div>` : ''}
    <button class="btn ghost" data-a="leave">${t('leave')}</button>`;
}

function secretCard(big) {
  const c = S.game.card;
  if (!cardOpen) return big ? `<div class="secret" data-a="card"><div class="hidden">👆 ${t('tapShow')}</div></div>`
    : `<div class="mini" data-a="card"><span>🃏 ${t('tapShow')}</span><span class="mute">${esc(S.game.category)}</span></div>`;
  if (!big) return `<div class="mini" data-a="card"><span>${c.imposter ? '🕵️ ' + t('impHint') : t('yourWord')}: <b>${esc(c.word.toUpperCase())}</b></span><span class="mute">${t('tapHide')}</span></div>`;
  return `<div class="secret ${c.imposter ? 'imp' : ''}" data-a="card">
    ${c.imposter ? `<div class="lbl">🕵️ ${t('youImp')}</div><div class="mute" style="margin-top:12px">${t('impHint')}</div>` : `<div class="lbl">${t('yourWord')}</div>`}
    <div class="w">${esc(c.word.toUpperCase())}</div>
    <div class="mute">${t('category2')}: ${esc(S.game.category)}</div>
    <p class="mute" style="margin-top:14px">${c.imposter ? t('impTip') : t('crewTip')}</p>
    <div class="mute" style="font-size:12px">${t('tapHide')}</div></div>`;
}

function reveal() {
  const g = S.game, iReady = g.ready.includes(S.me);
  return header() + `<div class="top"><h2>${t('round')} ${S.roundNo}</h2>${timerHtml()}</div>
    ${secretCard(true)}
    <button class="btn primary" data-a="ready" ${iReady ? 'disabled' : ''}>${t('ready')}</button>
    <p class="mute center">${t('readyN', { a: g.ready.length, b: S.players.length })}</p>`;
}

function feed(canFlag, all) {
  const g = S.game;
  const old = g.words.filter(w => w.cycle !== g.cycle).length;
  const list = all || showOld ? g.words : g.words.filter(w => w.cycle === g.cycle);
  const oldBtn = !all && old ? `<button class="small ghost" data-a="old" style="margin-top:8px">${showOld ? t('hideOld') : t('oldRounds', { n: g.cycle - 1 })}</button>` : '';
  if (!list.length) return oldBtn ? `<div class="card">${oldBtn}</div>` : '';
  let lastC = 0;
  return `<div class="card"><h2>${t('words')}</h2><ul class="feed">${list.map(w => {
    const sep = (all || showOld) && g.cycle > 1 && w.cycle !== lastC ? `<li class="sep">${t('cycleN', { n: w.cycle })}</li>` : '';
    lastC = w.cycle;
    const skip = w.status === 'skip';
    const flagBtn = canFlag && !amOut() && w.status === 'unknown' && w.pid !== S.me
      ? `<button class="flag ${w.mine ? 'on' : ''}" data-flag="${w.i}">✗ ${w.flags || ''}</button>` : (w.status === 'unknown' && w.flags ? `<span class="mute">✗${w.flags}</span>` : '');
    return sep + `<li><span class="who">${esc(nm(w.pid))}</span><span class="txt ${skip ? 'skip' : w.status}">${skip ? t('skipped') : esc(w.text)}</span>
      ${skip ? '' : `<span class="st ${w.status}">${w.status === 'ok' ? '✓' : w.status === 'invalid' ? '✗' : '?'} ${t(w.status)}</span>`}${flagBtn}</li>`;
  }).join('')}</ul>${canFlag ? `<p class="mute" style="margin:8px 0 0;font-size:12px">✗ = ${t('flag')}</p>` : ''}${oldBtn}</div>`;
}

function notice() {
  const g = S.game;
  let h = amOut() ? `<div class="banner imp" style="padding:12px">💀 ${t('youOut')}</div>` : '';
  if (g.lastVote && S.phase === 'words') h += `<div class="banner crew" style="padding:12px">${g.lastVote.kind === 'tie' ? t('lvTie') : t('lvWrong', { a: esc(nm(g.lastVote.accused)) })}</div>`;
  return h;
}

function words() {
  const g = S.game, mine = g.current === S.me;
  return header() + `<div class="top"><span class="mute">${S.settings.rounds > 1 ? t('lap', { a: g.lap, b: g.rounds }) : t('round') + ' ' + S.roundNo}${g.cycle > 1 ? ' · ' + t('cycleN', { n: g.cycle }) : ''}</span>${timerHtml()}</div>
    ${mine ? `<div class="myturn">🔔 ${t('myTurnBig')}<div>${t('yourTurn')}</div></div>` : ''}
    ${notice()}${secretCard(false)}
    <div class="order">${g.order.map((id, i) => `<span class="${id === g.current ? 'now' : i < g.turn ? 'done' : ''}">${esc(nm(id))}</span>`).join('')}</div>
    ${mine ? '' : `<div class="card center"><h2>${t('turnOf', { n: esc(nm(g.current)) })}</h2></div>`}
    ${feed(true)}
    ${mine ? `<div class="wordbar"><div class="row"><input id="word" maxlength="30" autocomplete="off" autocapitalize="off" enterkeyhint="send" placeholder="${t('yourTurn')}"><button class="primary" data-a="word" style="flex:0 0 auto">${t('send')}</button></div></div><div style="height:90px"></div>` : ''}`;
}

// Чатът е в отделен постоянен панел — не се пресъздава при всяка промяна,
// за да не се губи фокусът и да не изскача клавиатурата.
const $chat = document.getElementById('chatpanel');
let chatShown = 0, chatUi = '';
function renderChat() {
  const show = S && ['discuss', 'results'].includes(S.phase);
  $chat.style.display = show ? '' : 'none';
  if (!show) { chatShown = 0; $chat.innerHTML = ''; return; }
  if (chatUi !== ui || !$chat.firstChild) {
    chatUi = ui; chatShown = 0;
    $chat.innerHTML = `<div class="card"><h2>${t('chat')}</h2><div class="chat" id="chatbox"></div>
      <div class="row" id="chatrow"><input id="chatin" maxlength="200" placeholder="${t('say')}" autocomplete="off" enterkeyhint="send"><button data-a="chat" style="flex:0 0 auto">➤</button></div></div>`;
  }
  document.getElementById('chatrow').style.display = amOut() ? 'none' : '';
  const box = document.getElementById('chatbox');
  const stick = box.scrollTop + box.clientHeight >= box.scrollHeight - 30;
  S.chat.filter(m => m.t > chatShown).forEach(m => {
    const d = document.createElement('div'); d.innerHTML = `<b>${esc(m.name)}:</b> ${esc(m.text)}`; box.appendChild(d);
  });
  if (S.chat.length) chatShown = Math.max(chatShown, S.chat[S.chat.length - 1].t);
  if (stick) box.scrollTop = box.scrollHeight;
}

function discuss() {
  const g = S.game, iReady = g.ready.includes(S.me), h = S.hostId === S.me;
  return header() + `<div class="top"><h2>${t('discuss')}</h2>${timerHtml()}</div>
    ${notice()}${secretCard(false)}<p class="mute">${t('discussTip')}</p>
    ${amOut() ? '' : `<button class="btn primary" data-a="ready" ${iReady ? 'disabled' : ''}>${t('toVote')}</button>`}
    <p class="mute center">${t('readyN', { a: g.ready.length, b: g.alive.length })}</p>
    ${feed(true)}
    ${h ? `<button class="btn ghost" data-a="skip">${t('skipTimer')}</button>` : ''}`;
}

function vote() {
  const g = S.game, h = S.hostId === S.me;
  return header() + `<div class="top"><h2>${t('vote')}</h2>${timerHtml()}</div>
    ${notice()}<p>${t('voteTip')}</p>
    ${amOut() ? '' : `<div class="votelist">${S.players.filter(p => p.id !== S.me && alive(p.id)).map(p => {
      const ws = g.words.filter(w => w.pid === p.id && w.cycle === g.cycle).map(w => w.text ? esc(w.text) : '—').join(', ');
      return `<button data-vote="${p.id}" class="${g.myVote === p.id ? 'sel' : ''}"><b>${esc(p.name)}${g.voted.includes(p.id) ? ' ✔' : ''}</b><span>${ws || t('nowords')}</span></button>`;
    }).join('')}</div>`}
    ${g.myVote ? `<p class="center">${t('myVoteIs', { n: '<b>' + esc(nm(g.myVote)) + '</b>' })}</p>` : ''}
    <p class="mute center">${t('voted', { a: g.voted.length, b: g.alive.length })}</p>
    ${h ? `<button class="btn ghost" data-a="skip">${t('skipTimer')}</button>` : ''}`;
}

function guess() {
  const g = S.game, me = g.imposterId === S.me;
  return header() + `<div class="top"><h2>${t('guess')}</h2>${timerHtml()}</div>
    ${me ? `<div class="card yourturn"><h2>${t('guessMe')}</h2><p class="mute">${t('impHint')}: <b>${esc(g.card.word)}</b></p>
      <div class="row"><input id="guess" maxlength="30" autocomplete="off"><button class="primary" data-a="guess" style="flex:0 0 auto">${t('guessBtn')}</button></div></div>`
      : `<div class="banner imp"><div class="big">🕵️ ${esc(nm(g.imposterId))}</div>${t('guessWait', { n: esc(nm(g.imposterId)) })}</div>`}
    ${feed(false)}`;
}

function results() {
  const g = S.game, r = g.result, h = S.hostId === S.me, n = esc(nm(g.imposterId));
  const crewWin = r.outcome === 'caught';
  const msg = { caught: t('oCaught', { n }), guessed: t('oGuessed', { n }), wrong: t('oWrong', { a: esc(nm(g.accused)), n }), tie: t('oTie', { n }), left: t('oLeft'), few: t('oFew') }[r.outcome];
  const sorted = S.players.slice().sort((a, b) => b.score - a.score);
  return header() + `<div class="banner ${crewWin ? 'crew' : 'imp'}"><div class="big">${r.outcome === 'left' || r.outcome === 'few' ? '—' : crewWin ? '🎉 ' + t('crewWin') : '🕵️ ' + t('impWin')}</div>${msg}</div>
    <div class="reveal"><div><span class="mute">${t('theWord')}</span><b>${esc(g.word)}</b></div><div><span class="mute">${t('theHint')}</span><b>${esc(g.hint)}</b></div></div>
    ${g.guess ? `<p class="center mute">${t('hisGuess')}: <b>${esc(g.guess)}</b></p>` : ''}
    ${(g.allVotes || []).length ? `<div class="card"><h2>${t('vote')}</h2>${g.allVotes.map(v => `${g.allVotes.length > 1 ? `<div class="sep">${t('cycleN', { n: v.cycle })}</div>` : ''}<ul class="players">${Object.entries(v.votes).map(([a, b]) => `<li><span class="grow">${esc(nm(a))}</span>→ <b>${esc(nm(b))}</b>${b === g.imposterId ? ' 🕵️' : ''}</li>`).join('')}</ul>`).join('')}</div>` : ''}
    <div class="card"><h2>${t('score')}</h2><ul class="players">${sorted.map((p, i) => { const d = r.delta[p.id] || 0; return `<li><span class="tag">${i + 1}</span><span class="grow">${esc(p.name)}${p.id === g.imposterId ? ' 🕵️' : ''}</span>
      ${d ? `<span class="${d > 0 ? 'plus' : 'minus'}">${d > 0 ? '+' : ''}${d}</span>` : ''}<b>${p.score}</b></li>`; }).join('')}</ul></div>
    ${feed(false, true)}
    ${h ? `<button class="btn primary" data-a="start" ${S.players.length >= S.minPlayers ? '' : 'disabled'}>${t('next')}</button>
      <div class="row"><button class="btn ghost" data-a="lobby">${t('toLobby')}</button><button class="btn ghost" data-a="resetScores">${t('resetScores')}</button></div>`
      : `<p class="mute center">${t('waitHost')}</p>`}
    <button class="btn ghost" data-a="leave">${t('leave')}</button>`;
}

let lastKey = '', lastPhase = '', lastTurnKey = '';
function splash(text) {
  const d = document.createElement('div'); d.className = 'splash'; d.textContent = text;
  document.body.appendChild(d); setTimeout(() => d.remove(), 1400);
  try { navigator.vibrate && navigator.vibrate([120, 60, 120]); } catch (e) {}
}
function render() {
  renderChat();
  const key = JSON.stringify([S && { ...S, chat: null, now: null, deadline: null }, sess && sess.code, ui, cardOpen, showRules]);
  if (key === lastKey) return;
  lastKey = key;
  const phaseKey = S ? S.phase + S.roundNo + (S.game ? S.game.cycle : '') : '';
  const phaseChanged = phaseKey !== lastPhase;
  lastPhase = phaseKey;
  // запазваме въведения текст и фокуса (само за полетата в основния екран)
  const keep = {};
  $app.querySelectorAll('input[id]').forEach(i => { keep[i.id] = i.value; });
  const ae = document.activeElement;
  const focus = ae && $app.contains(ae) && ae.id;

  document.documentElement.lang = ui;
  if (!S) $app.innerHTML = sess ? '<p class="center mute" style="margin-top:40vh">…</p>' : home();
  else $app.innerHTML = ({ lobby, reveal, words, discuss, vote, guess, results }[S.phase] || lobby)();

  for (const [id, v] of Object.entries(keep)) { const el = document.getElementById(id); if (el && !el.value) el.value = v; }
  const turnKey = S && S.phase === 'words' && S.game.current === S.me ? S.roundNo + ':' + S.game.cycle + ':' + S.game.lap + ':' + S.game.turn : '';
  if (turnKey && turnKey !== lastTurnKey) splash('🔔 ' + t('myTurnBig'));
  lastTurnKey = turnKey;
  if (phaseChanged && S && S.phase === 'vote' && !amOut()) splash('🗳️ ' + t('voteNow'));
  if (phaseChanged && S && S.phase === 'discuss') { showOld = false; splash('💬 ' + t('discussNow')); }
  if (phaseChanged) {
    // нова фаза: затваряме клавиатурата и отиваме най-горе, за да се виждат бутоните
    if (ae && ae.blur && ae.id === 'chatin') ae.blur();
    window.scrollTo(0, 0);
  }
  if (focus) { const el = document.getElementById(focus); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {} } }
  else if (S && S.phase === 'words' && S.game.current === S.me) { const el = document.getElementById('word'); if (el) el.focus({ preventScroll: true }); }
}

async function sendInput(id, type) {
  const el = document.getElementById(id);
  const v = el.value.trim();
  if (!v) return;
  const j = await act(type, { text: v });
  if (j.ok) { const e2 = document.getElementById(id); if (e2) e2.value = ''; }
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a],[data-ui],[data-kick],[data-vote],[data-flag]');
  if (!b || b.disabled) return;
  if (b.dataset.ui) { ui = b.dataset.ui; localStorage.setItem('imp_ui', ui); return render(); }
  if (b.dataset.kick) return act('kick', { pid: b.dataset.kick });
  if (b.dataset.vote) return act('vote', { pid: b.dataset.vote });
  if (b.dataset.flag) return act('flag', { index: Number(b.dataset.flag) });
  switch (b.dataset.a) {
    case 'create': return enter('create');
    case 'join': return enter('join');
    case 'rules': showRules = !showRules; return render();
    case 'card': cardOpen = !cardOpen; return render();
    case 'old': showOld = !showOld; return render();
    case 'share': {
      const link = location.origin + '/?room=' + S.code;
      if (navigator.share) navigator.share({ title: 'Imposter', text: 'Imposter – ' + S.code, url: link }).catch(() => {});
      else navigator.clipboard.writeText(link).then(() => toast(t('copied')));
      return;
    }
    case 'leave': return leave();
    case 'word': return sendInput('word', 'word');
    case 'guess': return sendInput('guess', 'guess');
    case 'chat': return sendInput('chatin', 'chat');
    default: return act(b.dataset.a);
  }
});

document.addEventListener('change', e => {
  const k = e.target.dataset.set;
  if (!k) return;
  const v = e.target.type === 'checkbox' ? e.target.checked : (['lang', 'category'].includes(k) ? e.target.value : Number(e.target.value));
  act('settings', { settings: { [k]: v } });
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const id = e.target.id;
  if (id === 'word') sendInput('word', 'word');
  else if (id === 'guess') sendInput('guess', 'guess');
  else if (id === 'chatin') sendInput('chatin', 'chat');
  else if (id === 'code' || id === 'name') enter(document.getElementById('code').value.trim() ? 'join' : 'create');
});

// ако има линк с код към друга стая — забравяме старата сесия
const qRoom = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
if (sess && qRoom && qRoom !== sess.code) { sess = null; localStorage.removeItem('imp_sess'); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && sess) connect(); });
render();
if (sess) connect();
})();
