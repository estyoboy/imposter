// Imposter – онлайн парти игра с думи. Без външни пакети (само Node 18+).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const WORDS = require('./words');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 20;
const REVEAL_TIME = 25, GUESS_TIME = 30;

const rooms = new Map();     // code -> room
const streams = new Map();   // playerId -> Set(res)

// ---------- helpers ----------
const rid = (n = 12) => crypto.randomBytes(n).toString('hex');
const now = () => Date.now();
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : d; };

function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let c;
  do { c = ''; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; } while (rooms.has(c));
  return c;
}

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFC')
    .replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, ' ').trim();
}
function stem(s) { s = norm(s); return s.length >= 6 ? s.slice(0, -2) : s.length >= 5 ? s.slice(0, -1) : s; }
// Една и съща дума с допуск за окончания (колело / колелото, котка / котки)
function sameWord(a, b) {
  a = norm(a); b = norm(b);
  if (!a || !b) return false;
  if (a === b) return true;
  const sa = stem(a), sb = stem(b);
  if (sa.length < 4 || sb.length < 4) return false;
  return a.startsWith(sb) || b.startsWith(sa);
}
const tokens = s => norm(s).split(/[\s-]+/).filter(t => t.length >= 3);
// Съдържа ли текстът думата (или част от нея при сложни думи)
function usesWord(text, word) {
  if (sameWord(text, word)) return true;
  const wt = tokens(word).filter(t => t.length >= 4);
  return tokens(text).some(t => wt.some(w => sameWord(t, w)));
}
function related(text, list) {
  return list.some(a => sameWord(text, a) || tokens(text).some(t => t.length >= 4 && tokens(a).some(x => sameWord(t, x))));
}

// ---------- rooms ----------
function createRoom(name, ui, seen) {
  const code = newCode();
  const room = {
    code, hostId: null, players: [], phase: 'lobby', game: null, chat: [], used: new Set(),
    settings: { lang: ui === 'en' ? 'en' : 'bg', category: 'all', turnTime: 40, rounds: 1, discussTime: 60, voteTime: 45, secretImposter: false, wordsPerTurn: 1 },
    deadline: 0, touched: now(), roundNo: 0
  };
  rooms.set(code, room);
  const p = addPlayer(room, name, seen);
  room.hostId = p.id;
  return { room, p };
}

// seen: думи, които това устройство вече е играло (пази се в телефона, оцелява рестарт на сървъра)
const cleanSeen = a => new Set((Array.isArray(a) ? a : []).slice(-200).filter(x => typeof x === 'string' && x.length < 50));
const recentGlobal = []; // последни думи на целия сървър
function addPlayer(room, name, seen) {
  const p = { id: rid(6), token: rid(16), name: cleanName(name), score: 0, seen: cleanSeen(seen) };
  room.players.push(p);
  return p;
}
function cleanName(n) { return String(n || '').replace(/[<>]/g, '').trim().slice(0, 16) || 'Играч'; }
const online = pid => (streams.get(pid) || new Set()).size > 0;
const findByToken = (room, t) => room.players.find(p => p.token === t);
const pname = (room, id) => (room.players.find(p => p.id === id) || {}).name || '?';

function removePlayer(room, pid) {
  const g = room.game;
  room.players = room.players.filter(p => p.id !== pid);
  (streams.get(pid) || new Set()).forEach(r => { try { r.end(); } catch (e) {} });
  streams.delete(pid);
  if (!room.players.length) { rooms.delete(room.code); return; }
  if (room.hostId === pid) room.hostId = (room.players.find(p => online(p.id)) || room.players[0]).id;
  if (g && room.phase !== 'lobby' && room.phase !== 'results') {
    if (g.imposterId === pid) return endRound(room, 'left');
    g.alive.delete(pid);
    if (g.alive.size <= 2) return endRound(room, g.alive.size === 2 ? 'wrong' : 'few');
    const wasTurn = room.phase === 'words' && g.order[g.turn] === pid;
    const idx = g.order.indexOf(pid);
    g.order = g.order.filter(x => x !== pid);
    if (room.phase === 'words') {
      if (idx < g.turn) g.turn--;
      if (wasTurn) { g.turn--; nextTurn(room); }
    }
    delete g.votes[pid];
    Object.keys(g.votes).forEach(k => { if (g.votes[k] === pid) delete g.votes[k]; });
    g.words.forEach(w => w.flags.delete(pid));
    checkProgress(room);
  }
}

// ---------- game flow ----------
function pickEntry(room) {
  const pack = WORDS[room.settings.lang];
  const cats = room.settings.category === 'all' || !pack[room.settings.category] ? Object.keys(pack) : [room.settings.category];
  let pool = [];
  cats.forEach(c => pack[c].items.forEach(it => pool.push({ c, it })));
  const key = x => room.settings.lang + ':' + x.it[0];
  const seen = new Set(recentGlobal);
  room.players.forEach(p => p.seen.forEach(w => seen.add(w)));
  // 1) нито в стаята, нито играна от някой от играчите; 2) поне не в тази стая; 3) всичко
  let fresh = pool.filter(x => !room.used.has(key(x)) && !seen.has(key(x)));
  if (!fresh.length) fresh = pool.filter(x => !room.used.has(key(x)));
  if (!fresh.length) { pool.forEach(x => room.used.delete(key(x))); fresh = pool; }
  const pick = fresh[Math.floor(Math.random() * fresh.length)];
  room.used.add(key(pick));
  recentGlobal.push(key(pick)); if (recentGlobal.length > 30) recentGlobal.shift();
  return { category: pick.c, word: pick.it[0], hint: pick.it[1], assoc: pick.it[2] };
}

function startRound(room) {
  if (room.players.length < MIN_PLAYERS) return 'few';
  const e = pickEntry(room);
  const ids = room.players.map(p => p.id);
  const imposterId = ids[Math.floor(Math.random() * ids.length)];
  let order = shuffle(ids);
  if (order[0] === imposterId) order.push(order.shift()); // импостърът не започва пръв
  room.roundNo++;
  room.game = {
    ...e, imposterId, order, turn: 0, lap: 1, cycle: 1, alive: new Set(ids), out: [], words: [], ready: new Set(), votes: {},
    allVotes: [], lastVote: null, guess: null, result: null
  };
  setPhase(room, 'reveal', REVEAL_TIME);
}

function setPhase(room, ph, secs) { room.phase = ph; room.deadline = secs ? now() + secs * 1000 : 0; if (room.game) room.game.ready = new Set(); }

function nextTurn(room) {
  const g = room.game;
  g.turn++;
  if (g.turn >= g.order.length) { g.turn = 0; g.lap++; }
  if (g.lap > room.settings.rounds || !g.order.length) return setPhase(room, 'discuss', room.settings.discussTime);
  room.deadline = now() + room.settings.turnTime * 1000;
}

function submitWord(room, p, text) {
  const g = room.game;
  if (room.phase !== 'words' || g.order[g.turn] !== p.id) return 'notyourturn';
  const t = norm(text);
  if (!t) return 'empty';
  if (t.length > 30 || t.split(' ').length > room.settings.wordsPerTurn) return 'toolong';
  if (!/^[\p{L}\p{N}\s-]+$/u.test(t)) return 'letters';
  const myWord = p.id === g.imposterId ? g.hint : g.word;
  if (usesWord(t, myWord)) return 'sameword';
  if (g.words.some(w => w.text && sameWord(w.text, t))) return 'repeat';
  const ok = related(t, g.assoc) || sameWord(t, g.hint) || sameWord(t, g.word);
  g.words.push({ pid: p.id, text: t, status: ok ? 'ok' : 'unknown', flags: new Set(), cycle: g.cycle });
  nextTurn(room);
}

function wordStatus(room, w) {
  if (w.status !== 'unknown') return w.status;
  const al = room.game ? room.game.alive : null;
  const others = room.players.filter(p => p.id !== w.pid && (!al || al.has(p.id))).length;
  return w.flags.size * 2 > others ? 'invalid' : 'unknown';
}

function tally(room) {
  const g = room.game;
  const count = {};
  Object.values(g.votes).forEach(v => { count[v] = (count[v] || 0) + 1; });
  let top = null, max = 0, tie = false;
  for (const [id, c] of Object.entries(count)) { if (c > max) { max = c; top = id; tie = false; } else if (c === max) tie = true; }
  g.voteCount = count;
  g.allVotes.push({ cycle: g.cycle, votes: { ...g.votes } });
  if (!top || tie) return nextCycle(room, { kind: 'tie', votes: { ...g.votes } });
  g.accused = top;
  if (top === g.imposterId) return setPhase(room, 'guess', GUESS_TIME);
  // грешен човек: отпада и продължаваме с нов кръг думи
  g.alive.delete(top);
  g.out.push(top);
  if (g.alive.size <= 2) return endRound(room, 'wrong');
  nextCycle(room, { kind: 'wrong', accused: top, votes: { ...g.votes } });
}

function nextCycle(room, last) {
  const g = room.game;
  g.cycle++;
  g.lap = 1; g.turn = 0; g.votes = {}; g.lastVote = last;
  let order = shuffle([...g.alive]);
  if (order[0] === g.imposterId && order.length > 1) order.push(order.shift());
  g.order = order;
  setPhase(room, 'words', room.settings.turnTime);
}

function endRound(room, outcome) {
  const g = room.game;
  const delta = {};
  room.players.forEach(p => { delta[p.id] = 0; });
  const crew = room.players.filter(p => p.id !== g.imposterId);
  if (outcome === 'caught') {
    crew.forEach(p => { delta[p.id] += 1 + (g.votes[p.id] === g.imposterId ? 1 : 0); });
  } else if (outcome === 'guessed') {
    delta[g.imposterId] = (delta[g.imposterId] || 0) + 2;
  } else if (outcome === 'wrong') {
    delta[g.imposterId] = (delta[g.imposterId] || 0) + 3;
  }
  g.words.forEach(w => { if (wordStatus(room, w) === 'invalid' && delta[w.pid] !== undefined) delta[w.pid] -= 1; });
  room.players.forEach(p => { p.score += delta[p.id] || 0; });
  g.result = { outcome, delta };
  setPhase(room, 'results', 0);
}

function checkProgress(room) {
  const g = room.game;
  if (!g) return;
  const n = room.players.length;
  const na = room.players.filter(p => g.alive.has(p.id)).length;
  if (room.phase === 'reveal' && g.ready.size >= n) setPhase(room, 'words', room.settings.turnTime);
  else if (room.phase === 'discuss' && g.ready.size >= na) setPhase(room, 'vote', room.settings.voteTime);
  else if (room.phase === 'vote' && Object.keys(g.votes).length >= na) tally(room);
}

function onDeadline(room) {
  const g = room.game;
  switch (room.phase) {
    case 'reveal': setPhase(room, 'words', room.settings.turnTime); break;
    case 'words': g.words.push({ pid: g.order[g.turn], text: '', status: 'skip', flags: new Set(), cycle: g.cycle }); nextTurn(room); break;
    case 'discuss': setPhase(room, 'vote', room.settings.voteTime); break;
    case 'vote': tally(room); break;
    case 'guess': endRound(room, 'caught'); break;
  }
}

setInterval(() => {
  const t = now();
  for (const room of rooms.values()) {
    if (room.deadline && t >= room.deadline) { room.deadline = 0; onDeadline(room); broadcast(room); }
    if (t - room.touched > 4 * 3600e3) { room.players.forEach(p => (streams.get(p.id) || new Set()).forEach(r => r.end())); rooms.delete(room.code); }
  }
}, 500);

// ---------- actions ----------
function act(room, p, a) {
  const g = room.game, isHost = room.hostId === p.id;
  switch (a.type) {
    case 'settings': {
      if (!isHost || !['lobby', 'results'].includes(room.phase)) return 'host';
      const s = room.settings, n = a.settings || {};
      if (n.lang === 'bg' || n.lang === 'en') { if (n.lang !== s.lang) s.category = 'all'; s.lang = n.lang; }
      if (n.category && (n.category === 'all' || WORDS[s.lang][n.category])) s.category = n.category;
      if ('turnTime' in n) s.turnTime = clamp(n.turnTime, 15, 90, 40);
      if ('rounds' in n) s.rounds = clamp(n.rounds, 1, 3, 1);
      if ('discussTime' in n) s.discussTime = clamp(n.discussTime, 15, 180, 60);
      if ('voteTime' in n) s.voteTime = clamp(n.voteTime, 15, 90, 45);
      if ('secretImposter' in n) s.secretImposter = !!n.secretImposter;
      if ('wordsPerTurn' in n) s.wordsPerTurn = clamp(n.wordsPerTurn, 1, 3, 1);
      return;
    }
    case 'start': if (!isHost) return 'host'; if (!['lobby', 'results'].includes(room.phase)) return 'phase'; return startRound(room);
    case 'lobby': if (!isHost) return 'host'; room.game = null; setPhase(room, 'lobby', 0); return;
    case 'resetScores': if (!isHost) return 'host'; room.players.forEach(x => { x.score = 0; }); return;
    case 'kick': if (!isHost || a.pid === p.id) return 'host'; if (room.phase !== 'lobby' && room.phase !== 'results') return 'phase'; removePlayer(room, a.pid); return;
    case 'leave': removePlayer(room, p.id); return;
    case 'ready':
      if (!g || !['reveal', 'discuss'].includes(room.phase)) return 'phase';
      if (room.phase === 'discuss' && !g.alive.has(p.id)) return 'out';
      g.ready.add(p.id); checkProgress(room); return;
    case 'skip': // домакинът пропуска таймера
      if (!isHost || !g) return 'host';
      if (['reveal', 'discuss', 'vote'].includes(room.phase)) { room.deadline = 0; onDeadline(room); }
      return;
    case 'word': return submitWord(room, p, a.text);
    case 'flag': {
      if (!g || !['words', 'discuss'].includes(room.phase)) return 'phase';
      const w = g.words[a.index];
      if (!g.alive.has(p.id)) return 'out';
      if (!w || w.pid === p.id || w.status !== 'unknown') return 'flag';
      w.flags.has(p.id) ? w.flags.delete(p.id) : w.flags.add(p.id);
      return;
    }
    case 'vote':
      if (!g || room.phase !== 'vote') return 'phase';
      if (!g.alive.has(p.id)) return 'out';
      if (a.pid === p.id || !g.alive.has(a.pid)) return 'vote';
      g.votes[p.id] = a.pid; checkProgress(room); return;
    case 'guess': {
      if (!g || room.phase !== 'guess' || p.id !== g.imposterId) return 'phase';
      const t = norm(a.text);
      if (!t) return 'empty';
      g.guess = t;
      return endRound(room, sameWord(t, g.word) ? 'guessed' : 'caught');
    }
    case 'chat': {
      if (g && room.phase !== 'results' && !g.alive.has(p.id)) return 'out';
      const t = String(a.text || '').replace(/[<>]/g, '').trim().slice(0, 200);
      if (!t) return 'empty';
      room.chat.push({ pid: p.id, name: p.name, text: t, t: now() });
      if (room.chat.length > 80) room.chat.shift();
      return;
    }
    default: return 'unknown';
  }
}

// ---------- personal view (никога не изпращаме думата на импостъра) ----------
function view(room, p) {
  const g = room.game, s = room.settings;
  const pack = WORDS[s.lang];
  const v = {
    code: room.code, phase: room.phase, me: p.id, hostId: room.hostId, settings: s, roundNo: room.roundNo,
    categories: Object.keys(pack).map(k => ({ id: k, name: pack[k].name })),
    players: room.players.map(x => ({ id: x.id, name: x.name, score: x.score, online: online(x.id) })),
    chat: room.chat.slice(-50), deadline: room.deadline, now: now(), minPlayers: MIN_PLAYERS
  };
  if (!g) return v;
  const imp = p.id === g.imposterId;
  const over = room.phase === 'results';
  v.game = {
    category: pack[g.category] ? pack[g.category].name : '',
    card: { word: imp ? g.hint : g.word, imposter: imp && !s.secretImposter },
    order: g.order, turn: g.turn, lap: g.lap, rounds: s.rounds, cycle: g.cycle,
    alive: [...g.alive], out: g.out, lastVote: g.lastVote,
    current: room.phase === 'words' ? g.order[g.turn] : null,
    words: g.words.map((w, i) => ({ i, pid: w.pid, text: w.text, cycle: w.cycle, status: wordStatus(room, w), flags: w.flags.size, mine: w.flags.has(p.id) })),
    ready: [...g.ready],
    voted: Object.keys(g.votes), myVote: g.votes[p.id] || null
  };
  if (room.phase === 'guess' || over) {
    v.game.accused = g.accused || null;
    v.game.imposterId = g.imposterId;
  }
  if (over) Object.assign(v.game, { lang: s.lang, word: g.word, hint: g.hint, votes: g.votes, voteCount: g.voteCount || {}, allVotes: g.allVotes, guess: g.guess, result: g.result });
  return v;
}

function broadcast(room) {
  room.touched = now();
  for (const p of room.players) {
    const set = streams.get(p.id);
    if (!set || !set.size) continue;
    const data = `data: ${JSON.stringify(view(room, p))}\n\n`;
    set.forEach(res => { try { res.write(data); } catch (e) {} });
  }
}

setInterval(() => { for (const set of streams.values()) set.forEach(r => { try { r.write(': ping\n\n'); } catch (e) {} }); }, 20000);

// ---------- HTTP ----------
function json(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); }
function body(req) {
  return new Promise(resolve => {
    let d = '';
    req.on('data', c => { d += c; if (d.length > 1e4) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch (e) { resolve({}); } });
  });
}
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const route = url.pathname;

  if (req.method === 'POST' && route === '/api/create') {
    const b = await body(req);
    const { room, p } = createRoom(b.name, b.ui, b.seen);
    return json(res, 200, { ok: true, code: room.code, token: p.token });
  }
  if (req.method === 'POST' && route === '/api/join') {
    const b = await body(req);
    const room = rooms.get(String(b.code || '').toUpperCase().trim());
    if (!room) return json(res, 404, { ok: false, error: 'noroom' });
    const existing = b.token && findByToken(room, b.token);
    if (existing) { cleanSeen(b.seen).forEach(w => existing.seen.add(w)); return json(res, 200, { ok: true, code: room.code, token: existing.token }); }
    if (room.players.length >= MAX_PLAYERS) return json(res, 400, { ok: false, error: 'full' });
    if (room.phase !== 'lobby' && room.phase !== 'results') return json(res, 400, { ok: false, error: 'started' });
    let name = cleanName(b.name);
    if (room.players.some(x => x.name.toLowerCase() === name.toLowerCase())) name = (name + ' ' + (room.players.length + 1)).slice(0, 18);
    const p = addPlayer(room, name, b.seen);
    broadcast(room);
    return json(res, 200, { ok: true, code: room.code, token: p.token });
  }
  if (req.method === 'GET' && route === '/api/stream') {
    const room = rooms.get(String(url.searchParams.get('code') || '').toUpperCase());
    const p = room && findByToken(room, url.searchParams.get('token'));
    if (!p) return json(res, 404, { ok: false, error: 'noroom' });
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 2000\n\n');
    if (!streams.has(p.id)) streams.set(p.id, new Set());
    streams.get(p.id).add(res);
    broadcast(room);
    req.on('close', () => {
      const set = streams.get(p.id);
      if (set) { set.delete(res); if (!set.size) streams.delete(p.id); }
      if (rooms.has(room.code)) broadcast(room);
    });
    return;
  }
  if (req.method === 'POST' && route === '/api/action') {
    const b = await body(req);
    const room = rooms.get(String(b.code || '').toUpperCase());
    const p = room && findByToken(room, b.token);
    if (!p) return json(res, 404, { ok: false, error: 'noroom' });
    const err = act(room, p, b);
    if (rooms.has(room.code)) broadcast(room);
    return json(res, err ? 400 : 200, err ? { ok: false, error: err } : { ok: true });
  }
  if (route === '/health') return json(res, 200, { ok: true, rooms: rooms.size });

  // static
  let file = route === '/' ? '/index.html' : route;
  const fp = path.normalize(path.join(PUBLIC, file));
  if (!fp.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (err, data) => {
    if (err) {
      return fs.readFile(path.join(PUBLIC, 'index.html'), (e2, d2) => { res.writeHead(e2 ? 404 : 200, { 'Content-Type': MIME['.html'] }); res.end(d2 || 'Not found'); });
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

if (require.main === module) server.listen(PORT, () => console.log('Imposter on :' + PORT));
module.exports = { server, rooms, norm, sameWord, usesWord, related };
