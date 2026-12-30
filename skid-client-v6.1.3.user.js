// ==UserScript==
// @name         Skid Client
// @namespace    kash.chess
// @version      6.1.3
// @icon         data:image/jpeg;base64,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
// @description  Engine arrows, Maia human engines, move ratings (Brilliant→Blunder) with animations, skins for chess.com
// @match        https://www.chess.com/*
// @match        https://chess.com/*
// @match        https://lichess.org/*
// @match        https://*.lichess.org/*
// @match        https://yapchess.onrender.com/*
// @match        https://*.yapchess.*/*
// @match        https://yapchess.com/*
// @match        https://www.yapchess.com/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      cdn.jsdelivr.net
// @connect      *
// ==/UserScript==

(function () {
  'use strict';
  const LOGO = 'data:image/png;base64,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';

  // ───────────────────────── settings ─────────────────────────
  const DEFAULTS = {
    // User cfg from screenshots (4.7.2) baked as defaults
    enabled: true,
    autoAnalyse: true,
    arrows: true,
    evalBar: true,
    showPv: true,
    mode: 'Custom', depth: 27, infinite: false, hash: 64, engineKind: 'lite',
    movetime: 500,
    multiPv: 5, minDepth: 14,
    sideMode: 'auto',
    arrowOpacity: 0.92,
    c1: '#ebaa39', c2: '#5aa2ff', c3: '#c27aff',
    accent: '#e6007a',
    theme: 'dark',
    hideNames: false, hideRatings: false, hideAvatars: false, hideFlags: false,
    hideTitles: false, hideChat: false, blurInstead: false, anonymiseNames: false,
    board: 'Site default', boardLight: '#eeeed2', boardDark: '#769656', boardUrl: '',
    pieceFx: 'None', moneyRain: false, labels: true, showMat: true,
    pieceSet: 'Site default', pieceTemplate: '',
    arrowWidth: 0.22, outline: true, squares: true, corners: true, uiScale: 0.85, arrowStyle: 'native',
    boxFrom: '#3ddc84', boxTo: '#ff4d4d', box2From: '#5aa2ff', box2To: '#b07cff', box3From: '#ffc247', box3To: '#ff8a3d',
    fadeIdle: true,
    open: false, locked: false, launcherX: null, launcherY: null,
    panelOpen: true, panelX: 24, panelY: 90, tab: 'Engine',
    engineUrl: '',
    maiaRating: 1500,
    moveRatings: false,
    ratingAnim: false,
    moveSounds: false,
    soundVolume: 0.55,
    soundCustom: {}, // rating key -> data URI

    showOpening: true,
    autoplay: false,
    autoplayDelay: 800,
    // Humanizer (optional setting)
    humanize: false,
    humanizeElo: 1500,
    humanizeAccuracy: 80,
    humanizeShowEngine: true,
    humanizeLimitEngine: true,
    humanizePreset: 'custom',
    // Gambit mode: sharp early play, fall back if it fails
    gambit: false,
    gambitAggression: 70,   // 0-100: how hard to force sacs / pressure early
    gambitMaxPly: 16,       // only force gambit style in early game
    // AFK autoplay: intentional losses + auto-start next game
    afkMode: false,
    afkLoseRate: 25,        // % of games to intentionally throw
    afkThrowStrength: 40,   // how hard to play when throwing (lower = worse)
    afkAutoStart: true,     // click New Game / Play when game ends
    afkStartDelay: 2500,    // ms before clicking next game
    titleEnabled: false,
    titlePreset: 'GM',
    customTitle: '',
    titleTarget: 'self',

    // ── v6.1 Assist pack (1-15) ──
    streamerMode: false,
    streamHidePanel: true,
    streamHideArrows: true,
    killSwitch: false,
    accuracyPanel: true,
    moveLog: true,
    bookForce: false,
    bookMaxPly: 12,
    threats: false,
    clockAware: true,
    clockLowSec: 15,
    clockStopSec: 5,
    autoAdaptElo: false,
    smartAdjust: true,
    freeTakeBoost: 70,
    hotkeyMove: true,
    stealthCap: false,
    stealthMaxAcc: 92,
    blockAds: false,
    arrowStyleMode: 'native',
    arrowGlow: true,
    arrowSize: 1.0,
  };

  const store = {
    get(k, d) {
      try { if (typeof GM_getValue === 'function') return GM_getValue(k, d); } catch (_) { /* fall through */ }
      try { const v = localStorage.getItem('kca_' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; }
    },
    set(k, v) {
      try { if (typeof GM_setValue === 'function') return GM_setValue(k, v); } catch (_) { /* fall through */ }
      try { localStorage.setItem('kca_' + k, JSON.stringify(v)); } catch (_) { /* ignore */ }
    },
  };
  const S = Object.assign({}, DEFAULTS, store.get('settings', {}));
  if (!S.migrated240) { S.multiPv = 1; S.migrated240 = true; store.set('settings', S); }   // default to the single best move
  // Drop old Kash money theme if it was saved
  if (S.board === 'Dollar bills' || S.pieceFx === 'Gold & green' || S.moneyRain) {
    if (S.board === 'Dollar bills') S.board = 'Site default';
    if (S.pieceFx === 'Gold & green') S.pieceFx = 'None';
    S.moneyRain = false;
    store.set('settings', S);
  }
  // Reset launcher so it isn't stuck under the board from an old position
  if (!S.migratedLaunch471) {
    S.launcherX = null; S.launcherY = null; S.migratedLaunch471 = true;
    store.set('settings', S);
  }
  if (!S.migratedCfg476) {
    // Force user's screenshot cfg as saved settings once
    Object.assign(S, {
      enabled: true, autoAnalyse: true, arrows: true, evalBar: true, showPv: true,
      mode: 'Custom', depth: 27, infinite: false, hash: 64, engineKind: 'lite',
      movetime: 500, multiPv: 5, minDepth: 14, sideMode: 'auto',
      arrowOpacity: 0.80, c1: '#000000', c2: '#5aa2ff', c3: '#ffc247', accent: '#e6007a',
      theme: 'dark', labels: true, showMat: true,
      arrowWidth: 0.16, outline: true, squares: true, corners: true, uiScale: 0.85, arrowStyle: 'thin',
      boxFrom: '#3ddc84', boxTo: '#ff4d4d', box2From: '#5aa2ff', fadeIdle: true,
      moveRatings: false, ratingAnim: false, moveSounds: false, soundVolume: 0.55,
      migratedCfg476: true,
    });
    store.set('settings', S);
  }
  if (/stockfish\.js@10/.test(S.engineUrl || '')) S.engineUrl = '';   // old default from earlier versions
  let sver = 0;   // bumps on every settings change so the overlay knows to redraw
  const save = () => { sver++; store.set('settings', S); };

  // ───────────────────────── runtime state ─────────────────────────
  const run = { status: 'starting…', fen: '', key: '', turn: 'w', lines: {}, raw: {}, cand: {}, hist: [], depth: 0, nps: 0, version: 0, retries: 0, prevFen: '', prevLines: {}, lastUci: '', lastRating: null, gambitPhase: 'off', gambitStartCp: null, gambitPly: 0, afkThrowing: false, afkGameId: 0, yapYour: null, yapOri: null };

  // ───────────────────────── helpers ─────────────────────────
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const typing = () => { const a = document.activeElement; return a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); };

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid);
    return el;
  }
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
    return el;
  };

  function gmFetch(url) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url,
          onload: (r) => (r.status >= 200 && r.status < 300 ? resolve(r.responseText) : reject(new Error('HTTP ' + r.status))),
          onerror: () => reject(new Error('network error')),
          ontimeout: () => reject(new Error('timeout')),
        });
      } else {
        fetch(url).then((r) => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)))).then(resolve, reject);
      }
    });
  }

  const MIME = { svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
  function gmDataUri(url) {
    const ext = ((/\.(\w{3,4})(?:\?|#|$)/.exec(url) || [])[1] || '').toLowerCase();
    const toUri = (blob) => new Promise((res, rej) => {
      const bl = blob.type && blob.type !== 'text/plain' ? blob : new Blob([blob], { type: MIME[ext] || 'image/png' });
      const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(new Error('read failed')); fr.readAsDataURL(bl);
    });
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({ method: 'GET', url, responseType: 'blob',
          onload: (r) => (r.status >= 200 && r.status < 300 && r.response ? toUri(r.response).then(resolve, reject) : reject(new Error('HTTP ' + r.status))),
          onerror: () => reject(new Error('network error')), ontimeout: () => reject(new Error('timeout')) });
      } else fetch(url).then((r) => (r.ok ? r.blob() : Promise.reject(new Error('HTTP ' + r.status)))).then(toUri).then(resolve, reject);
    });
  }

  function gmBinary(url, onProgress) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({ method: 'GET', url, responseType: 'arraybuffer',
          onprogress: (p) => { if (onProgress && p.total > 0) onProgress(p.loaded / p.total); },
          onload: (r) => (r.status >= 200 && r.status < 300 && r.response ? resolve(r.response) : reject(new Error('HTTP ' + r.status))),
          onerror: () => reject(new Error('network error')), ontimeout: () => reject(new Error('timeout')) });
      } else fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status)))).then(resolve, reject);
    });
  }
  // Engine files are cached in the browser's Cache API so the big builds download once. A file is only trusted
  // (and cached) after it passes a check, so an HTML error page or a truncated download can never be run as an engine.
  const isWasm = (min) => (b) => b.byteLength >= min && new Uint8Array(b, 0, 4).join() === '0,97,115,109';
  const isJs = (min) => (b) => b.byteLength >= min && new Uint8Array(b, 0, 1)[0] !== 60;   // 60 = '<', an HTML page
  async function fetchBytes(url, onProgress, ok) {
    let cache = null;
    try { cache = await caches.open('kca-engine-v1'); const hit = await cache.match(url); if (hit) { const b = await hit.arrayBuffer(); if (!ok || ok(b)) return b; await cache.delete(url); } } catch (_) { cache = null; }
    const buf = await gmBinary(url, onProgress);
    if (ok && !ok(buf)) throw new Error('bad file from ' + (/\/\/([^/]+)/.exec(url) || [0, url])[1]);
    try { if (cache) await cache.put(url, new Response(buf.slice(0), { headers: { 'content-type': 'application/octet-stream' } })); } catch (_) { /* quota: fine */ }
    return buf;
  }
  async function fetchAny(urls, onProgress, ok) {   // first mirror that delivers a valid file wins
    let last = null;
    for (const u of urls) { try { return await fetchBytes(u, onProgress, ok); } catch (e) { last = e; } }
    throw last || new Error('no source');
  }

  // Stockfish.js 19 by nmrugg (the build chess.com ships). File names come from the npm package listing and the
  // project's release page; the mirror URLs themselves were not fetched from the build environment.
  const SF_NPM = 'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/';
  const SF_UNPKG = 'https://unpkg.com/stockfish@19.0.2/bin/';
  const SF_GH = 'https://github.com/nmrugg/stockfish.js/releases/download/v19.0.2/';
  const m18 = (f) => ['https://cdn.jsdelivr.net/npm/stockfish@18.0.8/bin/' + f, 'https://unpkg.com/stockfish@18.0.8/bin/' + f];
  const m17 = (f) => ['https://cdn.jsdelivr.net/npm/stockfish@17.1.0/src/' + f, 'https://unpkg.com/stockfish@17.1.0/src/' + f];
  const mirrors = (f) => [SF_NPM + f, SF_UNPKG + f, SF_GH + f];


  // ───────────────────────── Maia engines (human-calibrated multipv policy) ─────────────────────────
  // Chess.com CSP blocks loading Maia3 ONNX / esm modules, so Maia here is a real multipv
  // Stockfish search + Elo-calibrated move selection (softmax over lines). This is what
  // actually runs in a userscript. Higher Elo → sharper (closer to best); lower → more human noise.
  const MAIA_RATINGS = [1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900];

  const liteSpec = () => ({
    js: mirrors('stockfish-19-lite-single.js'),
    wasm: mirrors('stockfish-19-lite-single.wasm'),
    minJs: 20000, minWasm: 1e6, timeout: 45000,
  });
  const ENGINES = {
    full: { label: 'Stockfish 19 full · NNUE · ~94 MB (strongest)', js: [SF_GH + 'stockfish-19-single.js', SF_UNPKG + 'stockfish-19-single.js'], wasm: [SF_GH + 'stockfish-19-single.wasm', SF_UNPKG + 'stockfish-19-single.wasm'], minJs: 20000, minWasm: 50e6, timeout: 120000 },
    lite: { label: 'Stockfish 19 lite · NNUE · ~2 MB (fast)', js: mirrors('stockfish-19-lite-single.js'), wasm: mirrors('stockfish-19-lite-single.wasm'), minJs: 20000, minWasm: 1e6, timeout: 45000 },
    // Lower footprint / limit-strength friendly builds
    ghost: { label: 'Ghost · SF lite + human defaults (stealthier)', js: mirrors('stockfish-19-lite-single.js'), wasm: mirrors('stockfish-19-lite-single.wasm'), minJs: 20000, minWasm: 1e6, timeout: 45000, stealth: true },
    soft: { label: 'Soft · SF18 lite (shallower / older net)', js: m18('stockfish-18-lite-single.js'), wasm: m18('stockfish-18-lite-single.wasm'), minJs: 15000, minWasm: 5e6, timeout: 45000, stealth: true },
    lite18: { label: 'Stockfish 18 lite · NNUE · ~7 MB', js: m18('stockfish-18-lite-single.js'), wasm: m18('stockfish-18-lite-single.wasm'), minJs: 15000, minWasm: 5e6, timeout: 45000 },
    lite17: { label: 'Stockfish 17.1 lite · NNUE · ~7 MB', js: m17('stockfish-17.1-lite-single-03e3232.js'), wasm: m17('stockfish-17.1-lite-single-03e3232.wasm'), minJs: 15000, minWasm: 5e6, timeout: 45000 },
    asm18: { label: 'Stockfish 18 asm.js · no WebAssembly needed · ~10 MB', js: m18('stockfish-18-asm.js'), wasm: [], minJs: 5e6, timeout: 60000 },
    asm: { label: 'Stockfish 10 asm · legacy, weak (last resort)', js: ['https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js', 'https://unpkg.com/stockfish.js@10.0.2/stockfish.js'], wasm: [], minJs: 100000, timeout: 45000 },
    sf16: {
      label: 'Stockfish 16 lite · NNUE · ~0.6 MB (from CCC)',
      js: ['https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish-nnue-16-single.js', 'https://unpkg.com/stockfish@16.0.0/src/stockfish-nnue-16-single.js'],
      wasm: ['https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish-nnue-16-single.wasm', 'https://unpkg.com/stockfish@16.0.0/src/stockfish-nnue-16-single.wasm'],
      minJs: 10000, minWasm: 400000, timeout: 45000,
    },
    lozza: {
      label: 'Lozza 11 · pure JS · ~0.65 MB · no WASM (from CCC)',
      js: ['https://cdn.jsdelivr.net/gh/op12no2/lozza@v11.0/lozza.js', 'https://cdn.jsdelivr.net/gh/op12no2/lozza@11.0/lozza.js'],
      wasm: [], minJs: 50000, timeout: 60000,
    },
  };
  for (const r of MAIA_RATINGS) {
    ENGINES['maia' + r] = {
      label: 'Maia ' + r + ' · human play ~' + r + ' Elo',
      maia: r,
      // use lite Stockfish under the hood
      js: mirrors('stockfish-19-lite-single.js'),
      wasm: mirrors('stockfish-19-lite-single.wasm'),
      minJs: 20000, minWasm: 1e6, timeout: 45000,
    };
  }
  const ENGINE_CHAIN = ['full', 'lite', 'lite18', 'lite17', 'sf16', 'lozza', 'asm18', 'asm'];
  function isMaiaKind(k) { return /^maia\d{4}$/.test(k || ''); }
  function maiaElo() {
    if (isMaiaKind(S.engineKind)) return +(S.engineKind.slice(4)) || 1500;
    return S.maiaRating || 1500;
  }
  function engineSpec() {
    if (S.engineUrl && engine.useCustom !== false) return { js: [S.engineUrl], wasm: [S.engineUrl.replace(/\.js(\?.*)?$/i, '.wasm')], optionalWasm: true, minJs: 1000, minWasm: 1000, timeout: 120000 };
    const kind = engine.active || S.engineKind;
    if (isMaiaKind(kind)) return ENGINES[kind] || ENGINES.lite;
    return ENGINES[kind] || ENGINES.lite;
  }

  // Softmax over multipv lines calibrated to target Elo (lower Elo = higher temperature)
  function maiaPolicyReorder(linesObj) {
    const elo = maiaElo();
    // temperature in cp units: ~240 at 1100, ~55 at 1900
    const temp = Math.max(45, 240 - (elo - 1100) * 0.23);
    const items = [];
    for (let i = 1; i <= 8; i++) {
      const l = linesObj[i];
      if (!l || !l.pv || !l.pv[0]) continue;
      let sc = 0;
      if (l.mate != null) sc = l.mate > 0 ? 100000 - l.mate * 100 : -100000 - l.mate * 100;
      else sc = l.cp == null ? -5000 : l.cp;
      items.push({ i, l, sc, mv: l.pv[0] });
    }
    if (items.length < 2) return linesObj;
    const best = Math.max(...items.map(x => x.sc));
    const weights = items.map(x => Math.exp(Math.min(25, (x.sc - best) / temp)));
    const sum = weights.reduce((a, b) => a + b, 0) || 1;
    let r = Math.random() * sum, pick = items[0];
    for (let k = 0; k < items.length; k++) { r -= weights[k]; if (r <= 0) { pick = items[k]; break; } }
    const rest = items.filter(x => x !== pick).sort((a, b) => b.sc - a.sc);
    const out = {};
    out[1] = pick.l;
    rest.forEach((x, idx) => { out[idx + 2] = x.l; });
    return out;
  }



  // ───────────────────────── Humanizer + Elo ─────────────────────────
  // Optional: reshape multipv so play/indicator match a target Elo (~review %).
  function humScore(l) {
    if (!l) return -1e9;
    if (l.mate != null) return l.mate > 0 ? 50000 - l.mate * 100 : -50000 - Math.abs(l.mate) * 100;
    return l.cp == null ? -5000 : l.cp;
  }
  function accuracyLabel(acc) {
    const a = Math.max(1, Math.min(100, +acc || 0));
    if (a >= 92) return { key: 'tryhard', text: 'Tryhard' };
    if (a >= 85) return { key: 'clean', text: 'Clean' };
    if (a >= 75) return { key: 'legit', text: 'Legit' };
    if (a >= 60) return { key: 'chill', text: 'Chill' };
    if (a >= 45) return { key: 'risky', text: 'Risky' };
    return { key: 'rage', text: 'Rage' };
  }
  function humanizeProfile() {
    const acc = Math.max(1, Math.min(100, S.humanizeAccuracy != null ? +S.humanizeAccuracy : 80));
    const elo = Math.max(400, Math.min(2800, +(S.humanizeElo) || 1500));
    // Blend accuracy + Elo so low Elo really plays weak (was ignoring Elo for UCI)
    const tAcc = acc / 100;
    const tElo = Math.max(0, Math.min(1, (elo - 600) / 1800));
    const t = tAcc * 0.45 + tElo * 0.55;
    const pBest = 0.04 + t * 0.62;
    const pSecond = 0.08 + (1 - t) * 0.28;
    const pThird = 0.07 + (1 - t) * 0.24;
    const pMiss = Math.max(0.06, 1 - pBest - pSecond - pThird);
    const temp = Math.max(28, 420 - t * 360);
    const lab = accuracyLabel(acc);
    // Stockfish UCI_Elo floor is ~1320; below that rely on Skill Level + multipv noise
    const limitElo = Math.max(1320, Math.min(2800, Math.round(elo)));
    const skill = elo <= 800 ? 0 : elo <= 1000 ? 2 : elo <= 1200 ? 5 : elo <= 1400 ? 8 : elo <= 1600 ? 11 : elo <= 1800 ? 14 : elo <= 2000 ? 16 : 18;
    return { acc, elo, targetPct: acc, pBest, pSecond, pThird, pMiss, temp, label: lab.text, labelKey: lab.key, limitElo, skill };
  }
  function humanizePick(linesObj) {
    const items = [];
    for (let i = 1; i <= 8; i++) {
      const l = linesObj[i];
      if (l && l.pv && l.pv[0]) items.push({ i, l, sc: humScore(l) });
    }
    if (!items.length) return { lines: linesObj, human: null, engineBest: null, pickRank: 1, profile: null };
    items.sort((a, b) => b.sc - a.sc);
    const engineBest = items[0];
    const prof = humanizeProfile();
    const bestSc = engineBest.sc;
    const weights = items.map((x) => Math.exp(Math.min(20, (x.sc - bestSc) / prof.temp)));
    for (let k = 0; k < weights.length; k++) {
      if (k === 0) weights[k] *= 1 + prof.pBest * 3;
      else if (k === 1) weights[k] *= 1 + prof.pSecond * 2.5;
      else if (k === 2) weights[k] *= 1 + prof.pThird * 2;
      else weights[k] *= 0.3 + prof.pMiss * 3.2;
    }
    let pick = items[0];
    if (Math.random() < prof.pMiss * 0.95 && items.length >= 4) {
      pick = items[2 + ((Math.random() * (items.length - 2)) | 0)];
    } else {
      const sum = weights.reduce((a, b) => a + b, 0) || 1;
      let r = Math.random() * sum;
      for (let k = 0; k < items.length; k++) {
        r -= weights[k];
        if (r <= 0) { pick = items[k]; break; }
      }
    }
    const out = {};
    out[1] = pick.l;
    let slot = 2;
    if (S.humanizeShowEngine && pick !== engineBest) { out[2] = engineBest.l; slot = 3; }
    for (const it of items) {
      if (it === pick) continue;
      if (S.humanizeShowEngine && it === engineBest) continue;
      if (slot > 7) break;
      out[slot++] = it.l;
    }
    return { lines: out, human: pick.l, engineBest: engineBest.l, pickRank: items.indexOf(pick) + 1, profile: prof };
  }
  function applyHumanize(linesObj) {
    if (!S.humanize) {
      run.humanMove = linesObj[1] && linesObj[1].pv ? linesObj[1].pv[0] : null;
      run.engineBestMove = run.humanMove;
      run.humanRank = 1;
      run.humanProfile = null;
      // still allow gambit to reshape when humanize is off
      return applyGambit(linesObj);
    }
    const res = humanizePick(linesObj);
    run.humanMove = res.human && res.human.pv ? res.human.pv[0] : null;
    run.engineBestMove = res.engineBest && res.engineBest.pv ? res.engineBest.pv[0] : null;
    run.humanRank = res.pickRank || 1;
    run.humanProfile = res.profile;
    // Gambit can further bias the humanized lines early
    return applyGambit(res.lines);
  }

  // ───────────────────────── Gambit mode ─────────────────────────
  // Early: prefer sharp / sacrificial lines with initiative.
  // If eval tanks or material is gone with no compensation → fallback to normal engine play.
  // If gambit is working → keep converting sharp.
  function materialBalance(fen) {
    const st = parseFen(fen);
    if (!st) return 0;
    let bal = 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const c = st.g[y][x];
      if (!c) continue;
      const v = PVAL[c.toLowerCase()] || 0;
      bal += c === c.toUpperCase() ? v : -v;
    }
    return bal;
  }
  function lineCp(l) {
    if (!l) return null;
    if (l.mate != null) return l.mate > 0 ? 10000 - l.mate * 100 : -10000 - Math.abs(l.mate) * 100;
    return l.cp == null ? null : l.cp;
  }
  function gambitResetIfNewGame(fen) {
    if (!fen) return;
    if (fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')) {
      run.gambitPhase = S.gambit ? 'active' : 'off';
      run.gambitStartCp = null;
      run.gambitPly = 0;
    }
  }
  function updateGambitState(linesObj, fen) {
    if (!S.gambit) { run.gambitPhase = 'off'; return; }
    const best = linesObj && linesObj[1];
    const cp = lineCp(best);
    const ply = (moveHistUci && moveHistUci.length) || 0;
    run.gambitPly = ply;
    const maxPly = Math.max(8, Math.min(30, S.gambitMaxPly | 0 || 16));
    if (run.gambitPhase === 'off' || run.gambitPhase == null) run.gambitPhase = 'active';
    if (run.gambitStartCp == null && cp != null) run.gambitStartCp = cp;

    // Fail: hard eval drop or deep material hole without compensation
    if (run.gambitPhase === 'active' || run.gambitPhase === 'convert') {
      const start = run.gambitStartCp == null ? 0 : run.gambitStartCp;
      const drop = (cp != null) ? (start - cp) : 0; // positive = we got worse (STM POV flipped already in engine)
      // cp is white POV in this client after turn flip — use absolute for our side later; use raw engine STM from line
      const stmCp = best && best.cp != null ? best.cp : (best && best.mate != null ? (best.mate > 0 ? 500 : -500) : 0);
      // After engine.onLine, cp is already white's POV. Our side is run.turn when we search.
      const ourCp = (run.turn === 'b') ? -(cp == null ? 0 : cp) : (cp == null ? 0 : cp);
      const ourStart = (run.turn === 'b') ? -(start) : start;
      // Simpler fail checks using multipv best relative to start of gambit
      const relDrop = (cp != null && run.gambitStartCp != null) ? (run.gambitStartCp - cp) : 0;
      // If white to move at search time, positive cp is good for white. Track drop from gambitStartCp.
      if (relDrop >= 180 || (cp != null && Math.abs(cp) >= 10000 && ((run.gambitStartCp || 0) - cp) > 0)) {
        run.gambitPhase = 'fallback';
      } else if (ply >= maxPly) {
        // Leave forcing mode after early game; if still ok, convert; else fallback
        run.gambitPhase = (cp != null && cp >= -80) ? 'convert' : 'fallback';
      } else if (cp != null && cp >= 40 && ply >= 6) {
        run.gambitPhase = 'convert';
      }
    }
  }
  function gambitScoreLine(l, fen, aggression) {
    if (!l || !l.pv || !l.pv[0]) return -1e12;
    let sc = lineCp(l);
    if (sc == null) sc = -200;
    // Prefer short-term material gift with initiative (negative gain early in PV)
    let sacBonus = 0;
    try {
      const mat = pvMaterialGain(fen, l.pv, 4);
      if (mat) {
        // gain is for side that moved along PV from fen — we want intentional sacs: negative gain
        if (mat.gain <= -1) sacBonus += 35 + Math.min(60, (-mat.gain) * 12);
        if (mat.gain <= -2) sacBonus += 25;
        // pure hanging with no play is bad — if deep eval is terrible, punish
        if (sc < -150 && mat.gain < 0) sacBonus -= 80;
      }
    } catch (_) {}
    // Prefer more active / forcing: longer PV and checks-ish (heuristic: queen/knight advances)
    const mv = l.pv[0];
    let activity = 0;
    if (/[c-f][3-6]/.test(mv.slice(2, 4))) activity += 8;
    if (mv[4]) activity += 15; // promotion
    // Aggression scales how much we boost sac lines vs pure eval
    const t = Math.max(0, Math.min(1, (aggression | 0) / 100));
    return sc + (sacBonus + activity) * (0.35 + t * 0.9);
  }
  function applyGambit(linesObj) {
    if (!S.gambit) {
      if (run.gambitPhase !== 'off') run.gambitPhase = 'off';
      return linesObj;
    }
    gambitResetIfNewGame(run.fen);
    updateGambitState(linesObj, run.fen);
    // Only reshape while active or converting; fallback = pure engine order
    if (run.gambitPhase === 'fallback' || run.gambitPhase === 'off') return linesObj;

    const items = [];
    for (let i = 1; i <= 8; i++) {
      const l = linesObj[i];
      if (l && l.pv && l.pv[0]) items.push({ i, l, gsc: gambitScoreLine(l, run.fen, S.gambitAggression) });
    }
    if (items.length < 2) return linesObj;
    items.sort((a, b) => b.gsc - a.gsc);
    const out = {};
    items.forEach((it, idx) => { out[idx + 1] = it.l; });
    // Keep human/autoplay pick in sync with gambit choice when humanize off
    if (!S.humanize && out[1] && out[1].pv) {
      run.humanMove = out[1].pv[0];
      run.engineBestMove = (linesObj[1] && linesObj[1].pv) ? linesObj[1].pv[0] : out[1].pv[0];
    }
    return out;
  }


  const engine = {
    testMs: 0, testSeq: 0, testAt: 0, active: null, useCustom: true, fails: 0, note: '',
    worker: null, ready: false, loading: false, state: 'idle', queued: null, turn: 'w', name: '', opts: {}, urls: [],
    mem: null, gen: 0, startedAt: 0, stopAt: 0, infoAt: 0, idleAt: Date.now(), nextStart: 0, restarts: 0, hashSent: null, timeout: 45000,
    get busy() { return this.state !== 'idle'; },
    async start() {
      this.kill();
      const token = ++this.gen;
      const spec = engineSpec();
      this.loading = true; this.startedAt = Date.now(); this.timeout = spec.timeout || 45000;
      run.status = 'loading engine…';
      try {
        const key = spec.js[0] + '|' + (spec.wasm[0] || '');
        if (!this.mem || this.mem.key !== key) {
          const prog = (what) => (f) => { run.status = `downloading ${what}… ${Math.round(f * 100)}%`; };
          const js = await fetchAny(spec.js, prog('engine'), isJs(spec.minJs));
          let wasm = null;
          if (spec.wasm.length) { try { wasm = await fetchAny(spec.wasm, prog('network'), isWasm(spec.minWasm)); } catch (e) { if (!spec.optionalWasm) throw e; } }
          this.mem = { key, js, wasm };
        }
        if (token !== this.gen) return;
        const jsUrl = URL.createObjectURL(new Blob([this.mem.js], { type: 'text/javascript' }));
        this.urls = [jsUrl];
        let target = jsUrl;
        if (this.mem.wasm) {   // the engine reads the location of its .wasm from the worker URL fragment
          const wUrl = URL.createObjectURL(new Blob([this.mem.wasm], { type: 'application/wasm' }));
          this.urls.push(wUrl);
          target = jsUrl + '#' + encodeURIComponent(wUrl);
        }
        const w = new Worker(target);
        w.onmessage = (e) => { if (w === this.worker) this.onLine(String(e.data)); };
        w.onerror = (e) => { if (w === this.worker) this.fail('engine error: ' + (e.message || 'worker failed')); };
        this.worker = w;
        this.loading = false; this.startedAt = Date.now();
        run.status = 'starting engine…';
        this.post('uci');
      } catch (err) {
        if (token === this.gen) this.fail('engine failed: ' + err.message);
      }
    },
    post(cmd) { if (this.worker) this.worker.postMessage(cmd); },
    kill() {
      if (this.worker) { try { this.worker.terminate(); } catch (_) { /* ignore */ } }
      for (const u of this.urls) URL.revokeObjectURL(u);
      this.urls = []; this.worker = null; this.ready = false; this.state = 'idle'; this.queued = null; this.loading = false; this.hashSent = null; this.opts = {};
    },
    fail(msg) {
      this.kill();
      this.restarts++; this.fails++;
      if (this.fails >= 2) {   // the same engine failed twice in a row: move down the chain instead of retrying forever
        if (S.engineUrl && this.useCustom !== false) { this.useCustom = false; this.note = 'custom engine failed, using built-in'; this.fails = 0; this.mem = null; }
        else { const next = ENGINE_CHAIN[ENGINE_CHAIN.indexOf(this.active || S.engineKind) + 1]; if (next) { this.note = `${this.active || S.engineKind} failed, using ${next}`; this.active = next; this.fails = 0; this.mem = null; } }
      }
      this.nextStart = Date.now() + Math.min(15000, 1000 * 2 ** Math.min(this.restarts, 4));
      run.status = msg + ' – restarting'; run.key = ''; run.version++;
    },
    halt() {
      this.queued = null;
      if (this.state === 'searching') { this.state = 'stopping'; this.stopAt = Date.now(); this.post('stop'); }
    },
    request(fen) {
      if (!this.ready) return;
      run.status = 'thinking…';
      if (this.state === 'idle') { this.begin(fen); return; }
      this.queued = fen;
      if (this.state === 'searching') { this.state = 'stopping'; this.stopAt = Date.now(); this.post('stop'); }
    },
    begin(fen) {
      this.turn = fen.split(' ')[1] || 'w';
      const hash = this.opts.Hash ? clamp(S.hash, this.opts.Hash.min, Math.min(this.opts.Hash.max, 1024)) : null;
      if (hash != null && this.hashSent !== hash) { this.post('setoption name Hash value ' + hash); this.hashSent = hash; }
      let mpv = isMaiaKind(S.engineKind) ? Math.max(3, Math.min(5, S.multiPv | 0)) : S.multiPv;
      if (S.humanize) mpv = Math.max(mpv | 0, 3);
      if (S.gambit) mpv = Math.max(mpv | 0, 3);
      this.post('setoption name MultiPV value ' + mpv);
      if (S.humanize && S.humanizeLimitEngine !== false) {
        const prof = humanizeProfile();
        const le = clamp(prof.limitElo || 1500, 1320, 2800);
        const sk = prof.skill != null ? prof.skill : 10;
        try {
          if (this.opts.UCI_LimitStrength) this.post('setoption name UCI_LimitStrength value true');
          if (this.opts.UCI_Elo) this.post('setoption name UCI_Elo value ' + le);
          if (this.opts['Skill Level']) this.post('setoption name Skill Level value ' + clamp(sk, 0, 20));
        } catch (_) {}
      } else {
        try {
          if (this.opts.UCI_LimitStrength) this.post('setoption name UCI_LimitStrength value false');
          if (this.opts['Skill Level']) this.post('setoption name Skill Level value 20');
        } catch (_) {}
      }
      let depth = S.depth, mt = S.movetime;
      if (S.humanize) {
        const elo = +(S.humanizeElo) || 1500;
        const a = S.humanizeAccuracy | 0;
        // Low Elo must not search deep — depth 27 + 950 Elo was still crushing
        if (elo <= 1000) depth = Math.min(depth, 6);
        else if (elo <= 1200) depth = Math.min(depth, 7);
        else if (elo <= 1400) depth = Math.min(depth, 9);
        else if (elo <= 1600) depth = Math.min(depth, 11);
        else depth = Math.min(depth, a >= 85 ? 14 : a >= 70 ? 11 : 9);
        if (mt > 0) mt = Math.min(mt, elo <= 1200 ? 200 : elo <= 1500 ? 350 : 600);
      }
      this.post('position fen ' + fen);
      this.post(S.infinite ? 'go infinite' : mt > 0 ? 'go movetime ' + mt : 'go depth ' + depth);
      this.state = 'searching'; this.infoAt = Date.now();
    },
    watch() {
      const now = Date.now();
      if (!this.worker) { if (!this.loading && now >= this.nextStart) this.start(); return; }
      if (!this.ready && now - this.startedAt > this.timeout) this.fail('engine did not start');
      else if (this.state === 'stopping' && now - this.stopAt > 2500) this.fail('engine hung');
      else if (this.state === 'searching' && now - this.infoAt > Math.max(20000, S.movetime * 4)) this.fail('engine went silent');
    },
    onLine(line) {
      if (line.startsWith('id name ')) { this.name = line.slice(8); return; }
      if (line.startsWith('option name ')) {
        const m = /^option name (.+?) type (\w+)(?: default (\S*))?(?: min (-?\d+))?(?: max (-?\d+))?/.exec(line);
        if (m) this.opts[m[1]] = { type: m[2], min: m[4] != null ? +m[4] : 0, max: m[5] != null ? +m[5] : 0 };
        return;
      }
      if (line === 'uciok') { if (this.opts.UCI_ShowWDL) this.post('setoption name UCI_ShowWDL value true'); this.post('isready'); return; }
      if (line === 'readyok') {   // trust the engine only after it plays a legal-looking move on a quick search
        if (this.state !== 'idle' || this.ready) return;
        this.state = 'testing'; this.testAt = Date.now(); run.status = 'self-test…';
        this.post('setoption name MultiPV value 1'); this.post('position startpos'); this.post('go depth 8');
        return;
      }
      if (line.startsWith('bestmove') && this.state === 'testing') {
        if (/^bestmove [a-h][1-8][a-h][1-8]/.test(line)) { this.state = 'idle'; this.ready = true; this.restarts = 0; this.fails = 0; this.idleAt = Date.now(); this.testMs = Date.now() - this.testAt; this.testSeq++; run.status = 'ready'; run.key = ''; }
        else this.fail('engine self-test failed');
        return;
      }
      if (line.startsWith('bestmove')) {
        if (this.state === 'idle') return;
        this.state = 'idle'; this.idleAt = Date.now();
        if (this.queued) { const f = this.queued; this.queued = null; this.begin(f); }
        else {
          let lines = Object.assign({}, run.raw);
          if (isMaiaKind(S.engineKind)) {
            lines = maiaPolicyReorder(lines);
          }
          run.rawLines = Object.assign({}, lines);
          lines = applyHumanize(lines);
          if (S.gambit && run.gambitPhase && run.gambitPhase !== 'off') {
            const gp = run.gambitPhase;
            run.status = 'Gambit · ' + (gp === 'active' ? 'forcing' : gp === 'convert' ? 'converting' : 'fallback');
          } else if (S.humanize) {
            const p = run.humanProfile;
            run.status = 'done';
          } else if (isMaiaKind(S.engineKind)) {
            run.status = 'Maia ' + maiaElo() + ' ready';
          } else {
            run.status = 'done';
          }
          if (S.afkMode && run.afkThrowing) run.status = (run.status || 'done') + ' · AFK throw';
          Object.assign(run.lines, lines);
          if (pendingRating && pendingRating.newKey === run.key && lines[1]) {
            const pr = pendingRating; pendingRating = null;
            try { finalizeRating(pr.prevFen, pr.newFen, pr.uci, pr.prevLines, lines[1]); } catch (_) {}
          }
          try { tryAutoplay(); } catch (_) {}
        }
        run.version++;
        return;
      }
      if (this.state !== 'searching' || !line.startsWith('info')) return;   // output of a superseded search is dropped here
      const depth = /\bdepth (\d+)/.exec(line);
      const score = /\bscore (cp|mate) (-?\d+)/.exec(line);
      const pv = / pv (.+)$/.exec(line);
      if (!depth || !score || !pv) return;
      this.infoAt = Date.now();
      const idx = +((/\bmultipv (\d+)/.exec(line) || [0, 1])[1]);
      let cp = null, mate = null, wdl = null;
      if (score[1] === 'cp') cp = +score[2]; else mate = +score[2];
      const w = /\bwdl (\d+) (\d+) (\d+)/.exec(line);
      if (w) wdl = [+w[1], +w[2], +w[3]];                  // permille, side to move's view
      if (this.turn === 'b') { if (cp != null) cp = -cp; if (mate != null) mate = -mate; if (wdl) wdl = [wdl[2], wdl[1], wdl[0]]; }   // white's point of view
      const ln = { depth: +depth[1], cp, mate, wdl, pv: pv[1].trim().split(/\s+/) };
      run.raw[idx] = ln;
      // Only committed lines are shown. A line is committed once it is deep enough, and its move may only be
      // replaced after the new move has led for two consecutive depths, so the arrows do not jump around.
      // Show ticks/arrows ASAP: publish from depth 4+, stabilize only after minDepth
      const early = 4;
      const need = S.infinite ? S.minDepth : Math.min(S.minDepth, S.depth);
      if (ln.depth >= early) {
        const cur = run.lines[idx];
        let c = run.cand[idx];
        if (!c || c.move !== ln.pv[0]) c = run.cand[idx] = { move: ln.pv[0], count: 1, depth: ln.depth };
        else if (ln.depth > c.depth) { c.count++; c.depth = ln.depth; }
        // First paint immediately; only require 2 stable depths once past minDepth
        const stable = ln.depth < need || !cur || cur.pv[0] === ln.pv[0] || c.count >= 2;
        if (stable) {
          run.lines[idx] = ln;
          run.raw[idx] = ln;
          if (idx === 1 && ln.depth >= 6 && pendingRating && pendingRating.newKey === run.key) {
            const pr = pendingRating; pendingRating = null;
            try { finalizeRating(pr.prevFen, pr.newFen, pr.uci, pr.prevLines, ln); } catch (_) {}
          }
        }
      }
      if (idx === 1) { run.depth = +depth[1]; const n = /\bnps (\d+)/.exec(line); if (n) run.nps = +n[1]; }
      run.version++;
    },
  };

  // ───────────────────────── reading the position ─────────────────────────
  function pageBoard() {
    try {
      return unsafeWindow.document.querySelector('wc-chess-board, chess-board')
        || yapBoardRoot(unsafeWindow.document);
    } catch (_) {
      return document.querySelector('wc-chess-board, chess-board') || yapBoardRoot(document);
    }
  }
  function yapBoardRoot(doc) {
    doc = doc || document;
    // Prefer the largest interactive board with a real FEN (skip lobby mini-boards)
    const cands = [...doc.querySelectorAll('[data-testid="board"], .board[data-fen], [data-fen][data-turn]')];
    let best = null, bestArea = 0, bestSq = 0;
    for (const el of cands) {
      const n = el.querySelectorAll('[data-square]').length;
      const r = el.getBoundingClientRect();
      const area = Math.max(0, r.width) * Math.max(0, r.height);
      if (n < 64 && !(el.getAttribute('data-fen') || '').includes('/')) continue;
      if (n > bestSq || (n === bestSq && area > bestArea)) {
        best = el; bestSq = n; bestArea = area;
      }
    }
    if (best) return best;
    // Fallback: container that holds 64 data-square cells
    const sq = doc.querySelectorAll('[data-square]');
    if (sq.length >= 64) {
      let el = sq[0].parentElement;
      for (let i = 0; i < 6 && el; i++) {
        if (el.querySelectorAll('[data-square]').length >= 64) return el;
        el = el.parentElement;
      }
      return sq[0].parentElement;
    }
    return null;
  }
  function isYapChess() {
    try {
      return /yapchess/i.test(location.hostname || '')
        || !!document.querySelector('[data-testid="board"][data-fen], .board[data-fen]');
    } catch (_) { return false; }
  }
  function yapMeta(b) {
    b = b || yapBoardRoot(document);
    if (!b) return null;
    const fen = (b.getAttribute('data-fen') || '').trim();
    const turn = (b.getAttribute('data-turn') || '').trim();
    const your = (b.getAttribute('data-your-color') || '').trim();
    const ori = (b.getAttribute('data-orientation') || '').trim();
    const status = (b.getAttribute('data-status') || '').trim();
    return { fen, turn, your, ori, status, el: b };
  }
  // YapChess uses data-orientation="b" (no chess.com "flipped" class)
  function boardFlipped(b) {
    if (!b) return false;
    // Sticky YapChess orientation for the current game (don't flip mid-move)
    if (isYapChess()) {
      const ym = yapMeta(b);
      syncYapSide(ym);
      const ori = run.yapOri || (ym && ym.ori) || '';
      if (ori === 'b' || ori === 'black') return true;
      if (ori === 'w' || ori === 'white') return false;
      // Fallback: if we know our color, black sits at bottom when we are black
      if (run.yapYour === 'b') return true;
      if (run.yapYour === 'w') return false;
    }
    if (b.classList && b.classList.contains('flipped')) return true;
    const ori = (b.getAttribute && b.getAttribute('data-orientation')) || '';
    if (ori === 'b' || ori === 'black') return true;
    try {
      const p = b.closest('[data-orientation]');
      if (p) {
        const o = p.getAttribute('data-orientation') || '';
        if (o === 'b' || o === 'black') return true;
      }
    } catch (_) {}
    return false;
  }
  function syncYapSide(ym) {
    if (!ym) return;
    // Reset sticky side on a fresh starting position
    if (ym.fen && ym.fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')) {
      run.yapYour = (ym.your === 'w' || ym.your === 'b') ? ym.your : null;
      run.yapOri = (ym.ori === 'w' || ym.ori === 'b') ? ym.ori : run.yapYour;
      return;
    }
    if ((ym.your === 'w' || ym.your === 'b') && !run.yapYour) run.yapYour = ym.your;
    if ((ym.your === 'w' || ym.your === 'b') && run.yapYour && ym.your !== run.yapYour) {
      // trust latest from site if it changes (new game without start fen)
      run.yapYour = ym.your;
    }
    if ((ym.ori === 'w' || ym.ori === 'b')) {
      if (!run.yapOri) run.yapOri = ym.ori;
      // only update ori if site explicitly changed it (new game)
      else if (ym.ori !== run.yapOri && ym.fen && ym.fen.startsWith('rnbqkbnr/pppppppp')) run.yapOri = ym.ori;
    }
    if (!run.yapOri && run.yapYour) run.yapOri = run.yapYour;
  }
  function yapMyTurn() {
    if (!isYapChess()) return true;
    const ym = yapMeta();
    if (!ym) return true;
    syncYapSide(ym);
    const me = run.yapYour || ym.your;
    const turn = ym.turn || (run.fen.split(' ')[1] || '');
    if (me && turn) return me === turn;
    return true;
  }
  function yapNormalizeFen(raw, turnHint) {
    if (!raw || !String(raw).includes('/')) return null;
    const parts = String(raw).trim().split(/\s+/);
    // placement must have 8 ranks
    if (!parts[0] || parts[0].split('/').length !== 8) return null;
    // placement only
    if (parts.length === 1) {
      const t = (turnHint === 'w' || turnHint === 'b') ? turnHint : 'w';
      return parts[0] + ' ' + t + ' - - 0 1';
    }
    if (turnHint === 'w' || turnHint === 'b') parts[1] = turnHint;
    // fix garbage turn
    if (parts[1] !== 'w' && parts[1] !== 'b') parts[1] = (turnHint === 'b' ? 'b' : 'w');
    if (parts.length === 2) parts.push('-', '-', '0', '1');
    else if (parts.length === 3) parts.push('-', '0', '1');
    else if (parts.length === 4) parts.push('0', '1');
    else if (parts.length === 5) parts.push('1');
    // basic placement sanity: must have 8 ranks
    if (parts[0].split('/').length !== 8) return null;
    return parts.slice(0, 6).join(' ');
  }
  const domBoard = () => document.querySelector('wc-chess-board, chess-board') || yapBoardRoot(document);

  function fenFromGameObject() {
    try {
      const b = pageBoard();
      const g = b && b.game;
      if (g && typeof g.getFEN === 'function') return g.getFEN();
    } catch (_) { /* not exposed */ }
    return null;
  }

  function turnFromDom(b, grid) {
    if (S.sideMode === 'w' || S.sideMode === 'b') return S.sideMode;
    // 1) the side that just moved owns the piece standing on a highlighted square
    for (const hl of b.querySelectorAll('.highlight')) {
      const m = /square-(\d)(\d)/.exec(hl.className);
      if (!m) continue;
      const piece = grid[8 - +m[2]][+m[1] - 1];
      if (piece) return piece === piece.toUpperCase() ? 'b' : 'w';
    }
    // 2) half-move counter in the move list
    let ply = 0;
    document.querySelectorAll('[data-ply]').forEach((n) => { ply = Math.max(ply, +n.getAttribute('data-ply') || 0); });
    return ply % 2 === 0 ? 'w' : 'b';
  }

  const domMemo = { cast: 'KQkq' };
  // En passant target from the last-move highlight: a pawn that just moved two squares.
  function enPassantFromHighlights(b, grid) {
    const sq = [];
    for (const hl of b.querySelectorAll('.highlight')) { const m = /square-(\d)(\d)/.exec(hl.className); if (m) sq.push([+m[1], +m[2]]); }
    if (sq.length !== 2 || sq[0][0] !== sq[1][0] || Math.abs(sq[0][1] - sq[1][1]) !== 2) return '-';
    const p0 = grid[8 - sq[0][1]][sq[0][0] - 1], p1 = grid[8 - sq[1][1]][sq[1][0] - 1];
    if (!!p0 === !!p1) return '-';
    const piece = p0 || p1, to = p0 ? sq[0] : sq[1];
    if (!((piece === 'P' && to[1] === 4) || (piece === 'p' && to[1] === 5))) return '-';
    return String.fromCharCode(96 + to[0]) + (to[1] === 4 ? 3 : 6);
  }

  function fenFromDom() {
    const b = domBoard();
    if (!b) return null;
    // YapChess: site FEN only (DOM piece rebuild mislabels knights/etc.)
    if (isYapChess()) {
      const meta = yapMeta(b);
      return meta ? yapNormalizeFen(meta.fen, meta.turn) : null;
    }
    // Generic data-square boards (non-Yap) — only accept strict 2-char codes like wp/bn
    const yapSquares = b.querySelectorAll('[data-square]');
    if (yapSquares.length >= 32) {
      const grid = Array.from({ length: 8 }, () => Array(8).fill(''));
      let count = 0;
      yapSquares.forEach((el) => {
        const sq = el.getAttribute('data-square') || '';
        if (!/^[a-h][1-8]$/.test(sq)) return;
        const file = sq.charCodeAt(0) - 97, rank = +sq[1];
        let piece = (el.getAttribute('data-piece') || '').trim();
        if (!piece) {
          const m = /\b([wb])([pnbrqk])\b/i.exec(el.className || '');
          if (m) piece = m[1].toLowerCase() + m[2].toLowerCase();
        }
        // strict chess.js codes only (wp, bn, …) — never "wknight" → fake king
        piece = piece.toLowerCase();
        if (!/^[wb][pnbrqk]$/.test(piece)) return;
        const color = piece[0], ty = piece[1];
        grid[8 - rank][file] = color === 'w' ? ty.toUpperCase() : ty;
        count++;
      });
      if (count >= 2) {
        const rows = grid.map((r) => {
          let out = '', gap = 0;
          for (const c of r) { if (!c) gap++; else { if (gap) out += gap; gap = 0; out += c; } }
          return out + (gap || '');
        });
        let turn = 'w';
        const mturn = (b.getAttribute && b.getAttribute('data-turn')) || '';
        if (mturn === 'w' || mturn === 'b') turn = mturn;
        else turn = turnFromDom(b, grid);
        let cast = '';
        if (grid[7][4] === 'K') { if (grid[7][7] === 'R') cast += 'K'; if (grid[7][0] === 'R') cast += 'Q'; }
        if (grid[0][4] === 'k') { if (grid[0][7] === 'r') cast += 'k'; if (grid[0][0] === 'r') cast += 'q'; }
        cast = cast || '-';
        return `${rows.join('/')} ${turn} ${cast} - 0 1`;
      }
    }
    const grid = Array.from({ length: 8 }, () => Array(8).fill(''));
    let count = 0;
    b.querySelectorAll('.piece').forEach((p) => {
      const sq = /square-(\d)(\d)/.exec(p.className);
      const ty = /\b([wb])([pnbrqk])\b/.exec(p.className);
      if (!sq || !ty) return;
      grid[8 - +sq[2]][+sq[1] - 1] = ty[1] === 'w' ? ty[2].toUpperCase() : ty[2];
      count++;
    });
    if (count < 2) return null;
    const rows = grid.map((r) => {
      let out = '', gap = 0;
      for (const c of r) { if (!c) gap++; else { if (gap) out += gap; gap = 0; out += c; } }
      return out + (gap || '');
    });
    // Castling rights are inferred from home squares, and remembered so a rook that left and came back stays lost.
    const startRows = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
    if (rows.join('/') === startRows) domMemo.cast = 'KQkq';
    let cast = '';
    if (grid[7][4] === 'K') { if (grid[7][7] === 'R') cast += 'K'; if (grid[7][0] === 'R') cast += 'Q'; }
    if (grid[0][4] === 'k') { if (grid[0][7] === 'r') cast += 'k'; if (grid[0][0] === 'r') cast += 'q'; }
    cast = [...'KQkq'].filter((c) => cast.includes(c) && domMemo.cast.includes(c)).join('');
    domMemo.cast = cast || '';
    return `${rows.join('/')} ${turnFromDom(b, grid)} ${cast || '-'} ${enPassantFromHighlights(b, grid)} 0 1`;
  }

  function readFen() {
    // YapChess: ONLY trust site FEN — never rebuild from DOM pieces (misreads types)
    try {
      if (isYapChess()) {
        const ym = yapMeta();
        if (ym) {
          const f = yapNormalizeFen(ym.fen, ym.turn);
          if (f) return f;
        }
        return null; // wait until board publishes data-fen
      }
    } catch (_) {}

    const fen = fenFromGameObject();
    if (fen) {
      if (S.sideMode === 'w' || S.sideMode === 'b') { const p = fen.split(' '); p[1] = S.sideMode; return p.join(' '); }
      return fen;
    }
    return fenFromDom();
  }



  // ───────────────────────── autoplay (best move, delayed) + AFK ─────────────────────────
  let autoplayTimer = 0;
  function squareEl(fileRank) {
    const s = fileRank;
    if (!s || !/^[a-h][1-8]$/.test(s)) return null;
    // chess.com uses square-52 (file a=1..h=8, rank 1..8)
    const file = s.charCodeAt(0) - 96, rank = +s[1];
    const cn = 'square-' + file + rank;
    const board = document.querySelector('wc-chess-board, chess-board, .board, cg-board') || yapBoardRoot(document);
    const root = board || document;
    // Prefer actual piece on from-square (chess.com clicks the piece node)
    const piece = root.querySelector('.piece.' + cn)
      || document.querySelector('.piece.' + cn)
      || root.querySelector(`[class*="piece"][class*="${cn}"]`);
    if (piece) return piece;
    return root.querySelector(`[data-square="${s}"]`)
      || document.querySelector(`[data-testid="square-${s}"]`)
      || root.querySelector('.' + cn)
      || document.querySelector('.' + cn)
      || root.querySelector(`.square-${s}`)
      || root.querySelector(`[cgKey="${s}"]`)
      || document.querySelector(`[data-square="${s}"]`);
  }

  function targetSquareEl(fileRank) {
    const s = fileRank;
    if (!s || !/^[a-h][1-8]$/.test(s)) return null;
    const file = s.charCodeAt(0) - 96, rank = +s[1];
    const cn = 'square-' + file + rank;
    const board = document.querySelector('wc-chess-board, chess-board, .board, cg-board') || yapBoardRoot(document);
    const root = board || document;
    // Destination: prefer empty square / highlight / data-square, not an enemy piece only
    return root.querySelector(`[data-square="${s}"]`)
      || document.querySelector(`[data-testid="square-${s}"]`)
      || root.querySelector('.' + cn)
      || document.querySelector('.' + cn)
      || root.querySelector(`[cgKey="${s}"]`)
      || root.querySelector('.piece.' + cn)
      || document.querySelector('.piece.' + cn)
      || document.querySelector(`[data-square="${s}"]`);
  }

  function firePointer(el, type) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const common = { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window };
    try {
      el.dispatchEvent(new PointerEvent(type, {
        ...common, pointerId: 1, pointerType: 'mouse', isPrimary: true,
        buttons: (type === 'pointerdown' || type === 'mousedown') ? 1 : 0,
        button: 0,
      }));
    } catch (_) {}
    try {
      const map = { pointerdown: 'mousedown', pointerup: 'mouseup', pointermove: 'mousemove', click: 'click' };
      const mt = map[type] || type;
      el.dispatchEvent(new MouseEvent(mt, { ...common, buttons: mt === 'mousedown' ? 1 : 0, button: 0 }));
    } catch (_) {}
    if (type === 'click') {
      try { el.click(); } catch (_) {}
    }
  }

  function detectBottomColor() {
    // Infer which color sits at the bottom of the board (usually "my" side)
    try {
      if (isYapChess()) {
        const ym = yapMeta();
        if (ym && (ym.your === 'w' || ym.your === 'b')) return ym.your;
        if (ym && (ym.ori === 'w' || ym.ori === 'b')) return ym.ori;
      }
      const b = domBoard();
      if (!b) return null;
      if (boardFlipped(b)) return 'b';
      // chess.com: board has class flipped when black at bottom
      if (b.classList && b.classList.contains('flipped')) return 'b';
      // Sample a piece near bottom of board rect
      const rect = b.getBoundingClientRect();
      const pieces = b.querySelectorAll('.piece, [data-piece]');
      let best = null, bestY = -1;
      pieces.forEach((p) => {
        const r = p.getBoundingClientRect();
        if (r.top > bestY) { bestY = r.top; best = p; }
      });
      if (best) {
        const cls = (best.className || '') + ' ' + (best.getAttribute('data-piece') || '');
        if (/\bb[pnbrqk]\b/i.test(cls) || /data-piece="b/i.test(cls) || /\bbp\b|\bbn\b|\bbb\b|\bbr\b|\bbq\b|\bbk\b/.test(cls)) return 'b';
        if (/\bw[pnbrqk]\b/i.test(cls) || /data-piece="w/i.test(cls)) return 'w';
      }
      return 'w';
    } catch (_) { return null; }
  }
  let autoplayBusy = false, autoplayLastMv = '', autoplayLastAt = 0;
  let afkStartTimer = 0, afkLastStartAt = 0, afkSeenStart = false;

  function pickAfkMove(linesObj) {
    // When throwing a game, prefer weaker multipv lines so we actually lose some
    const items = [];
    for (let i = 1; i <= 8; i++) {
      const l = linesObj && linesObj[i];
      if (l && l.pv && l.pv[0]) items.push(l);
    }
    if (!items.length) return null;
    const strength = Math.max(5, Math.min(95, S.afkThrowStrength | 0 || 40)) / 100;
    // Low strength → bias toward worse ranks
    if (Math.random() > strength && items.length >= 3) {
      const idx = 2 + ((Math.random() * Math.min(4, items.length - 2)) | 0);
      return items[Math.min(idx, items.length - 1)].pv[0];
    }
    if (Math.random() > strength * 0.7 && items.length >= 2) return items[1].pv[0];
    return items[0].pv[0];
  }

  function isOurTurn(st) {
    if (!st) return false;
    if (S.sideMode === 'w') return st.turn === 'w';
    if (S.sideMode === 'b') return st.turn === 'b';
    // auto: only move for the color sitting at the bottom of the board
    const mine = detectBottomColor();
    if (mine === 'w' || mine === 'b') return st.turn === mine;
    return true;
  }

  function clickNewGameButton() {
    const texts = ['new game', 'play', 'play again', 'rematch', 'new 1', 'new 3', 'new 5', 'new 10'];
    const nodes = Array.from(document.querySelectorAll('button, a, [role="button"], .cc-button-component, [data-cy]'));
    for (const el of nodes) {
      const t = ((el.textContent || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('data-cy') || '')).toLowerCase().replace(/\s+/g, ' ').trim();
      if (!t) continue;
      if (texts.some((x) => t === x || t.includes(x))) {
        try { el.click(); return true; } catch (_) {}
      }
    }
    // chess.com play-again / game-over modal
    const sel = [
      '[data-cy="new-game-button"]',
      '[data-cy="play-again-button"]',
      '[data-cy="rematch-button"]',
      'button[aria-label*="New Game" i]',
      'button[aria-label*="Play" i]',
    ];
    for (const s of sel) {
      try {
        const el = document.querySelector(s);
        if (el) { el.click(); return true; }
      } catch (_) {}
    }
    return false;
  }

  function tryAfkAutoStart() {
    if (!S.autoplay || !S.afkMode || S.afkAutoStart === false) return;
    if (Date.now() - afkLastStartAt < 8000) return;
    // Game likely over: modal / result text / no board moves possible
    const body = (document.body && document.body.innerText || '').toLowerCase();
    const over = /game over|you won|you lost|draw|checkmate|stalemate|abort|resign|time out|timeout/.test(body)
      || !!document.querySelector('.game-over-modal, .modal-game-over, [class*="game-over"], [class*="GameOver"]');
    const startFen = run.fen && run.fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR');
    if (!over && !startFen) return;
    clearTimeout(afkStartTimer);
    afkStartTimer = setTimeout(() => {
      if (!S.autoplay || !S.afkMode) return;
      if (clickNewGameButton()) {
        afkLastStartAt = Date.now();
        // Roll whether the next game is a throw
        const rate = Math.max(0, Math.min(100, S.afkLoseRate | 0)) / 100;
        run.afkThrowing = Math.random() < rate;
        run.afkGameId = (run.afkGameId || 0) + 1;
        run.gambitPhase = S.gambit ? 'active' : 'off';
        run.gambitStartCp = null;
        try { toast(run.afkThrowing ? 'AFK · next game: intentional throw' : 'AFK · next game: play to win'); } catch (_) {}
      }
    }, Math.max(800, S.afkStartDelay | 0 || 2500));
  }

  function tryAutoplay() {
    if (!S.autoplay || !S.enabled || S.killSwitch) return;
    if (autoplayBusy) {
      // Safety: never stay locked more than 6s
      if (Date.now() - autoplayLastAt > 6000) autoplayBusy = false;
      else return;
    }
    try { tryAfkAutoStart(); } catch (_) {}
    try { maybeAdaptElo(); } catch (_) {}

    // YapChess: only move when it is actually your turn
    if (isYapChess()) {
      const ym = yapMeta();
      if (!ym || !ym.fen) return;
      if (ym.status && /over|end|resign|mate|draw|abort/i.test(ym.status)) return;
      syncYapSide(ym);
      if (!yapMyTurn()) return;
    }

    let mv = null;
    if (S.afkMode && run.afkThrowing) {
      mv = pickAfkMove(run.lines) || pickAfkMove(run.raw);
    }
    if (!mv) {
      try { mv = bookMoveIfAny(); } catch (_) {}
    }
    if (!mv) {
      mv = (S.humanize && run.humanMove)
        || (S.gambit && run.humanMove)
        || (run.lines[1] && run.lines[1].pv && run.lines[1].pv[0]);
    }
    if (mv && stealthShouldDowngrade() && run.lines[2] && run.lines[2].pv && run.lines[2].pv[0]) {
      if (Math.random() < 0.55) mv = run.lines[2].pv[0];
      else if (run.lines[3] && run.lines[3].pv && run.lines[3].pv[0] && Math.random() < 0.35) mv = run.lines[3].pv[0];
    }
    if (!mv || !/^[a-h][1-8][a-h][1-8]/.test(mv)) return;
    const st = parseFen(run.fen);
    if (!st) return;
    if (!isOurTurn(st)) return;
    if (isYapChess() && !yapMyTurn()) return;
    // Avoid replaying the same move in a tight loop
    if (mv === autoplayLastMv && Date.now() - autoplayLastAt < 1200) return;
    if (!run.lines[1] && !run.humanMove) return;

    clearTimeout(autoplayTimer);
    let delay = Math.max(120, S.autoplayDelay | 0);
    try {
      const sd = smartDelayMs(delay, mv, run.fen);
      if (sd < 0) return;
      delay = sd;
    } catch (_) {}
    const jitter = S.afkMode ? ((Math.random() * 350) | 0) : ((Math.random() * 80) | 0);
    autoplayTimer = setTimeout(() => {
      if (!S.autoplay || !S.enabled || S.killSwitch) return;
      if (autoplayBusy && Date.now() - autoplayLastAt < 5000) return;

      // Re-check turn right before clicking (opponent may have moved / clock flipped)
      try {
        if (isYapChess() && !yapMyTurn()) return;
        const fenNow = readFen();
        const stNow = fenNow && parseFen(fenNow);
        if (stNow && !isOurTurn(stNow)) return;
      } catch (_) {}

      let liveMv = mv;
      if (S.afkMode && run.afkThrowing) liveMv = pickAfkMove(run.lines) || mv;
      else liveMv = (S.humanize && run.humanMove) || (S.gambit && run.humanMove) || (run.lines[1] && run.lines[1].pv && run.lines[1].pv[0]) || mv;
      if (!liveMv || !/^[a-h][1-8][a-h][1-8]/.test(liveMv)) return;

      const from = liveMv.slice(0, 2), to = liveMv.slice(2, 4);
      const promo = liveMv.length > 4 ? liveMv[4].toLowerCase() : null;
      let a = squareEl(from);
      let b = targetSquareEl(to);
      if (!a || !b) {
        clearTimeout(autoplayTimer);
        autoplayTimer = setTimeout(() => { try { tryAutoplay(); } catch (_) {} }, 400);
        return;
      }

      autoplayBusy = true;
      autoplayLastMv = liveMv;
      autoplayLastAt = Date.now();
      // Hard unlock in case click path dies
      const unlock = () => { autoplayBusy = false; };
      const unlockTimer = setTimeout(unlock, 5000);

      try {
        // Select piece
        firePointer(a, 'pointerdown');
        firePointer(a, 'mousedown');
        firePointer(a, 'pointerup');
        firePointer(a, 'mouseup');
        firePointer(a, 'click');

        setTimeout(() => {
          try {
            b = targetSquareEl(to) || b;
            firePointer(b, 'pointerdown');
            firePointer(b, 'mousedown');
            firePointer(b, 'pointerup');
            firePointer(b, 'mouseup');
            firePointer(b, 'click');

            setTimeout(() => {
              try {
                // Promotion picker
                const sel = promo
                  ? `.promotion-piece.w${promo}, .promotion-piece.b${promo}, [data-piece="${promo}"], [class*="promotion"] .w${promo}, [class*="promotion"] .b${promo}`
                  : '.promotion-piece.wq, .promotion-piece.bq, [class*="promotion"] .wq, [class*="promotion"] .bq, .promotion-menu [data-piece="q"]';
                const el = document.querySelector(sel) || document.querySelector('.promotion-piece, [class*="promotion"] button, [class*="Promotion"] button');
                if (el) {
                  firePointer(el, 'pointerdown');
                  firePointer(el, 'click');
                  try { el.click(); } catch (_) {}
                }
              } catch (_) {}
              clearTimeout(unlockTimer);
              setTimeout(unlock, Math.max(300, delay));
            }, 70);
          } catch (_) {
            clearTimeout(unlockTimer);
            unlock();
          }
        }, 100);
      } catch (_) {
        clearTimeout(unlockTimer);
        unlock();
      }
    }, delay + jitter);
  }

  function requestAnalysis(force) {
    if (!S.enabled || !engine.ready || S.killSwitch) return;
    const fen = readFen();
    if (!fen) return;
    if (!fenSane(fen)) { run.status = 'position unreadable'; return; }
    const key = fen.split(' ').slice(0, 4).join(' ');
    if (!force && key === run.key) return;
    if (key !== run.key) run.retries = 0;
    if (fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')) {
      run.hist = [];   // a new game starts the eval history over
      run.gambitPhase = S.gambit ? 'active' : 'off';
      run.gambitStartCp = null;
      run.gambitPly = 0;
      run.yapYour = null;
      run.yapOri = null;
      try { const ym = yapMeta(); syncYapSide(ym); } catch (_) {}
      if (S.afkMode) {
        // only re-roll throw if we just returned to start (new game)
        if (!run._afkOnStart) {
          const rate = Math.max(0, Math.min(100, S.afkLoseRate | 0)) / 100;
          run.afkThrowing = Math.random() < rate;
          run.afkGameId = (run.afkGameId || 0) + 1;
          run._afkOnStart = true;
        }
      }
    } else {
      run._afkOnStart = false;
    }
    // Rate the move that just happened (prev analysis vs new fen)
    if (run.fen && run.fen !== fen) {
      if (S.moveRatings) {
        try { ratePlayedMove(run.fen, fen, run.lines); } catch (_) {}
      } else if (S.moveSounds) {
        try { sfx.playMove(); } catch (_) {}
      }
      try {
        if (!run.lastUci) run.lastUci = uciBetween(run.fen, fen) || '';
        noteMoveUci(run.fen, fen);
      } catch (_) {}
    }
    run.prevFen = run.fen;
    run.prevLines = Object.assign({}, run.lines);
    run.key = key; run.fen = fen; run.turn = fen.split(' ')[1] || 'w';
    run.lines = {}; run.raw = {}; run.cand = {}; run.depth = 0; run.nps = 0; run.version++;
    engine.request(fen);
  }

  // BEGIN-HELPERS
  const PVAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  function fenSane(fen) {   // one king each, no pawns on the back ranks, at most 16 pieces a side
    const st = parseFen(fen);
    if (!st) return false;
    let wk = 0, bk = 0, w = 0, bl = 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const c = st.g[y][x];
      if (!c) continue;
      if (c === 'K') wk++; else if (c === 'k') bk++;
      if (c === c.toUpperCase()) w++; else bl++;
      if ((c === 'P' || c === 'p') && (y === 0 || y === 7)) return false;
    }
    return wk === 1 && bk === 1 && w <= 16 && bl <= 16;
  }
  function parseFen(fen) {
    const parts = String(fen || '').split(' ');
    const g = (parts[0] || '').split('/').map((r) => { const row = []; for (const c of r) { if (/\d/.test(c)) for (let i = 0; i < +c; i++) row.push(''); else row.push(c); } return row; });
    if (g.length !== 8 || g.some((r) => r.length !== 8)) return null;
    return { g, turn: parts[1] || 'w' };
  }
  function material(g) {
    let s = 0;
    for (const r of g) for (const c of r) if (c) { const v = PVAL[c.toLowerCase()] || 0; s += c === c.toUpperCase() ? v : -v; }
    return s;   // white minus black, in pawns
  }
  function applyUci(st, mv) {
    if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(mv || '')) return false;
    const f = mv.charCodeAt(0) - 97, fr = 8 - +mv[1], t = mv.charCodeAt(2) - 97, tr = 8 - +mv[3];
    const p = st.g[fr][f];
    if (!p) return false;
    const low = p.toLowerCase();
    if (low === 'p' && f !== t && !st.g[tr][t]) st.g[fr][t] = '';                       // en passant capture
    if (low === 'k' && Math.abs(t - f) === 2) { const rf = t > f ? 7 : 0, rt = t > f ? 5 : 3; st.g[fr][rt] = st.g[fr][rf]; st.g[fr][rf] = ''; }   // castling rook
    st.g[tr][t] = mv[4] ? (p === p.toUpperCase() ? mv[4].toUpperCase() : mv[4]) : p;
    st.g[fr][f] = '';
    return true;
  }
  // Material change along a principal variation, from the side to move's point of view (in pawns).
  function pvMaterialGain(fen, pv, maxPlies) {
    const st = parseFen(fen);
    if (!st) return null;
    const before = material(st.g);
    let n = 0;
    for (let k = 0; k < pv.length; k++) {
      const mv = pv[k];
      if (!/^[a-h][1-8][a-h][1-8]/.test(mv)) break;
      if (k >= maxPlies && !st.g[8 - +mv[3]][mv.charCodeAt(2) - 97]) break;   // past the cut-off, keep going only through captures so an exchange is not left half-played
      if (!applyUci(st, mv)) break;
      n++;
    }
    if (!n) return null;
    return { gain: (material(st.g) - before) * (st.turn === 'w' ? 1 : -1), plies: n };
  }
  // END-HELPERS

  const fmtEval = (l) => (!l ? '—' : l.mate != null ? (l.mate > 0 ? '#' : '-#') + Math.abs(l.mate) : (l.cp >= 0 ? '+' : '') + (l.cp / 100).toFixed(2));
  const fmtMat = (n) => (n === 0 ? '=' : (n > 0 ? '+' : '−') + Math.abs(n));
  const statCache = new WeakMap();
  function lineStats(line) {
    if (!line) return null;
    const hit = statCache.get(line);
    if (hit && hit.fen === run.fen) return hit;
    const s = Object.assign({ fen: run.fen }, pvMaterialGain(run.fen, line.pv, 10) || { gain: 0, plies: 0 });
    statCache.set(line, s);
    return s;
  }


  // ───────────────────────── opening names (from CCC-style book, compact) ─────────────────────────
  const OPENINGS = {
    'e2e4': 'King\'s Pawn',
    'd2d4': 'Queen\'s Pawn',
    'c2c4': 'English Opening',
    'g1f3': 'Réti / Zukertort',
    'e2e4 e7e5': 'Open Game',
    'e2e4 e7e5 g1f3': 'Open Game',
    'e2e4 e7e5 g1f3 b8c6': 'Open Game',
    'e2e4 e7e5 g1f3 b8c6 f1b5': 'Ruy Lopez',
    'e2e4 e7e5 g1f3 b8c6 f1c4': 'Italian Game',
    'e2e4 e7e5 g1f3 b8c6 d2d4': 'Scotch Game',
    'e2e4 e7e5 g1f3 d7d6': 'Philidor Defence',
    'e2e4 e7e5 g1f3 g8f6': 'Petrov\'s Defence',
    'e2e4 e7e5 b1c3': 'Vienna Game',
    'e2e4 e7e5 f2f4': 'King\'s Gambit',
    'e2e4 c7c5': 'Sicilian Defence',
    'e2e4 c7c5 g1f3': 'Sicilian Defence',
    'e2e4 c7c5 g1f3 d7d6': 'Sicilian: Open',
    'e2e4 c7c5 g1f3 d7d6 d2d4': 'Sicilian: Open',
    'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4': 'Sicilian: Open',
    'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6': 'Najdorf Sicilian',
    'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6': 'Dragon Sicilian',
    'e2e4 c7c5 g1f3 e7e6': 'Sicilian: French / Taimanov setup',
    'e2e4 c7c5 g1f3 b8c6': 'Sicilian',
    'e2e4 c7c5 g1f3 b8c6 f1b5': 'Rossolimo Sicilian',
    'e2e4 c7c5 c2c3': 'Alapin Sicilian',
    'e2e4 c7c5 b1c3': 'Closed Sicilian',
    'e2e4 e7e6': 'French Defence',
    'e2e4 e7e6 d2d4 d7d5': 'French Defence',
    'e2e4 e7e6 d2d4 d7d5 e4e5': 'French: Advance',
    'e2e4 e7e6 d2d4 d7d5 b1c3 f8b4': 'French: Winawer',
    'e2e4 c7c6': 'Caro-Kann Defence',
    'e2e4 c7c6 d2d4 d7d5': 'Caro-Kann Defence',
    'e2e4 c7c6 d2d4 d7d5 e4e5': 'Caro-Kann: Advance',
    'e2e4 d7d5': 'Scandinavian Defence',
    'e2e4 d7d6': 'Pirc / Modern setup',
    'e2e4 g8f6': 'Alekhine Defence',
    'e2e4 g7g6': 'Modern Defence',
    'd2d4 d7d5': 'Queen\'s Gambit / Closed',
    'd2d4 d7d5 c2c4': 'Queen\'s Gambit',
    'd2d4 d7d5 c2c4 e7e6': 'Queen\'s Gambit Declined',
    'd2d4 d7d5 c2c4 c7c6': 'Slav Defence',
    'd2d4 d7d5 c2c4 d5c4': 'Queen\'s Gambit Accepted',
    'd2d4 g8f6': 'Indian Defence',
    'd2d4 g8f6 c2c4': 'Indian Defence',
    'd2d4 g8f6 c2c4 e7e6': 'Nimzo / Queen\'s Indian setup',
    'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4': 'Nimzo-Indian',
    'd2d4 g8f6 c2c4 g7g6': 'King\'s Indian / Gruenfeld setup',
    'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5': 'Grünfeld Defence',
    'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7': 'King\'s Indian Defence',
    'd2d4 f7f5': 'Dutch Defence',
    'c2c4 e7e5': 'English: Reversed Sicilian',
    'c2c4 c7c5': 'English: Symmetrical',
  };
  let moveHistUci = [];
  function openingName() {
    if (!S.showOpening) return '';
    if (!moveHistUci.length) return '';
    let best = '', key = '';
    for (let n = Math.min(moveHistUci.length, 12); n >= 1; n--) {
      key = moveHistUci.slice(0, n).join(' ');
      if (OPENINGS[key]) { best = OPENINGS[key]; break; }
    }
    return best;
  }
  function noteMoveUci(prevFen, fen) {
    // crude UCI from FEN delta is already in run.lastUci when rating; also try parse
    if (run.lastUci) {
      if (!moveHistUci.length || moveHistUci[moveHistUci.length - 1] !== run.lastUci) moveHistUci.push(run.lastUci);
    }
    if (moveHistUci.length > 40) moveHistUci = moveHistUci.slice(-40);
  }

  // ───────────────────────── overlays: arrows, labels, eval bar ─────────────────────────
  const overlay = svgEl('svg', { width: '100%', height: '100%' });
  const overlayHost = h('div', { style: 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483000' }, overlay);
  const barHost = h('div', { style: 'position:fixed;width:14px;pointer-events:none;z-index:2147483000;background:#1b1b1f;border-radius:7px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.2)' });
  const barWhite = h('div', { style: 'position:absolute;left:0;right:0;background:linear-gradient(#fff,#ddd);transition:height .5s cubic-bezier(.22,1,.36,1)' });
  const barLabel = h('div', { style: 'position:fixed;pointer-events:none;z-index:2147483000;font:700 11px system-ui,sans-serif;color:#fff;background:#14141ae6;border:1px solid rgba(255,255,255,.2);padding:2px 6px;border-radius:8px;transform:translateX(-50%);white-space:nowrap' });
  barHost.append(barWhite);

  const parseSquare = (s) => (s && /^[a-h][1-8]/.test(s) ? [s.charCodeAt(0) - 96, +s[1]] : null);
  function evalShare(line) {
    if (!line) return 0.5;
    if (line.mate != null) return line.mate > 0 ? 1 : 0;
    if (line.wdl) return (line.wdl[0] + line.wdl[1] / 2) / 1000;
    return 1 / (1 + Math.exp(-(line.cp || 0) / 250));
  }
  const setAttrs = (el, o) => { const c = el.__a || (el.__a = {}); for (const k in o) if (c[k] !== o[k]) { c[k] = o[k]; el.setAttribute(k, o[k]); } };
  const setCss = (el, k, v) => { const c = el.__c || (el.__c = {}); if (c[k] !== v) { c[k] = v; el.style[k] = v; } };
  const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)); };
  const lum = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 0; const n = parseInt(m[1], 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
  const gridPos = (sq, flipped) => [flipped ? 8 - sq[0] + 0.5 : sq[0] - 0.5, flipped ? sq[1] - 0.5 : 8 - sq[1] + 0.5];   // square centre in square units, display orientation

  // Persistent SVG elements per engine line. Positions are tweened in board-relative units, so
  // arrows glide between moves, fade in and out, and follow the board on scroll or resize without rebuilding the DOM.
  const gSq = svgEl('g'), gAr = svgEl('g'), gLb = svgEl('g');
  overlay.append(gSq, gAr, gLb);
  const arrows = [];
  for (let i = 7; i >= 1; i--) {
    const a = { fx: 0, fy: 0, tx: 0, ty: 0, alpha: 0, tAlpha: 0, flipped: null, text: '',
      sqF: svgEl('rect'), sqT: svgEl('rect'), cf: svgEl('path'), ct: svgEl('path'), cfh: svgEl('path'), cth: svgEl('path'), halo: svgEl('line'), dot: svgEl('circle'), line: svgEl('line'), head: svgEl('polygon'), lbR: svgEl('rect'), lbT: svgEl('text'), nbC: svgEl('circle'), nbT: svgEl('text') };
    setAttrs(a.nbT, { 'text-anchor': 'middle', 'font-weight': 800, 'font-family': 'system-ui,Segoe UI,sans-serif' });
    for (const el of [a.cf, a.ct, a.cfh, a.cth]) setAttrs(el, { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    setAttrs(a.cfh, { stroke: '#0b0b10' }); setAttrs(a.cth, { stroke: '#0b0b10' });
    setAttrs(a.line, { 'stroke-linecap': 'round' });
    setAttrs(a.halo, { 'stroke-linecap': 'round', stroke: '#0b0b10' });
    setAttrs(a.head, { 'stroke-linejoin': 'round' });
    setAttrs(a.lbR, { fill: '#14141a', 'stroke-width': 1.6 });
    setAttrs(a.lbT, { 'text-anchor': 'middle', 'font-weight': 700, fill: '#fff', 'font-family': 'system-ui,Segoe UI,sans-serif' });
    if (i === 1) a.sqT.style.animation = 'kcaPulse 1.7s ease-in-out infinite';
    gSq.append(a.sqF, a.sqT, a.cfh, a.cth, a.cf, a.ct); gAr.append(a.halo, a.line, a.head, a.dot); gLb.append(a.lbR, a.lbT, a.nbC, a.nbT);
    arrows[i] = a;
  }
  const hideArrow = (a) => { for (const el of [a.sqF, a.sqT, a.cf, a.ct, a.cfh, a.cth, a.halo, a.dot, a.line, a.head, a.lbR, a.lbT, a.nbC, a.nbT]) setAttrs(el, { display: 'none' }); };

  let dirty = true, lastTs = 0, lastSig = '';
  const renderOverlay = () => { dirty = true; };

  function drawOverlay(ts) {
    const dt = Math.min(100, ts - lastTs || 16); lastTs = ts;
    const b = domBoard();
    const hideArrows = !S.enabled || S.killSwitch || (S.streamerMode && S.streamHideArrows) || !S.arrows;
    if (!b || !S.enabled || S.killSwitch) {
      if (lastSig !== 'off') { lastSig = 'off'; setCss(overlayHost, 'display', 'none'); setCss(barHost, 'display', 'none'); setCss(barLabel, 'display', 'none'); for (let i = 1; i <= 7; i++) { if (arrows[i]) { arrows[i].alpha = 0; hideArrow(arrows[i]); } } }
      return;
    }
    const rect = b.getBoundingClientRect();
    const flipped = boardFlipped(b);
    const k = 1 - Math.exp(-dt / 75);
    const shown = hideArrows ? 0 : Math.min(S.multiPv, 7);
    const colours = [S.c1, S.c2, S.c3, '#e879f9', '#22d3ee', '#a3e635', '#fb7185'];
    const arrowScale = Math.max(0.5, Math.min(2, +S.arrowSize || 1));
    let moving = false;
    // YapChess: don't draw opponent-side arrows (they look like "wrong" moves on your board)
    const showLines = !(isYapChess() && !yapMyTurn());
    for (let i = 1; i <= 7; i++) {
      const a = arrows[i];
      const line = S.arrows && showLines && i <= shown ? run.lines[i] : null;
      const mv = line && line.pv[0];
      const f = mv && parseSquare(mv.slice(0, 2)), t = mv && parseSquare(mv.slice(2, 4));
      if (f && t) {
        const pf = gridPos(f, flipped), pt = gridPos(t, flipped);
        if (a.alpha < 0.02 || a.flipped !== flipped) { a.fx = pf[0]; a.fy = pf[1]; a.tx = pt[0]; a.ty = pt[1]; }
        else {
          a.fx += (pf[0] - a.fx) * k; a.fy += (pf[1] - a.fy) * k; a.tx += (pt[0] - a.tx) * k; a.ty += (pt[1] - a.ty) * k;
          if (Math.abs(pf[0] - a.fx) + Math.abs(pf[1] - a.fy) + Math.abs(pt[0] - a.tx) + Math.abs(pt[1] - a.ty) > 0.004) moving = true;
          else { a.fx = pf[0]; a.fy = pf[1]; a.tx = pt[0]; a.ty = pt[1]; }
        }
        a.flipped = flipped; a.tAlpha = 1;
        let txt = fmtEval(line);
        if (S.showMat) { const st = lineStats(line); if (st && st.gain) txt += '  ' + fmtMat(st.gain); }
        a.text = txt;
      } else a.tAlpha = 0;
      if (Math.abs(a.tAlpha - a.alpha) < 0.01) a.alpha = a.tAlpha; else { a.alpha += (a.tAlpha - a.alpha) * k; moving = true; }
    }
    const sig = [rect.left | 0, rect.top | 0, rect.width | 0, rect.height | 0, flipped, run.version, sver, innerWidth, innerHeight].join();
    if (!moving && !dirty && sig === lastSig) return;
    lastSig = sig; dirty = false;

    setCss(overlayHost, 'display', 'block');
    setCss(overlayHost, 'width', innerWidth + 'px'); setCss(overlayHost, 'height', innerHeight + 'px');
    const s = rect.width / 8;
    const placed = [], tagged = [];   // label boxes already drawn this frame, so the badges never sit on top of each other
    for (let i = 1; i <= 3; i++) {
      const a = arrows[i];
      if (a.alpha < 0.01) { hideArrow(a); continue; }
      const col = colours[i - 1], main = i === 1;
      const x1 = rect.left + a.fx * s, y1 = rect.top + a.fy * s, x2 = rect.left + a.tx * s, y2 = rect.top + a.ty * s;
      const styleMode = S.arrowStyleMode || S.arrowStyle || 'native';
      const native = styleMode === 'native' || styleMode === 'glow';
      const bold = styleMode === 'bold' || native;
      const thin = styleMode === 'thin' || styleMode === 'classic';
      const scale = Math.max(0.5, Math.min(2, +S.arrowSize || 1));
      let width;
      if (native) width = Math.max(5, s * 0.14 * scale * (main ? 1 : 0.78));
      else if (bold) width = Math.max(4, s * (S.arrowWidth || 0.22) * 1.15 * scale * (main ? 1 : 0.8));
      else if (thin) width = Math.max(3, s * 0.05 * scale * (main ? 1 : 0.8));
      else width = s * (S.arrowWidth || 0.2) * scale * (main ? 1 : 0.75);
      const op = (native ? Math.min(1, (S.arrowOpacity || 0.92) * 1.05) : (S.arrowOpacity || 0.85)) * (main ? 1 : 0.82) * a.alpha;
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      // Native: chunky triangular head like chess.com analysis arrows
      const head = Math.min(
        native ? width * 2.8 + s * 0.1 : (thin ? width * 3.4 + s * 0.03 : width * 2.4 + s * 0.08),
        len * 0.55
      );
      const nx = x2 - ux * head * 0.92, ny = y2 - uy * head * 0.92, px = -uy, py = ux;
      // Start slightly inset so the shaft doesn't cover the piece center
      const startInset = native ? Math.min(s * 0.28, len * 0.22) : (thin ? 0 : width * 0.6);
      const sx = x1 + ux * startInset, sy = y1 + uy * startInset;
      const ol = S.outline !== false || native;
      const haloW = native ? width + Math.max(3, s * 0.03) : width + 4;
      setAttrs(a.halo, ol ? { display: 'inline', x1: sx, y1: sy, x2: nx, y2: ny, 'stroke-width': haloW, opacity: (native ? 0.35 : 0.5) * op } : { display: 'none' });
      setAttrs(a.line, { display: 'inline', x1: sx, y1: sy, x2: nx, y2: ny, stroke: col, 'stroke-width': width, opacity: op });
      // Wider head base for native look
      const headSpread = native ? 0.72 : 0.62;
      setAttrs(a.head, { display: 'inline', fill: col, stroke: ol ? '#0b0b10' : 'none', 'stroke-width': native ? 1.2 : 1.5, opacity: op,
        points: `${x2 - ux * head * 0.05},${y2 - uy * head * 0.05} ${nx + px * head * headSpread},${ny + py * head * headSpread} ${nx - px * head * headSpread},${ny - py * head * headSpread}` });
      // Origin dot: subtle on native, stronger on thin
      if (thin && !native) setAttrs(a.dot, { display: 'inline', cx: x1, cy: y1, r: width * 1.25, fill: col, stroke: ol ? '#0b0b10' : 'none', 'stroke-width': 1.5, opacity: op });
      else if (native) setAttrs(a.dot, { display: 'inline', cx: sx, cy: sy, r: width * 0.55, fill: col, stroke: 'none', opacity: op });
      else setAttrs(a.dot, { display: 'none' });
      const wantSquares = S.squares || styleMode === 'native' || styleMode === 'boxes';
      if (wantSquares) {   // boxes: translucent fill with a solid outline, one colour pair per line (piece to move / target square)
        // Native: green-ish origin, red-ish target (matches common chess.com review look)
        let cF, cT, fo;
        if (styleMode === 'native') {
          cF = main ? '#7cb342' : '#8bc34a';
          cT = main ? '#e53935' : '#ef5350';
          fo = main ? 0.42 : 0.28;
        } else {
          const pair = [null, [S.boxFrom, S.boxTo], [S.box2From, S.box2To], [S.box3From, S.box3To]][i];
          cF = pair ? pair[0] : S.boxFrom; cT = pair ? pair[1] : S.boxTo;
          fo = main ? 0.3 : 0.2;
        }
        const inset = Math.max(1, s * 0.02), bw = Math.max(2, s * 0.028);
        setAttrs(a.sqF, { display: 'inline', x: rect.left + (a.fx - 0.5) * s + inset, y: rect.top + (a.fy - 0.5) * s + inset, width: s - 2 * inset, height: s - 2 * inset, rx: 3, fill: cF, 'fill-opacity': fo, stroke: cF, 'stroke-width': bw, opacity: a.alpha });
        setAttrs(a.sqT, { display: 'inline', x: rect.left + (a.tx - 0.5) * s + inset, y: rect.top + (a.ty - 0.5) * s + inset, width: s - 2 * inset, height: s - 2 * inset, rx: 3, fill: cT, 'fill-opacity': fo, stroke: cT, 'stroke-width': bw, opacity: a.alpha });
        if (S.corners) {   // corner brackets frame the two squares so the piece to move and its target stand out at a glance
          const L = s * 0.27, cw = Math.max(3, s * 0.055);
          const br = (x, y, w) => `M${x} ${y + L}V${y}H${x + L}M${x + w - L} ${y}H${x + w}V${y + L}M${x + w} ${y + w - L}V${y + w}H${x + w - L}M${x + L} ${y + w}H${x}V${y + w - L}`;
          const fx = rect.left + (a.fx - 0.5) * s + 1, fy = rect.top + (a.fy - 0.5) * s + 1, tx = rect.left + (a.tx - 0.5) * s + 1, ty = rect.top + (a.ty - 0.5) * s + 1, w2 = s - 2;
          const ink = (c) => c;
          setAttrs(a.cfh, { display: 'inline', d: br(fx, fy, w2), 'stroke-width': cw + 3, opacity: 0.55 * a.alpha });
          setAttrs(a.cf, { display: 'inline', d: br(fx, fy, w2), stroke: ink(cF), 'stroke-width': cw, opacity: a.alpha });
          setAttrs(a.cth, { display: 'inline', d: br(tx, ty, w2), 'stroke-width': cw + 3, opacity: 0.55 * a.alpha });
          setAttrs(a.ct, { display: 'inline', d: br(tx, ty, w2), stroke: ink(cT), 'stroke-width': cw, opacity: a.alpha });
        } else for (const el of [a.cf, a.ct, a.cfh, a.cth]) setAttrs(el, { display: 'none' });
      } else for (const el of [a.sqF, a.sqT, a.cf, a.ct, a.cfh, a.cth]) setAttrs(el, { display: 'none' });
      if (S.labels) {
        // Eval badge hugs the top-right corner of the target square (like a move-rating icon) instead of floating on the line.
        const size = Math.max(11, s * 0.2);
        if (a.lbT.textContent !== a.text) a.lbT.textContent = a.text;
        const w = a.text.length * size * 0.6 + size * 0.9, hh = size * 1.5;
        // Put the badge in the corner of the target square that is farthest from the line, so it never covers the arrow head.
        const sqL = rect.left + (a.tx - 0.5) * s, sqT = rect.top + (a.ty - 0.5) * s;
        const cands = [[sqL + s - 2 - w, sqT + 2], [sqL + 2, sqT + 2], [sqL + s - 2 - w, sqT + s - 2 - hh], [sqL + 2, sqT + s - 2 - hh]];
        let best = cands[0], bd = -1;
        for (const c of cands) { const d = segDist(c[0] + w / 2, c[1] + hh / 2, x1, y1, x2, y2); if (d > bd + 1) { bd = d; best = c; } }
        const lx = Math.max(rect.left + 2, best[0]), dir = best[1] === cands[0][1] ? 1 : -1;
        let ly = best[1];
        for (let tries = 0; tries < 4; tries++) {
          if (!placed.some((p) => lx < p[0] + p[2] && lx + w > p[0] && ly < p[1] + p[3] && ly + hh > p[1])) break;
          ly += dir * (hh + 2);
        }
        placed.push([lx, ly, w, hh]);
        ly = clamp(ly, rect.top + 1, rect.top + rect.height - hh - 1);
        const ink = lum(col) > 0.55 ? '#0b0b10' : '#ffffff';
        setAttrs(a.lbR, { display: 'inline', x: lx, y: ly, width: w, height: hh, rx: hh / 2, fill: col, stroke: '#0b0b10', 'stroke-width': 1.5, opacity: a.alpha });
        setAttrs(a.lbT, { display: 'inline', x: lx + w / 2, y: ly + hh / 2 + size * 0.36, 'font-size': size, fill: ink, opacity: a.alpha });
        if (shown > 1) {   // numbered tag on the piece's own square ties each line to its piece
          const r = Math.max(8, s * 0.14), ncy = rect.top + (a.fy - 0.5) * s + r + 3;
          let ncx = rect.left + (a.fx - 0.5) * s + r + 3;
          while (tagged.some((p) => Math.abs(p[0] - ncx) < r * 2 && Math.abs(p[1] - ncy) < r * 2)) ncx += r * 2 + 2;   // lines that move the same piece get side-by-side tags
          tagged.push([ncx, ncy]);
          if (a.nbT.textContent !== String(i)) a.nbT.textContent = String(i);
          setAttrs(a.nbC, { display: 'inline', cx: ncx, cy: ncy, r, fill: col, stroke: '#0b0b10', 'stroke-width': 1.5, opacity: a.alpha });
          setAttrs(a.nbT, { display: 'inline', x: ncx, y: ncy + r * 0.4, 'font-size': r * 1.3, fill: ink, opacity: a.alpha });
        } else { setAttrs(a.nbC, { display: 'none' }); setAttrs(a.nbT, { display: 'none' }); }
      } else for (const el of [a.lbR, a.lbT, a.nbC, a.nbT]) setAttrs(el, { display: 'none' });
    }

    setCss(barHost, 'display', S.evalBar ? 'block' : 'none');
    setCss(barLabel, 'display', S.evalBar && run.lines[1] ? 'block' : 'none');
    if (S.evalBar) {
      setCss(barHost, 'left', Math.max(0, rect.left - 22) + 'px'); setCss(barHost, 'top', rect.top + 'px'); setCss(barHost, 'height', rect.height + 'px');
      setCss(barWhite, 'height', (evalShare(run.lines[1]) * 100).toFixed(1) + '%');
      setCss(barWhite, flipped ? 'top' : 'bottom', '0'); setCss(barWhite, flipped ? 'bottom' : 'top', 'auto');
      const lt = fmtEval(run.lines[1]);
      if (barLabel.textContent !== lt) barLabel.textContent = lt;
      setCss(barLabel, 'left', Math.max(24, rect.left - 15) + 'px'); setCss(barLabel, 'top', Math.max(0, rect.top - 24) + 'px');
    }
  }


  // ───────────────────────── custom & GM titles (client-side badge) ─────────────────────────
  const TITLE_PRESETS = [
    ['GM', 'GM · Grandmaster'],
    ['IM', 'IM · International Master'],
    ['FM', 'FM · FIDE Master'],
    ['CM', 'CM · Candidate Master'],
    ['NM', 'NM · National Master'],
    ['WGM', 'WGM · Woman Grandmaster'],
    ['WIM', 'WIM · Woman International Master'],
    ['AGM', 'AGM · Arena Grandmaster'],
    ['BOT', 'BOT · Verified Bot'],
    ['DEV', 'DEV · Developer'],
    ['VIP', 'VIP · VIP'],
    ['GOAT', 'GOAT · G.O.A.T.'],
    ['CUSTOM', 'Custom title…'],
  ];

  const titleStyle = h('style', { id: 'kca-titles-css', text: `
    .kca-title-badge {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      background: #7c2d12 !important;
      background: linear-gradient(180deg, #991b1b, #7f1d1d) !important;
      color: #ffffff !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      font-weight: 800 !important;
      font-size: 10px !important;
      line-height: 1 !important;
      letter-spacing: 0.4px !important;
      padding: 2px 5px !important;
      border-radius: 3px !important;
      margin-right: 5px !important;
      vertical-align: middle !important;
      text-transform: uppercase !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.35) !important;
      user-select: none !important;
    }
    .kca-title-badge.kca-bot { background: linear-gradient(180deg, #4b5563, #374151) !important; }
    .kca-title-badge.kca-cool { background: linear-gradient(135deg, #6d28d9, #db2777) !important; }
  ` });

  function activeTitleText() {
    if (!S.titleEnabled) return '';
    if (S.titlePreset === 'CUSTOM') return (S.customTitle || 'GM').trim().slice(0, 12);
    return (S.titlePreset || 'GM').trim();
  }

  function applyCustomTitles() {
    const label = activeTitleText();
    document.querySelectorAll('.kca-title-badge').forEach((el) => {
      if (!label) el.remove();
      else if (el.textContent !== label) el.textContent = label;
    });
    if (!label || S.hideTitles) return;

    const isCool = !['GM','IM','FM','CM','NM','WGM','WIM','WFM','WCM','AGM','AIM','AFM','ACM','BOT'].includes(label.toUpperCase());
    const isBot = label.toUpperCase() === 'BOT';

    // Find player tagline containers on Chess.com & Lichess
    const taglines = document.querySelectorAll('.player-tagline, .user-tagline-component, .player-component, .ruser-top, .ruser-bottom');
    taglines.forEach((box, idx) => {
      // Target selection: 'self' (usually bottom player = last tagline near board), 'both', or 'top'
      if (S.titleTarget === 'self' && taglines.length >= 2 && idx === 0) return;
      if (S.titleTarget === 'top' && taglines.length >= 2 && idx !== 0) return;

      const userEl = box.querySelector('.user-username-component, .user-tagline-username, [data-test-element="user-tagline-username"], a.user-link, .ulpt');
      if (!userEl) return;

      // Hide native title if present so ours cleanly replaces it
      const nativeTitle = box.querySelector('.user-chess-title, [data-test-element="user-chess-title"], .utitle');
      if (nativeTitle && !nativeTitle.classList.contains('kca-title-badge')) {
        nativeTitle.style.display = 'none';
      }

      let badge = box.querySelector('.kca-title-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'kca-title-badge' + (isBot ? ' kca-bot' : isCool ? ' kca-cool' : '');
        userEl.parentNode.insertBefore(badge, userEl);
      } else {
        badge.className = 'kca-title-badge' + (isBot ? ' kca-bot' : isCool ? ' kca-cool' : '');
      }
      if (badge.textContent !== label) badge.textContent = label;
    });
  }

  // ───────────────────────── privacy styles ─────────────────────────
  // chess.com changes its markup now and then, so these selectors may need updating.
  // Broad selectors covering chess.com (legacy + cc-*), lichess, and common wrappers
  const PRIVACY = {
    hideNames: [
      // chess.com
      '.user-username-component', '.user-tagline-username', '.cc-user-username-component',
      '[class*="cc-user-username"]', '[data-test-element="user-tagline-username"]',
      '[data-cy="user-tagline-username"]', '.player-name', '.user-tagline-component a',
      '.cc-user-block-component .cc-user-username-component',
      // lichess
      'a.user-link', '.user-link', 'player a', '.ruser a',
      // generic / yap
      '[data-username]', '.username', '.player-username'
    ].join(','),
    hideRatings: [
      '.user-tagline-rating', '[data-test-element="user-tagline-rating"]', '[data-cy="user-tagline-rating"]',
      '.cc-user-rating-default', '.cc-user-rating-white', '.cc-user-rating-black',
      '[class*="cc-user-rating"]', '.user-tagline-popover-rating', '.rating-score-component',
      '.user-rating', '.live-game-over-rating', 'span[data-cy="live-game-over-rating"]',
      // lichess
      '.ruser rating', 'rating', '.rating'
    ].join(','),
    hideAvatars: [
      '.player-avatar', '.user-avatar-component', '.player-avatar-component',
      'cc-user-avatar-component', '[class*="user-avatar"]', '[class*="userAvatar"]',
      '[class*="player-avatar"]', 'img[data-cy="avatar"]', '.cc-avatar-img',
      '.avatar', 'img.avatar'
    ].join(','),
    hideFlags: [
      '.country-flags-component', '.country-flags-flag', '[class*="country-flag"]',
      '[class*="countryFlag"]', '.uflair', 'img.uflair'
    ].join(','),
    hideTitles: [
      '.user-chess-title', '[data-test-element="user-chess-title"]',
      '.cc-user-title-component', '.user-title', '[class*="user-title"]',
      '[class*="userTitle"]', '.title-badge', '.utitle'
    ].join(','),
    hideChat: [
      '.chat-board-component', '.chat-scroll-container', '.live-game-buddy-component',
      '#chat-room', '.mchat', '.chat', '[class*="chat-room"]', '[class*="ChatRoom"]'
    ].join(','),
  };
  const privacyStyle = h('style', { id: 'kca-privacy' });
  let privacyObs = null;
  const PRIVACY_NAME_SEL = PRIVACY.hideNames;

  function privacyHideCss() {
    // blur keeps layout; hide removes; both forced with !important + pointer-events off
    if (S.blurInstead) {
      return 'filter:blur(10px)!important;-webkit-filter:blur(10px)!important;opacity:.55!important;pointer-events:none!important;user-select:none!important;';
    }
    return 'visibility:hidden!important;opacity:0!important;pointer-events:none!important;color:transparent!important;text-shadow:none!important;';
  }

  function applyPrivacyDom() {
    // Direct DOM rewrite — CSS alone fails when chess.com re-renders React nodes
    try {
      if (S.anonymiseNames && !S.hideNames) {
        document.querySelectorAll(PRIVACY_NAME_SEL).forEach((el) => {
          if (!el || el.dataset.kcaAnon === '1') return;
          if (!el.dataset.kcaOrig) el.dataset.kcaOrig = (el.textContent || '').trim();
          const t = (el.textContent || '').trim();
          if (t && t !== 'Player' && t !== 'Opponent' && t !== 'You') {
            el.textContent = 'Player';
            el.dataset.kcaAnon = '1';
          }
        });
      } else if (!S.anonymiseNames) {
        document.querySelectorAll('[data-kca-anon="1"]').forEach((el) => {
          if (el.dataset.kcaOrig) el.textContent = el.dataset.kcaOrig;
          delete el.dataset.kcaAnon;
        });
      }
    } catch (_) {}
  }

  function applyPrivacy() {
    const hide = privacyHideCss();
    let css = '';
    for (const [key, sel] of Object.entries(PRIVACY)) {
      if (!S[key]) continue;
      css += `${sel}{${hide}}\n`;
      // also blank background images on avatars
      if (key === 'hideAvatars') css += `${sel}{background-image:none!important;}\n`;
    }
    if (S.anonymiseNames && !S.hideNames) {
      // CSS fallback while DOM rewrite catches up
      css += `${PRIVACY.hideNames}{font-size:0!important;letter-spacing:0!important;color:transparent!important;}\n`;
      css += PRIVACY.hideNames.split(',').map((s) => s.trim() + '::after').join(',') +
        `{content:"Player"!important;font-size:14px!important;color:inherit!important;letter-spacing:normal!important;visibility:visible!important;opacity:1!important;filter:none!important;}\n`;
    }
    if (S.blockAds) {
      css += [
        '[class*="ad-"]', '[class*="ads"]', '[class*="AdUnit"]', '[class*="adUnit"]',
        '[id*="ad-"]', '[id*="google_ads"]', '[id*="google-ads"]', '[id*="AdSense"]',
        '[class*="sponsor"]', '[class*="Sponsor"]', '[class*="banner"]', '[class*="Banner"]',
        'iframe[src*="doubleclick"]', 'iframe[src*="googlesyndication"]', 'iframe[src*="adservice"]',
        'iframe[src*="adnxs"]', 'iframe[id*="google_ads"]',
        '.board-layout-ad', '.sidebar-ad', '[class*="board-layout-ad"]',
        '[data-cy*="ad"]', 'ins.adsbygoogle'
      ].join(',') + '{display:none!important;visibility:hidden!important;height:0!important;max-height:0!important;overflow:hidden!important;}\n';
    }
    try {
      if (!privacyStyle.isConnected) {
        (document.head || document.documentElement).appendChild(privacyStyle);
      }
      privacyStyle.textContent = css;
    } catch (_) {}
    applyPrivacyDom();
    // Keep working across React re-renders
    try {
      if (!privacyObs) {
        let t = 0;
        privacyObs = new MutationObserver(() => {
          if (!(S.hideNames || S.hideRatings || S.hideAvatars || S.hideFlags || S.hideTitles || S.hideChat || S.anonymiseNames || S.blockAds)) return;
          clearTimeout(t);
          t = setTimeout(() => { try { applyPrivacyDom(); } catch (_) {} }, 80);
        });
        privacyObs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
      }
    } catch (_) {}
  }

  // ───────────────────────── skins: boards, pieces, effects (client-side only) ─────────────────────────
  // Unverified, from memory: chess.com board/piece markup and the lichess piece repository layout.
  // If a skin does not show, adjust these constants first.
  const BOARD_SELECTOR = 'wc-chess-board, chess-board, .board, [data-square]';
  const PIECE_CLASS_PREFIX = '.piece.';                      // chess.com pieces carry classes like "piece wp square-52"
  const PIECE_SETS_BASE = 'https://cdn.jsdelivr.net/gh/lichess-org/lila@master/public/piece/';   // + <set>/wK.svg
  const PIECE_SETS = ['cburnett', 'merida', 'alpha', 'staunty', 'chessnut', 'kosal', 'fantasy', 'celtic', 'spatial', 'pixel', 'horsey', 'anarcandy', 'shapes', 'letter', 'cardinal', 'maestro', 'caliente', 'california', 'companion', 'dubrovny', 'gioco', 'governor', 'icpieces', 'leipzig', 'mpchess', 'pirouetti', 'reillycraig', 'riohacha', 'fresca', 'tatiana', 'chess7'];

  const svgBoard = (inner, defs) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" preserveAspectRatio="none">${defs || ''}${inner}</svg>`);
  const checker = (light, dark) => {
    let r = `<rect width="8" height="8" fill="${light}"/>`;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${dark}"/>`;
    return r;
  };
  const darkOnly = (fill) => { let r = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`; return r; };
  const gradBoard = (stops, x2, y2) => svgBoard(`<rect width="8" height="8" fill="url(#g)"/>${darkOnly('#000')}`.replace(/fill="#000"/g, 'fill="#000" opacity=".3"'),
    `<defs><linearGradient id="g" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, k) => `<stop offset="${k / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`);
  const flat = (l, d) => () => svgBoard(checker(l, d));
  const grain = (id, freq, type, matrix, tint) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="${type}" baseFrequency="${freq}" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 ${tint[0]}  0 0 0 0 ${tint[1]}  0 0 0 0 ${tint[2]}  ${matrix}"/></filter>`;

  // Stylised green banknote board (original pattern, not a copy of any real note).
  const gridLines = (() => { let d = ''; for (let k = 0; k <= 8; k++) d += `M0 ${k}H8M${k} 0V8`; return d; })();

  const BOARDS = {
    'Classic green': flat('#eeeed2', '#769656'), 'Walnut': flat('#f0d9b5', '#b58863'), 'Ice': flat('#dee3e6', '#8ca2ad'),
    'Royal': flat('#e8e0f0', '#7c5cff'), 'Midnight': flat('#6b7a99', '#2b3350'), 'Coral': flat('#ffe3d1', '#e07a5f'),
    'Candy': flat('#ffd6e8', '#ff7eb6'), 'Gold & black': flat('#f6e27a', '#1a1a1a'), 'Slate': flat('#c9ced6', '#4a5568'),
    'Wood grain': () => svgBoard(checker('#e8c99a', '#a8713f') + '<rect width="8" height="8" filter="url(#w)" opacity=".55"/>', grain('w', '.3 4', 'fractalNoise', '1.5 0 0 0 -.4', [0.25, 0.13, 0.05])),
    'Marble': () => svgBoard(checker('#efece6', '#7d8a96') + '<rect width="8" height="8" filter="url(#m)" opacity=".5"/>', grain('m', '.22', 'turbulence', '2.4 0 0 0 -.35', [0.2, 0.24, 0.3])),
    'Neon grid': () => svgBoard(checker('#14143a', '#07071a') + `<path d="${gridLines}" stroke="#00e5ff" stroke-width=".035" opacity=".75" fill="none"/>`),
    'Sunset': () => gradBoard(['#ffb347', '#ff3f81', '#5b2bd6'], 1, 1),
    'Aurora': () => gradBoard(['#00f5a0', '#00d9f5', '#7c4dff'], 1, 0.4),
    'Ocean': () => gradBoard(['#bfe9ff', '#2a7fc1', '#0b2a55'], 0, 1),
  };
  const boardCache = {};
  const boardUri = (name) => (boardCache[name] || (boardCache[name] = BOARDS[name]()));

  const WHITE_PIECES = ['wp', 'wn', 'wb', 'wr', 'wq', 'wk'].map((k) => PIECE_CLASS_PREFIX + k).join(',');
  const BLACK_PIECES = ['bp', 'bn', 'bb', 'br', 'bq', 'bk'].map((k) => PIECE_CLASS_PREFIX + k).join(',');
  const ALL_PIECES = WHITE_PIECES + ',' + BLACK_PIECES;
  const FX = {
    'None': '',
    'Neon': `@keyframes nW{0%,100%{filter:brightness(1.1) drop-shadow(0 0 2px #00e5ff) drop-shadow(0 0 6px #00e5ff)}50%{filter:brightness(1.3) drop-shadow(0 0 4px #00e5ff) drop-shadow(0 0 14px #00e5ff)}}
      @keyframes nB{0%,100%{filter:brightness(.8) drop-shadow(0 0 2px #ff2bd6) drop-shadow(0 0 6px #ff2bd6)}50%{filter:brightness(1) drop-shadow(0 0 4px #ff2bd6) drop-shadow(0 0 14px #ff2bd6)}}
      ${WHITE_PIECES}{animation:nW 1.8s ease-in-out infinite}${BLACK_PIECES}{animation:nB 2.1s ease-in-out infinite}`,
    'Ice': `@keyframes iW{0%,100%{filter:hue-rotate(165deg) saturate(1.6) brightness(1.15) drop-shadow(0 0 4px #9de7ff)}50%{filter:hue-rotate(165deg) saturate(1.6) brightness(1.4) drop-shadow(0 0 10px #d6f6ff)}}
      ${WHITE_PIECES}{animation:iW 3s ease-in-out infinite}${BLACK_PIECES}{filter:hue-rotate(200deg) saturate(1.8) brightness(.75) drop-shadow(0 0 5px #3a7bd5)}`,
    'Fire': `@keyframes fW{0%,100%{filter:sepia(1) hue-rotate(-18deg) saturate(5) brightness(1.1) drop-shadow(0 0 4px #ff9100)}50%{filter:sepia(1) hue-rotate(-30deg) saturate(6) brightness(1.35) drop-shadow(0 0 11px #ff5a00)}}
      @keyframes fB{0%,100%{filter:brightness(.45) sepia(1) hue-rotate(-30deg) saturate(6) drop-shadow(0 0 4px #ff3d00)}50%{filter:brightness(.6) sepia(1) hue-rotate(-30deg) saturate(7) drop-shadow(0 0 10px #ff6d00)}}
      ${WHITE_PIECES}{animation:fW .9s ease-in-out infinite}${BLACK_PIECES}{animation:fB 1.1s ease-in-out infinite}`,
    'Holo': `@keyframes hl{from{filter:hue-rotate(0deg) saturate(2) brightness(1.1)}to{filter:hue-rotate(360deg) saturate(2) brightness(1.1)}}
      ${ALL_PIECES}{animation:hl 6s linear infinite}`,
    'Ghost': `${WHITE_PIECES}{opacity:.9;filter:drop-shadow(0 0 8px #fff)}${BLACK_PIECES}{opacity:.82;filter:drop-shadow(0 0 8px #7c5cff)}`,
  };
  const RAIN_CSS = '@keyframes kcaPulse{0%,100%{filter:drop-shadow(0 0 0 rgba(255,77,77,0))}50%{filter:drop-shadow(0 0 7px rgba(255,77,77,.85))}}@keyframes kcaFall{0%{transform:translateY(-12%) rotate(0deg);opacity:0}10%{opacity:.95}90%{opacity:.95}100%{transform:translateY(112vh) rotate(380deg);opacity:0}}';

  const skinStyle = h('style', { id: 'kca-skin' });
  const skinState = { msg: '', token: 0 };
  const pieceCache = {};     // set key -> { wp: dataUri, ... }
  const previews = {};       // piece set -> dataUri | 'bad'
  const previewImgs = {};    // piece set -> [img elements]
  let previewQueue = [], previewActive = 0;

  async function loadPieces(setName, template) {
    const key = template ? 'tpl:' + template : 'set:' + setName;
    if (pieceCache[key]) return pieceCache[key];
    let saved = null;
    try { saved = store.get('pieces_' + key, null); } catch (_) { /* ignore */ }
    if (saved && Object.keys(saved).length === 12) return (pieceCache[key] = saved);
    const out = {}, jobs = [];
    for (const c of ['w', 'b']) for (const t of ['p', 'n', 'b', 'r', 'q', 'k']) {
      const url = template ? template.replace(/\{c\}/g, c).replace(/\{t\}/g, t).replace(/\{T\}/g, t.toUpperCase()) : `${PIECE_SETS_BASE}${setName}/${c}${t.toUpperCase()}.svg`;
      jobs.push(gmDataUri(url).then((u) => { out[c + t] = u; }));
    }
    await Promise.all(jobs);
    pieceCache[key] = out;
    try { store.set('pieces_' + key, out); } catch (_) { /* too large for storage: stay in memory */ }
    return out;
  }

  function queuePreview(set) {
    if (previews[set] || previewQueue.includes(set)) return;
    previewQueue.push(set);
    pumpPreviews();
  }
  function pumpPreviews() {
    while (previewActive < 3 && previewQueue.length) {
      const set = previewQueue.shift();
      previewActive++;
      gmDataUri(`${PIECE_SETS_BASE}${set}/wN.svg`).then((u) => { previews[set] = u; }, () => { previews[set] = 'bad'; }).then(() => {
        previewActive--;
        for (const img of previewImgs[set] || []) paintPreview(img, set);
        pumpPreviews();
      });
    }
  }
  function paintPreview(img, set) {
    if (previews[set] === 'bad') { img.removeAttribute('src'); img.parentElement && img.parentElement.classList.add('bad'); }
    else if (previews[set]) img.src = previews[set];
  }

  // ── Photo skins: any picture as the board, any head/face picture as the pieces (kept on this device) ──
  let photoBoardUri = store.get('photoBoard', '') || '';
  let headUri = store.get('headImg', '') || '';
  const loadImg = (uri) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('image failed to load')); i.src = uri; });
  async function fileToUri(file, max, square) {
    const raw = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(new Error('read failed')); fr.readAsDataURL(file); });
    const img = await loadImg(raw);
    let sw = img.width, sh = img.height, sx = 0, sy = 0;
    if (square) { const m = Math.min(sw, sh); sx = (sw - m) / 2; sy = (sh - m) / 2; sw = sh = m; }   // centre crop
    const k = Math.min(1, max / Math.max(sw, sh));
    const c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.88);
  }
  function pickFile(onUri, max, square) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.addEventListener('change', async () => { if (inp.files[0]) { try { onUri(await fileToUri(inp.files[0], max, square)); } catch (e) { skinState.msg = 'photo failed: ' + e.message; build(); } } });
    inp.click();
  }
  // Head pieces: the head in a round frame (white ring for White, dark ring and shading for Black), size and a glyph badge tell the piece type apart.
  const GLYPH = { w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' }, b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' } };
  const SCALE = { k: 1, q: 0.96, r: 0.9, b: 0.88, n: 0.88, p: 0.76 };
  async function buildHeadPieces(uri) {
    const img = await loadImg(uri), out = {}, N = 160;
    const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2;
    for (const c of ['w', 'b']) for (const t of ['k', 'q', 'r', 'b', 'n', 'p']) {
      const cv = document.createElement('canvas'); cv.width = cv.height = N;
      const g = cv.getContext('2d'), r = N / 2 * SCALE[t] * 0.9, cx = N / 2, cy = N / 2 - 3;
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
      g.drawImage(img, sx, sy, m, m, cx - r, cy - r, r * 2, r * 2);
      if (c === 'b') { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, N, N); }
      g.restore();
      g.lineWidth = 6; g.strokeStyle = c === 'w' ? '#ffffff' : '#101014'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 1.5; g.strokeStyle = c === 'w' ? '#00000055' : '#ffffff66'; g.beginPath(); g.arc(cx, cy, r + 3, 0, Math.PI * 2); g.stroke();
      const bx = cx + r * 0.62, by = cy + r * 0.72, br = 17;
      g.fillStyle = c === 'w' ? '#ffffff' : '#101014'; g.strokeStyle = c === 'w' ? '#000000aa' : '#ffffffaa'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(bx, by, br, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = c === 'w' ? '#101014' : '#ffffff'; g.font = '24px "Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols 2",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(GLYPH[c][t], bx, by + 1);
      out[c + t] = cv.toDataURL('image/png');
    }
    return out;
  }
  const photoBoardCss = () => {   // the photo with a translucent checkerboard on top so the squares stay readable
    let r = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${(x + y) % 2 ? '#000' : '#fff'}" fill-opacity="${(x + y) % 2 ? 0.38 : 0.2}"/>`;
    return `url("${svgBoard(r)}"),url("${photoBoardUri}")`;
  };

  async function applySkin() {
    const token = ++skinState.token;
    let css = RAIN_CSS + '\n';
    try {
      skinState.msg = '';
      let uri = null;
      if (S.board === 'Custom colours') uri = svgBoard(checker(S.boardLight, S.boardDark));
      else if (S.board === 'Image URL') { if (S.boardUrl) { skinState.msg = 'loading board…'; build(); uri = await gmDataUri(S.boardUrl); } }
      else if (S.board === 'My photo' && photoBoardUri) { css += `${BOARD_SELECTOR}{background-image:${photoBoardCss()}!important;background-size:100% 100%!important;background-repeat:no-repeat!important}\n`; }
      else if (BOARDS[S.board]) uri = boardUri(S.board);
      if (uri) css += `${BOARD_SELECTOR}{background-image:url("${uri}")!important;background-size:100% 100%!important;background-repeat:no-repeat!important}\n`;

      if (S.pieceSet === 'My head' && headUri) {
        const set = await buildHeadPieces(headUri);
        for (const [k, u] of Object.entries(set)) css += `${PIECE_CLASS_PREFIX}${k}, .promotion-piece.${k}{background-image:url("${u}")!important;background-size:100% 100%!important}\n`;
      }
      const useTpl = S.pieceSet === 'Custom template' && S.pieceTemplate.trim();
      if (S.pieceSet !== 'Site default' && (useTpl || PIECE_SETS.includes(S.pieceSet))) {
        skinState.msg = 'loading pieces…'; build();
        const set = await loadPieces(S.pieceSet, useTpl ? S.pieceTemplate.trim() : '');
        for (const [k, u] of Object.entries(set)) css += `${PIECE_CLASS_PREFIX}${k}, .promotion-piece.${k}{background-image:url("${u}")!important;background-size:100% 100%!important}\n`;
      }
      css += (FX[S.pieceFx] || '') + '\n';
      skinState.msg = 'skin applied';
    } catch (err) {
      skinState.msg = 'skin failed: ' + err.message; toast(skinState.msg);
    }
    if (token === skinState.token) { skinStyle.textContent = css; build(); }
  }

  // ───────────────────────── panel UI (shadow DOM) ─────────────────────────
  const host = h('div', { id: 'kca-host', style: 'position:fixed;left:0;top:0;z-index:2147483646;pointer-events:none' });
  const shadow = host.attachShadow({ mode: 'open' });

  const CSS = `
    :host{all:initial}
    *{box-sizing:border-box;-webkit-font-smoothing:antialiased}
    .panel{
      --bg:rgba(19,20,26,.94);
      --fg:#f4f4f8;
      --mut:#8e909e;
      --card:rgba(255,255,255,.045);
      --card-hover:rgba(255,255,255,.075);
      --line:rgba(255,255,255,.085);
      position:fixed;width:420px;color:var(--fg);background:var(--bg);
      backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);
      border:1px solid var(--line);border-radius:22px;
      font:13px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",system-ui,Segoe UI,Roboto,sans-serif;
      box-shadow:0 28px 70px rgba(0,0,0,.62),0 0 0 1px rgba(255,255,255,.04) inset;
      overflow:hidden;transition:opacity .25s ease,transform .25s cubic-bezier(.22,1,.36,1)
    }
    .panel.light{
      --bg:rgba(248,249,252,.94);
      --fg:#16171d;
      --mut:#686a78;
      --card:rgba(0,0,0,.04);
      --card-hover:rgba(0,0,0,.065);
      --line:rgba(0,0,0,.09);
      box-shadow:0 24px 60px rgba(15,18,30,.18),0 0 0 1px rgba(255,255,255,.7) inset
    }
    .panel.oled{--bg:rgba(5,5,7,.97);--card:rgba(255,255,255,.055);--line:rgba(255,255,255,.1)}
    .panel.glass{--bg:rgba(22,23,32,.80)}
    .panel.fade:not(:hover){opacity:.42}
    .panel.locked .tabs,.panel.locked .body{pointer-events:none;opacity:.55}
    .panel.locked .head{cursor:default}
    .panel.out{animation:out .18s cubic-bezier(.4,0,1,1) forwards;pointer-events:none}
    .panel,.launch{pointer-events:auto}

    /* Header */
    .head{
      display:flex;align-items:center;gap:10px;padding:13px 15px;cursor:grab;user-select:none;
      border-bottom:1px solid var(--line);
      background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 18%,transparent),transparent 65%)
    }
    .dot{width:9px;height:9px;border-radius:50%;background:#e5534b;box-shadow:0 0 10px currentColor;transition:background .25s;flex:none}
    .dot.busy{animation:dotp 1.1s ease-in-out infinite}
    .logo{width:26px;height:26px;border-radius:8px;object-fit:cover;box-shadow:0 2px 8px rgba(0,0,0,.3)}
    .title{flex:1;min-width:0}
    .t1{display:flex;align-items:center;gap:6px;font-weight:800;font-size:14px;letter-spacing:-.2px}
    .t1 small{color:var(--mut);font-weight:600;font-size:10.5px;padding:1px 6px;border-radius:6px;background:var(--card);border:1px solid var(--line)}
    .sub{font-size:11px;color:var(--mut);font-weight:500;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:175px}
    .chip{
      font-weight:800;font-size:12px;font-variant-numeric:tabular-nums;
      padding:4px 10px;border-radius:999px;background:var(--card);border:1px solid var(--line);
      box-shadow:0 2px 6px rgba(0,0,0,.15)
    }
    .ibtn{
      all:unset;cursor:pointer;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;
      color:var(--mut);font-size:13px;transition:background .16s,color .16s,transform .12s
    }
    .ibtn:hover{background:var(--card-hover);color:var(--fg)}
    .ibtn:active{transform:scale(.92)}
    .ibtn.on{background:var(--accent);color:#fff}

    /* Main Layout & Sleek Sidebar Navigation */
    .main{display:flex;align-items:stretch}
    .tabs{
      position:relative;display:flex;flex-direction:column;gap:4px;padding:10px 8px;
      border-right:1px solid var(--line);width:68px;flex:none;background:rgba(0,0,0,.08)
    }
    .tab{
      all:unset;cursor:pointer;position:relative;z-index:1;width:100%;
      display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
      padding:9px 2px 8px;border-radius:12px;color:var(--mut);font-weight:700;font-size:10px;letter-spacing:.15px;
      transition:color .2s,transform .12s
    }
    .tab:hover{color:var(--fg)}
    .tab:active{transform:scale(.94)}
    .tab.on{color:#fff}
    .panel.light-accent .tab.on{color:#111}
    .tab svg{opacity:.9;transition:transform .2s cubic-bezier(.22,1,.36,1)}
    .tab.on svg{transform:scale(1.08)}
    .ind{
      position:absolute;left:8px;right:8px;top:0;height:46px;border-radius:12px;
      background:var(--accent);
      box-shadow:0 6px 18px color-mix(in srgb,var(--accent) 42%,transparent);
      transition:top .28s cubic-bezier(.22,1,.36,1),height .28s cubic-bezier(.22,1,.36,1);
      pointer-events:none
    }

    /* Scroll Body */
    .body{
      flex:1;min-width:0;max-height:64vh;overflow:auto;padding:12px 14px 14px;
      display:flex;flex-direction:column;gap:10px;scrollbar-width:thin
    }
    .body>*{flex:none}
    .body.fx>*{animation:rise .24s cubic-bezier(.22,1,.36,1) both}
    .body::-webkit-scrollbar{width:6px}
    .body::-webkit-scrollbar-thumb{background:rgba(130,132,148,.3);border-radius:6px}
    .body::-webkit-scrollbar-thumb:hover{background:rgba(130,132,148,.55)}

    /* Cards & Rows */
    .sec{font-size:10.5px;font-weight:800;letter-spacing:.85px;text-transform:uppercase;color:var(--mut);padding:6px 4px 0}
    .card{background:var(--card);border:1px solid var(--line);border-radius:15px;overflow:hidden}
    .card .row{background:none;border-radius:0;border-bottom:1px solid var(--line);padding:10px 12px}
    .card .row:last-child{border-bottom:0}
    .row{
      display:flex;align-items:center;justify-content:space-between;gap:10px;
      padding:9px 12px;border-radius:13px;background:var(--card);transition:background .16s
    }
    .row:hover{background:var(--card-hover)}
    .row label{flex:1;font-weight:500;font-size:12.5px}

    /* Switches */
    .sw{
      all:unset;cursor:pointer;width:38px;height:21px;border-radius:21px;
      background:rgba(130,132,148,.35);position:relative;transition:background .2s ease;flex:none
    }
    .sw::after{
      content:"";position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;border-radius:50%;
      background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.35);
      transition:transform .22s cubic-bezier(.22,1,.36,1)
    }
    .sw.on{background:var(--accent)}
    .sw.on::after{transform:translateX(17px)}

    /* Sliders */
    input[type=range]{
      -webkit-appearance:none;appearance:none;flex:1.15;height:5px;border-radius:5px;cursor:pointer;
      background:linear-gradient(90deg,var(--accent) var(--p,50%),rgba(130,132,148,.28) var(--p,50%))
    }
    input[type=range]::-webkit-slider-thumb{
      -webkit-appearance:none;width:15px;height:15px;border-radius:50%;background:#fff;
      box-shadow:0 2px 6px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.1);transition:transform .14s ease
    }
    input[type=range]::-moz-range-thumb{
      width:15px;height:15px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.45)
    }
    input[type=range]:active::-webkit-slider-thumb{transform:scale(1.22)}
    .val{min-width:44px;text-align:right;color:var(--mut);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}

    /* Inputs & Selects */
    select,input[type=text]{
      all:unset;box-sizing:border-box;padding:6px 10px;border-radius:10px;
      background:rgba(0,0,0,.18);border:1px solid var(--line);min-width:118px;color:var(--fg);font-size:12px;
      transition:border-color .16s,background .16s
    }
    .panel.light select,.panel.light input[type=text]{background:rgba(255,255,255,.7)}
    select{
      appearance:none;padding-right:26px;cursor:pointer;
      background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6'><path d='M1 1l4 4 4-4' fill='none' stroke='%239a9aa8' stroke-width='1.5' stroke-linecap='round'/></svg>");
      background-repeat:no-repeat;background-position:right 9px center
    }
    select option{color:#111;background:#fff}
    input[type=text]{width:100%}
    select:hover,input[type=text]:hover,input[type=text]:focus{border-color:var(--accent)}
    input[type=color]{width:32px;height:24px;border:0;background:none;padding:0;cursor:pointer;border-radius:6px}

    /* Buttons & Pills */
    .btns{display:flex;gap:8px}
    .btn{
      all:unset;cursor:pointer;text-align:center;padding:9px 12px;border-radius:12px;
      background:var(--accent);color:#fff;font-weight:700;font-size:12.5px;flex:1;
      box-shadow:0 4px 14px color-mix(in srgb,var(--accent) 34%,transparent);
      transition:filter .16s,transform .12s,background .16s
    }
    .btn:hover{filter:brightness(1.08)}
    .btn:active,.tile:active,.pill:active{transform:scale(.96)}
    .btn.ghost{background:var(--card);color:var(--fg);box-shadow:none;border:1px solid var(--line)}
    .btn.ghost:hover{background:var(--card-hover)}
    .btn.light-accent{background:#ececf2!important;color:#111!important}
    .chips{display:flex;flex-wrap:wrap;gap:6px}
    .pill{
      all:unset;cursor:pointer;padding:6px 12px;border-radius:999px;background:var(--card);
      border:1px solid var(--line);font-weight:700;font-size:11.5px;color:var(--mut);
      transition:all .16s ease
    }
    .pill:hover{color:var(--fg);background:var(--card-hover)}
    .pill.on{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 3px 10px color-mix(in srgb,var(--accent) 35%,transparent)}

    /* Best Move & Eval Cards */
    .mainMove{
      display:flex;flex-direction:column;align-items:center;gap:5px;padding:14px 12px 12px;border-radius:16px;
      background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 20%,var(--card)),var(--card));
      border:1px solid var(--line)
    }
    .mainMove .hint{font:700 10px system-ui,sans-serif;color:var(--mut);letter-spacing:1.2px}
    .mainMove .mv{font:900 32px/1.05 system-ui,-apple-system,sans-serif;letter-spacing:.4px;color:var(--fg);text-transform:lowercase}
    .mainMove .mvempty{font-size:14px;font-weight:700;color:var(--mut);letter-spacing:0}
    .mainMove .meta{font:600 11.5px system-ui,sans-serif;color:var(--mut);display:flex;gap:12px}
    .mainMove .meta b{color:var(--fg);font-variant-numeric:tabular-nums}

    .hero{
      padding:13px 14px;border-radius:16px;
      background:linear-gradient(165deg,color-mix(in srgb,var(--accent) 14%,var(--card)),var(--card));
      border:1px solid var(--line)
    }
    .eval{font-size:34px;font-weight:900;font-variant-numeric:tabular-nums;letter-spacing:-1px;line-height:1.05}
    .meter{display:flex;height:7px;border-radius:7px;background:#23232c;overflow:hidden;margin:8px 0 4px;position:relative}
    .meter i{display:block;flex:none;height:100%;background:linear-gradient(90deg,#fff,#dcdce4);transition:width .45s cubic-bezier(.22,1,.36,1)}
    .meter i.draw{background:#8b8b98}
    .meter.busy::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-100%);animation:sweep 1.3s linear infinite}

    .spark{display:block;width:100%;height:38px;margin:6px 0 2px;color:var(--accent)}
    .spark .ln{stroke:currentColor;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}
    .spark .mid{stroke:rgba(128,128,140,.35);stroke-dasharray:3 4;vector-effect:non-scaling-stroke}

    /* Engine PV Lines */
    .line{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line)}
    .cdot{width:6px;height:20px;border-radius:4px;flex:none}
    .line b{min-width:50px;font-size:12.5px;font-variant-numeric:tabular-nums}
    .pvtxt{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;color:var(--mut);word-break:break-word}
    .mchip{white-space:nowrap;font-style:normal;font-size:10.5px;font-weight:800;padding:2px 6px;border-radius:999px;background:rgba(128,128,140,.22)}
    .mchip.pos{background:rgba(61,220,132,.2);color:#3ddc84}
    .mchip.neg{background:rgba(229,83,75,.2);color:#ff6b6b}

    /* Skin Grids */
    .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
    .tile{
      all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;
      padding:6px 4px;border-radius:12px;background:var(--card);border:1px solid transparent;
      font-size:10.5px;font-weight:600;text-align:center;color:var(--mut);transition:all .16s ease
    }
    .tile:hover{border-color:var(--line);color:var(--fg);transform:translateY(-1px)}
    .tile.on{border-color:var(--accent);color:var(--fg);background:color-mix(in srgb,var(--accent) 16%,var(--card));box-shadow:0 4px 14px color-mix(in srgb,var(--accent) 25%,transparent)}
    .tile.bad{opacity:.38}
    .thumb{width:100%;aspect-ratio:1;border-radius:8px;background-size:100% 100%;background-color:#2c2d36}
    .pimg{width:100%;aspect-ratio:1;object-fit:contain;border-radius:8px;background:rgba(128,128,140,.18)}

    /* Accent Swatches */
    .swatches{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}
    .swatch{all:unset;cursor:pointer;width:20px;height:20px;border-radius:50%;box-shadow:0 0 0 2px transparent;transition:transform .15s,box-shadow .15s}
    .swatch:hover{transform:scale(1.16)}
    .swatch.on{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--fg)}

    /* Footer & Toast */
    .foot{display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-top:1px solid var(--line);font-size:11px;color:var(--mut);white-space:nowrap}
    .foot span:first-child{overflow:hidden;text-overflow:ellipsis}
    .mut{color:var(--mut);font-size:12px}
    .note{color:var(--mut);font-size:11.5px;line-height:1.4;padding:2px 4px}
    .hidden{display:none}
    .toast{
      position:absolute;left:50%;bottom:44px;transform:translate(-50%,10px);opacity:0;pointer-events:none;
      background:rgba(18,19,25,.95);color:#fff;border:1px solid rgba(255,255,255,.16);
      padding:7px 14px;border-radius:999px;font-weight:700;font-size:12px;
      box-shadow:0 10px 28px rgba(0,0,0,.5);transition:opacity .22s,transform .28s cubic-bezier(.22,1,.36,1);
      max-width:90%;text-align:center;z-index:10
    }
    .toast.show{opacity:1;transform:translate(-50%,0)}

    /* Custom Sounds Accordion */
    .sc-sounds-acc{background:var(--card);border:1px solid var(--line);border-radius:15px;overflow:hidden}
    .sc-sounds-sum{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;cursor:pointer;list-style:none;user-select:none;font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:var(--mut)}
    .sc-sounds-sum::-webkit-details-marker{display:none}
    .sc-sounds-sum .chev{font-size:13px;transition:transform .2s ease;display:inline-block}
    .sc-sounds-acc[open] .sc-sounds-sum .chev{transform:rotate(90deg)}
    .sc-sounds-body{border-top:1px solid var(--line);display:flex;flex-direction:column}
    .sc-sounds-body .note{padding:8px 12px 4px}
    .sc-sounds-body .row{background:none;border-radius:0;border-bottom:1px solid var(--line);padding:9px 12px}
    .sc-sounds-body .row:last-child{border-bottom:0}

    @keyframes pop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
    @keyframes rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
    @keyframes out{to{opacity:0;transform:translateY(8px) scale(.97)}}
    @keyframes sweep{to{transform:translateX(100%)}}
    @keyframes dotp{0%,100%{box-shadow:0 0 4px currentColor}50%{box-shadow:0 0 13px currentColor}}
    .pop{animation:pop .24s cubic-bezier(.22,1,.36,1)}
    @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}}
  `;

    const panel = h('div', { class: 'panel' });
  const backdrop = h('div', { class: 'backdrop' });
  const body = h('div', { class: 'body' });
  const tabsEl = h('div', { class: 'tabs' });
  const statusDot = h('span', { class: 'dot' });
  const headChip = h('span', { class: 'chip', text: '—' });
  const headSub = h('div', { class: 'sub', text: 'starting…' });
  const TABS = ['Engine', 'Assist', 'Display', 'Skins', 'Privacy', 'About'];
  let live = {};

  function toggle(key, label, onChange) {
    const mark = h('span', { class: 'mark' + (S[key] ? ' on' : '') });
    const sw = h('button', { class: 'sw' + (S[key] ? ' on' : '') });
    const lab = h('label', {}, mark, document.createTextNode(' ' + label));
    const sync = () => { mark.classList.toggle('on', !!S[key]); sw.classList.toggle('on', !!S[key]); };
    const flip = (e) => { e && e.preventDefault && e.preventDefault(); S[key] = !S[key]; sync(); save(); onChange && onChange(S[key]); };
    sw.addEventListener('click', flip);
    lab.addEventListener('click', flip);
    lab.style.cursor = 'pointer';
    return h('div', { class: 'row' }, lab, sw);
  }
  function slider(key, label, min, max, step, fmt, onChange) {
    const val = h('span', { class: 'val', text: (fmt || String)(S[key]) });
    const inp = h('input', { type: 'range', min, max, step, value: S[key] });
    const paint = () => inp.style.setProperty('--p', ((+inp.value - min) / (max - min) * 100).toFixed(1) + '%');
    paint();
    inp.addEventListener('input', () => { paint(); S[key] = +inp.value; val.textContent = (fmt || String)(S[key]); save(); onChange && onChange(S[key]); });
    return h('div', { class: 'row' }, h('label', { text: label }), inp, val);
  }
  function select(key, label, options, onChange) {
    const sel = h('select', {}, options.map(([v, t]) => h('option', { value: v, text: t })));
    sel.value = S[key];
    sel.addEventListener('change', () => { S[key] = sel.value; save(); onChange && onChange(S[key]); });
    return h('div', { class: 'row' }, h('label', { text: label }), sel);
  }
  function colour(key, label, onChange) {
    const inp = h('input', { type: 'color', value: S[key] });
    inp.addEventListener('input', () => { S[key] = inp.value; save(); onChange && onChange(S[key]); });
    return h('div', { class: 'row' }, h('label', { text: label }), inp);
  }
  function urlRow(key, label) {
    const t = h('input', { type: 'text', value: S[key] });
    t.addEventListener('change', () => { S[key] = t.value.trim(); save(); applySkin(); });
    return h('div', { class: 'row', style: 'flex-direction:column;align-items:stretch' }, h('label', { class: 'mut', text: label }), t);
  }
  function accentIsLight() {
    const c = (S.accent || '#fff').replace('#','');
    if (c.length < 6) return true;
    const r = parseInt(c.slice(0,2),16), g = parseInt(c.slice(2,4),16), b = parseInt(c.slice(4,6),16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 180;
  }
  const button = (text, fn, ghost) => {
    let cls = 'btn' + (ghost ? ' ghost' : '');
    if (!ghost && accentIsLight()) cls += ' light-accent';
    return h('button', { class: cls, text, onclick: fn });
  };
  const sec = (t) => h('div', { class: 'sec', text: t });
  const setKey = (key, val) => () => { S[key] = val; save(); applySkin(); };

  function skin() {
    for (const t of ['light', 'oled', 'glass']) panel.classList.toggle(t, S.theme === t);
    panel.classList.toggle('light-accent', accentIsLight());
    panel.style.zoom = S.uiScale || 1;
    panel.style.setProperty('--accent', S.accent);
    launcher.style.setProperty('--accent', S.accent);   // the launcher sits outside the panel, so it needs the variable too
  }

  // Modes are presets of engine build, depth and memory. Touching any of those settings switches the mode to Custom.
  const MODES = {
    'Bullet · instant': { engineKind: 'lite', depth: 12, minDepth: 5, hash: 32, multiPv: 1, infinite: false },
    'Blitz · fast': { engineKind: 'lite', depth: 15, minDepth: 6, hash: 64, multiPv: 1, infinite: false },
    'Rapid · balanced': { engineKind: 'lite', depth: 18, minDepth: 8, hash: 64, multiPv: 1, infinite: false },
    'Classical · deep (full engine)': { engineKind: 'full', depth: 26, minDepth: 16, hash: 128, multiPv: 1, infinite: false },
    'Max · full engine, keeps deepening': { engineKind: 'full', depth: 30, minDepth: 18, hash: 256, multiPv: 1, infinite: true },
    'Analysis · 3 lines': { engineKind: 'lite', depth: 22, minDepth: 14, hash: 64, multiPv: 3, infinite: false },
  };
  function resetEngine() { engine.active = null; engine.useCustom = true; engine.fails = 0; engine.note = ''; engine.mem = null; engine.restarts = 0; engine.start(); }
  function applyMode(name) {
    const m = MODES[name];
    if (!m) return;
    const rebuild = m.engineKind !== S.engineKind || !!engine.note;
    Object.assign(S, { movetime: 0 }, m); S.mode = name; save(); toast('Mode: ' + name);
    if (rebuild) resetEngine(); else requestAnalysis(true);
    build();
  }
  const custom = () => { if (S.mode !== 'Custom') { S.mode = 'Custom'; if (live.modeSel) live.modeSel.value = 'Custom'; } };

  function engineTab() {
    live = {
      eval: h('div', { class: 'eval', text: '—' }),
      cap: h('div', { class: 'mut', text: '' }),
      spark: (() => { const s = svgEl('svg', { viewBox: '0 0 300 56', preserveAspectRatio: 'none', class: 'spark' }); s.innerHTML = '<defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".45"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><line class="mid" x1="0" x2="300" y1="28" y2="28"/><path class="area" fill="url(#kg)"/><path class="ln" fill="none"/>'; return s; })(),
      fill: h('i', { style: 'width:50%' }), draw: h('i', { class: 'draw', style: 'width:0%' }),
      info: h('div', { class: 'mut', text: '' }),
      lines: h('div', { style: 'display:flex;flex-direction:column;gap:6px' }),
      rows: [],
    };
    for (let n = 0; n < 7; n++) {
      const r = { root: h('div', { class: 'line', style: 'display:none' }), dot: h('i', { class: 'cdot' }), ev: h('b', { text: '—' }), chip: h('em', { class: 'mchip', style: 'display:none' }), pv: h('span', { class: 'pvtxt' }) };
      r.root.append(r.dot, r.ev, r.chip, r.pv);
      live.rows.push(r); live.lines.append(r.root);
    }
    live.mainMv = h('div', { class: 'mv mvempty', text: 'Waiting for move…' });
    live.mainEval = h('b', { text: '—' });
    live.mainDepth = h('b', { text: '—' });
    live.mainCard = h('div', { class: 'mainMove' },
      h('div', { class: 'hint', text: 'BEST MOVE' }),
      live.mainMv,
      h('div', { class: 'meta' },
        h('span', {}, 'Eval ', live.mainEval),
        h('span', {}, 'Depth ', live.mainDepth),
      ),
    );
    return [
      live.mainCard,
      h('div', { class: 'hero' }, live.eval, live.cap, live.spark, h('div', { class: 'meter' }, live.fill, live.draw)),
      live.lines,
      sec('Analysis'),
      (() => { const row = select('mode', 'Mode', [['Custom', 'Custom'], ...Object.keys(MODES).map((k) => [k, k])], applyMode); live.modeSel = row.querySelector('select'); return row; })(),
      toggle('enabled', 'Engine on  (Alt+E)', (on) => { if (on) requestAnalysis(true); else { engine.halt(); renderOverlay(); } }),
      toggle('autoAnalyse', 'Analyse automatically', null),
      select('engineKind', 'Engine build', Object.entries(ENGINES).map(([k, v]) => [k, v.label]), () => {
        custom();
        if (isMaiaKind(S.engineKind) && (S.multiPv | 0) < 5) { S.multiPv = 5; }
        resetEngine();
      }),
      h('div', { class: 'note', text: isMaiaKind(S.engineKind)
        ? ('Maia ' + maiaElo() + ': multipv search + human move policy (sharper at higher Elo). Turn Engine on, wait for arrows.')
        : 'Maia 1100–1900 = human-like play at that rating (Stockfish multipv + Elo policy).' }),
      slider('depth', 'Depth', 6, 30, 1, (v) => v, custom),
      toggle('infinite', 'Keep deepening until the position changes', custom),
      slider('minDepth', 'Show moves from depth', 6, 24, 1, (v) => v, custom),
      slider('hash', 'Hash memory', 16, 256, 16, (v) => v + ' MB', custom),
      slider('movetime', 'Think time', 0, 5000, 250, (v) => (v ? v + ' ms' : 'by depth')),
      slider('multiPv', 'Lines', 1, 7, 1, (v) => v, () => { custom(); requestAnalysis(true); }),
      select('sideMode', 'Side to move', [['auto', 'Auto'], ['w', 'White'], ['b', 'Black']], () => requestAnalysis(true)),
      h('div', { class: 'btns' }, button('Analyse now', () => requestAnalysis(true)), button('Restart + self-test', resetEngine, true)),
      h('div', { class: 'row', style: 'flex-direction:column;align-items:stretch' }, h('label', { class: 'mut', text: 'Custom engine .js URL (optional, its .wasm must sit next to it)' }),
        (() => { const t = h('input', { type: 'text', value: S.engineUrl }); t.addEventListener('change', () => { S.engineUrl = t.value.trim(); save(); resetEngine(); }); return t; })()),
    ];
  }



  const displayTab = () => [
    sec('On the board'),
    toggle('moveRatings', 'Move ratings on the board', (on) => {
      if (on && (S.multiPv | 0) < 3) { S.multiPv = 3; save(); requestAnalysis(true); }
    }),
    toggle('ratingAnim', 'Rating animations (rings / sparks)', null),
    toggle('moveSounds', 'Producer-tag move sounds', null),
    slider('soundVolume', 'Sound volume', 0, 1, 0.05, (v) => Math.round(v * 100) + '%'),
    h('div', { class: 'btns' },
      button('Best', () => sfx.preview('best')),
      button('Brilliant', () => sfx.preview('brilliant')),
      button('Blunder', () => sfx.preview('blunder'), true)),
    h('details', { class: 'sc-sounds-acc' },
      h('summary', { class: 'sc-sounds-sum' },
        h('span', { text: 'Custom rating sounds' }),
        h('span', { class: 'chev', text: '▸' }),
      ),
      h('div', { class: 'sc-sounds-body' },
        h('div', { class: 'note', text: 'Pick an audio file for each rating. Stored on this device. Clear to use the built-in stinger.' }),
        ...(['brilliant','great','best','excellent','good','inaccuracy','mistake','miss','blunder'].map((key) => {
          const has = !!(S.soundCustom && S.soundCustom[key]);
          return h('div', { class: 'row' },
            h('label', { text: key[0].toUpperCase() + key.slice(1) + (has ? ' ✓' : '') }),
            h('div', { class: 'btns' },
              button('Upload', () => {
                const inp = document.createElement('input');
                inp.type = 'file'; inp.accept = 'audio/*,.mp3,.wav,.ogg,.m4a';
                inp.onchange = () => {
                  const f = inp.files && inp.files[0];
                  if (!f) return;
                  if (f.size > 400000) { toast('File too big (max ~400KB)'); return; }
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (!S.soundCustom) S.soundCustom = {};
                    S.soundCustom[key] = String(reader.result || '');
                    save(); toast(key + ' sound set'); build();
                  };
                  reader.readAsDataURL(f);
                };
                inp.click();
              }),
              button('Clear', () => {
                if (S.soundCustom) { delete S.soundCustom[key]; save(); toast(key + ' cleared'); build(); }
              }, true),
              button('▶', () => sfx.preview(key), true),
            ),
          );
        })),
      ),
    ),
    h('div', { class: 'note', text: 'After each move: Brilliant · Great · Best · Excellent · Good · Inaccuracy · Mistake · Miss · Blunder — each has its own stinger.' }),
    toggle('showOpening', 'Show opening name', () => { try { refreshLive(); } catch (_) {} }),
    sec('Titles (GM & Custom)'),
    toggle('titleEnabled', 'Show custom / GM title badge', () => { applyCustomTitles(); build(); }),
    select('titlePreset', 'Title badge', TITLE_PRESETS, () => { applyCustomTitles(); build(); }),
    ...(S.titlePreset === 'CUSTOM' ? [(() => {
      const inp = h('input', { type: 'text', value: S.customTitle || '', placeholder: 'Type custom title (e.g. GOAT, CEO, IM)…', maxlength: '12' });
      inp.addEventListener('input', () => { S.customTitle = inp.value; save(); applyCustomTitles(); });
      return h('div', { class: 'row', style: 'flex-direction:column;align-items:stretch' }, h('label', { class: 'mut', text: 'Custom title text (max 12 chars)' }), inp);
    })()] : []),
    select('titleTarget', 'Apply title to', [['self', 'My username'], ['both', 'Both players'], ['top', 'Opponent only']], applyCustomTitles),
    sec('Humanizer'),
    toggle('humanize', 'Humanizer (autoplay + indicator)', () => {
      if (S.humanize && (S.multiPv | 0) < 3) { S.multiPv = 3; save(); }
      requestAnalysis(true); refreshLive(); build();
    }),
    slider('humanizeAccuracy', 'Accuracy scale', 1, 100, 1, (v) => {
      const lab = accuracyLabel(v);
      return v + '% · ' + lab.text;
    }, () => { requestAnalysis(true); refreshLive(); }),
    slider('humanizeElo', 'Style Elo', 800, 2200, 50, (v) => v + ' Elo', () => { requestAnalysis(true); refreshLive(); }),
    select('humanizePreset', 'Quick preset', [
      ['custom', 'Custom'],
      ['legit', 'Legit (80%)'],
      ['clean', 'Clean (88%)'],
      ['chill', 'Chill (68%)'],
      ['risky', 'Risky (55%)'],
      ['rage', 'Rage (40%)'],
      ['tryhard', 'Tryhard (95%)'],
    ], (v) => {
      const map = {
        legit: { humanizeAccuracy: 80, humanizeElo: 1550 },
        clean: { humanizeAccuracy: 88, humanizeElo: 1700 },
        chill: { humanizeAccuracy: 68, humanizeElo: 1350 },
        risky: { humanizeAccuracy: 55, humanizeElo: 1200 },
        rage: { humanizeAccuracy: 40, humanizeElo: 1100 },
        tryhard: { humanizeAccuracy: 95, humanizeElo: 2000 },
      };
      if (map[v]) Object.assign(S, map[v]);
      save(); requestAnalysis(true); build();
    }),
    toggle('humanizeLimitEngine', 'Limit engine strength (less engine-like)', () => requestAnalysis(true)),
    toggle('humanizeShowEngine', 'Show engine-best as 2nd arrow', renderOverlay),
    h('div', { class: 'note', text: 'Accuracy 1–100 sets how often you play best vs mistakes (labels: Rage → Risky → Chill → Legit → Clean → Tryhard). Style Elo fine-tunes temperature. Limit engine uses Stockfish UCI_Elo/Skill so games look less like full engine. Needs Lines ≥ 3.' }),
    sec('Gambit mode'),
    toggle('gambit', 'Gambit mode (sharp early, fallback if fails)', () => {
      if (S.gambit) {
        run.gambitPhase = 'active';
        run.gambitStartCp = null;
        if ((S.multiPv | 0) < 3) { S.multiPv = 3; }
      } else {
        run.gambitPhase = 'off';
      }
      save(); requestAnalysis(true); refreshLive(); build();
    }),
    slider('gambitAggression', 'Gambit aggression', 0, 100, 5, (v) => v + '% · ' + (v >= 75 ? 'all-in sacs' : v >= 45 ? 'active pressure' : 'mild gambits'), () => { requestAnalysis(true); refreshLive(); }),
    slider('gambitMaxPly', 'Force gambit until ply', 8, 24, 1, (v) => 'ply ' + v, null),
    h('div', { class: 'note', text: 'Early game prioritizes gambit-style lines (pawn sacs, initiative). If eval tanks or the gambit collapses → switches to normal engine recovery. If it works → stays sharp and converts. Status shows Active / Convert / Fallback.' }),
    sec('Autoplay / AFK'),
    toggle('autoplay', 'Autoplay (uses humanizer / gambit when on)', null),
    slider('autoplayDelay', 'Autoplay delay', 200, 3000, 100, (v) => v + ' ms'),
    toggle('afkMode', 'AFK mode (auto-play + intentional losses)', () => {
      if (S.afkMode) {
        S.autoplay = true;
        const rate = Math.max(0, Math.min(100, S.afkLoseRate | 0)) / 100;
        run.afkThrowing = Math.random() < rate;
      }
      save(); build();
    }),
    slider('afkLoseRate', 'AFK lose rate', 0, 80, 5, (v) => v + '% of games thrown'),
    slider('afkThrowStrength', 'Throw strength (when losing on purpose)', 5, 80, 5, (v) => v + '% · lower = worse play'),
    toggle('afkAutoStart', 'AFK auto-start next game', null),
    slider('afkStartDelay', 'AFK start delay', 1000, 8000, 250, (v) => (v / 1000).toFixed(1) + 's'),
    h('div', { class: 'note', text: 'AFK mode keeps autoplay on, loses some games on purpose (looks less botty), and tries to click New Game / Play when a game ends so it keeps going while you are away.' }),
    toggle('arrows', 'Best-move arrows  (Alt+A)', renderOverlay),
    toggle('labels', 'Eval label on each arrow', renderOverlay),
    toggle('showMat', 'Material gain on labels and lines', () => { renderOverlay(); refreshLive(); }),
    toggle('evalBar', 'Eval bar and number beside the board', renderOverlay),
    select('arrowStyle', 'Move marker', [['thin', 'Thin line'], ['arrow', 'Classic arrow']], renderOverlay),
    slider('arrowWidth', 'Classic arrow thickness', 0.08, 0.3, 0.01, (v) => Math.round(v * 100) + '%', renderOverlay),
    toggle('outline', 'Dark outline around arrows', renderOverlay),
    toggle('squares', 'Boxes on the move squares', renderOverlay),
    toggle('corners', 'Corner brackets on the boxes', renderOverlay),
    colour('boxFrom', 'Best move: piece box', renderOverlay), colour('boxTo', 'Best move: target box', renderOverlay),
    colour('box2From', '2nd move: piece box', renderOverlay), colour('box2To', '2nd move: target box', renderOverlay),
    colour('box3From', '3rd move: piece box', renderOverlay), colour('box3To', '3rd move: target box', renderOverlay),
    slider('arrowOpacity', 'Arrow opacity', 0.2, 1, 0.05, (v) => Math.round(v * 100) + '%'),
    colour('c1', 'Best move'), colour('c2', '2nd move'), colour('c3', '3rd move'),
    sec('Panel'),
    toggle('showPv', 'Show lines in the panel', refreshLive),
    toggle('fadeIdle', 'Fade the panel when the mouse is away', layout),
    select('theme', 'Theme', [['dark', 'Dark'], ['oled', 'OLED black'], ['glass', 'Glass'], ['light', 'Light']], skin),
    h('div', { class: 'row' }, h('label', { text: 'Accent' }), h('div', { class: 'swatches' }, ['#e6007a', '#7c5cff', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#e5e7eb'].map((c) =>
      h('button', { class: 'swatch' + (S.accent === c ? ' on' : ''), style: `background:${c}`, title: c, onclick: () => { S.accent = c; save(); skin(); build(); } })))),
    colour('accent', 'Custom accent', skin),
    slider('uiScale', 'Panel size', 0.85, 1.25, 0.05, (v) => Math.round(v * 100) + '%', skin),
  ];

  function skinsTab() {
    const boardTiles = [['Site default', null], ...Object.keys(BOARDS).map((n) => [n, boardUri(n)])].map(([n, uri]) =>
      h('button', { class: 'tile' + (S.board === n ? ' on' : ''), title: n, onclick: setKey('board', n) },
        h('div', { class: 'thumb', style: uri ? `background-image:url("${uri}")` : 'background:repeating-conic-gradient(#888 0 25%,#aaa 0 50%) 0 0/50% 50%' }), h('span', { text: n })));
    const pieceTiles = [['Site default'], ...PIECE_SETS.map((n) => [n])].map(([n]) => {
      const img = h('img', { class: 'pimg', alt: '' });
      const tile = h('button', { class: 'tile' + (S.pieceSet === n ? ' on' : ''), title: n, onclick: setKey('pieceSet', n) }, n === 'Site default' ? h('div', { class: 'pimg', style: 'display:grid;place-items:center', text: '♞' }) : img, h('span', { text: n }));
      if (n !== 'Site default') { (previewImgs[n] = previewImgs[n] || []).push(img); if (previews[n]) paintPreview(img, n); else queuePreview(n); }
      return tile;
    });
    previewImgs.__reset = null;
    return [
      h('div', { class: 'btns' }, button('Reset skin', () => { S.board = 'Site default'; S.pieceSet = 'Site default'; S.pieceFx = 'None'; S.moneyRain = false; save(); applySkin(); }, true)),
      sec('Board'),
      h('div', { class: 'grid' }, boardTiles),
      h('div', { class: 'chips' }, ['Custom colours', 'Image URL'].map((n) => h('button', { class: 'pill' + (S.board === n ? ' on' : ''), text: n, onclick: setKey('board', n) }))),
      ...(S.board === 'Custom colours' ? [colour('boardLight', 'Light squares', applySkin), colour('boardDark', 'Dark squares', applySkin)] : []),
      ...(S.board === 'Image URL' ? [urlRow('boardUrl', 'Board image URL (square image, 8x8 squares)')] : []),
      sec('My photos'),
      h('div', { class: 'btns' },
        button(photoBoardUri ? 'Change board photo' : 'Board photo…', () => pickFile((u) => { photoBoardUri = u; store.set('photoBoard', u); S.board = 'My photo'; save(); applySkin(); }, 1024, true)),
        button(headUri ? 'Change head photo' : 'Head photo…', () => pickFile((u) => { headUri = u; store.set('headImg', u); S.pieceSet = 'My head'; save(); applySkin(); }, 320, true))),
      h('div', { class: 'btns' },
        button('Use board photo', () => { if (photoBoardUri) { S.board = 'My photo'; save(); applySkin(); } }, true),
        button('Use head pieces', () => { if (headUri) { S.pieceSet = 'My head'; save(); applySkin(); } }, true),
        button('Remove photos', () => { photoBoardUri = headUri = ''; store.set('photoBoard', ''); store.set('headImg', ''); if (S.board === 'My photo') S.board = 'Site default'; if (S.pieceSet === 'My head') S.pieceSet = 'Site default'; save(); applySkin(); }, true)),
      h('div', { class: 'note', text: 'Pick a square-ish photo for the board and a close-up of a face for the pieces. Images stay in this browser; nothing is uploaded.' }),
      sec('Pieces'),
      h('div', { class: 'grid' }, pieceTiles),
      h('div', { class: 'chips' }, h('button', { class: 'pill' + (S.pieceSet === 'Custom template' ? ' on' : ''), text: 'Custom template', onclick: setKey('pieceSet', 'Custom template') })),
      ...(S.pieceSet === 'Custom template' ? [urlRow('pieceTemplate', 'Piece URL template: {c} = w/b, {t} = p/n/b/r/q/k, {T} = uppercase')] : []),
      sec('Piece effect'),
      h('div', { class: 'chips' }, Object.keys(FX).map((n) => h('button', { class: 'pill' + (S.pieceFx === n ? ' on' : ''), text: n, onclick: setKey('pieceFx', n) }))),
      h('div', { class: 'note', text: skinState.msg }),
      h('div', { class: 'btns' }, button('Reapply', applySkin, true), button('Clear piece cache', () => { for (const k of Object.keys(pieceCache)) { try { store.set('pieces_' + k, null); } catch (_) { /* ignore */ } delete pieceCache[k]; } applySkin(); }, true)),
    ];
  }


  function sliderRow(key, label, min, max, step) {
    const row = h('div', { class: 'row' });
    const lab = h('span', { text: label });
    const val = h('b', { text: String(S[key]) });
    const inp = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(S[key]) });
    inp.addEventListener('input', () => {
      const v = step < 1 ? parseFloat(inp.value) : parseInt(inp.value, 10);
      S[key] = v; val.textContent = String(v); save();
    });
    row.append(lab, val, inp);
    return row;
  }

  const assist = { moveLog: [], accYou: [], accOpp: [], lastOppElo: null };

  function applyKillSwitch() {
    if (S.killSwitch) {
      try { engine.halt(); } catch (_) {}
      try { renderOverlay(); } catch (_) {}
      try { toast('Kill switch ON'); } catch (_) {}
    } else {
      try { toast('Kill switch OFF'); } catch (_) {}
      try { if (S.enabled) requestAnalysis(true); } catch (_) {}
    }
    try { layoutAccuracy(); layoutMoveLog(); } catch (_) {}
    save();
  }

  function applyStreamerMode() {
    try {
      if (S.streamerMode && S.streamHidePanel) {
        if (S.open) closePanel();
        try { host.style.opacity = '0'; host.style.pointerEvents = 'none'; } catch (_) {}
        try { launcher.style.opacity = '0.12'; } catch (_) {}
        try { accHost.style.display = 'none'; logHost.style.display = 'none'; } catch (_) {}
      } else {
        try { host.style.opacity = ''; host.style.pointerEvents = ''; } catch (_) {}
        try { launcher.style.opacity = ''; } catch (_) {}
      }
    } catch (_) {}
    save();
    try { layoutAccuracy(); layoutMoveLog(); renderOverlay(); } catch (_) {}
  }

  function readClocks() {
    const out = { me: null, opp: null };
    try {
      const nodes = [...document.querySelectorAll('[class*="clock"], [class*="Clock"], .time, [data-testid*="clock"]')];
      const times = [];
      for (const n of nodes) {
        const t = (n.textContent || '').trim();
        const m = t.match(/(\d{1,2}):(\d{2})(?:\.(\d))?/);
        if (!m) continue;
        const sec = (+m[1]) * 60 + (+m[2]) + (m[3] ? +m[3] / 10 : 0);
        const r = n.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        times.push({ sec, y: r.top + r.height / 2 });
      }
      if (times.length >= 2) {
        times.sort((a, b) => a.y - b.y);
        out.me = times[times.length - 1].sec;
        out.opp = times[0].sec;
      } else if (times.length === 1) out.me = times[0].sec;
    } catch (_) {}
    return out;
  }

  function readOpponentElo() {
    try {
      const cands = [...document.querySelectorAll('[class*="rating"], [class*="Rating"], .user-tagline-rating, [data-test-element="user-tagline-rating"]')];
      const nums = [];
      for (const el of cands) {
        const m = (el.textContent || '').match(/\b([1-4]\d{3})\b/);
        if (m) nums.push(+m[1]);
      }
      if (nums.length) {
        assist.lastOppElo = nums[nums.length > 1 ? nums[nums.length - 1] : nums[0]];
        return assist.lastOppElo;
      }
    } catch (_) {}
    return assist.lastOppElo;
  }

  function maybeAdaptElo() {
    if (!S.autoAdaptElo) return;
    const elo = readOpponentElo();
    if (!elo) return;
    const target = Math.max(800, Math.min(2800, elo - 40 + ((Math.random() * 60) | 0)));
    if (Math.abs((S.humanizeElo | 0) - target) > 50) {
      S.humanizeElo = target;
      if (!S.humanize) S.humanize = true;
    }
  }

  function isFreeCapture(uci, fen) {
    try {
      if (!uci || uci.length < 4 || !fen) return false;
      const to = uci.slice(2, 4);
      const st = parseFen(fen);
      if (!st || !st.grid) return false;
      const file = to.charCodeAt(0) - 97, rank = +to[1];
      const piece = st.grid[8 - rank] && st.grid[8 - rank][file];
      if (!piece) return false;
      const turn = st.turn;
      return turn === 'w' ? piece === piece.toLowerCase() : piece === piece.toUpperCase();
    } catch (_) { return false; }
  }

  function smartDelayMs(base, uci, fen) {
    let d = base | 0;
    if (S.smartAdjust) {
      if (isFreeCapture(uci, fen) && Math.random() * 100 < (S.freeTakeBoost | 0)) {
        d = Math.min(d, 160 + ((Math.random() * 140) | 0));
      } else if (run.lines[1] && run.lines[2]) {
        try {
          const a = run.lines[1].cp, b = run.lines[2].cp;
          if (a != null && b != null && Math.abs(a - b) < 45) d = Math.round(d * 1.4);
        } catch (_) {}
      }
    }
    if (S.clockAware) {
      const clk = readClocks();
      if (clk.me != null) {
        if (clk.me <= (S.clockStopSec | 0)) return -1;
        if (clk.me <= (S.clockLowSec | 0)) d = Math.round(d * 1.55);
      }
    }
    return d;
  }

  function stealthShouldDowngrade() {
    if (!S.stealthCap) return false;
    const you = assist.accYou;
    if (you.length < 4) return false;
    const avg = you.reduce((a, b) => a + b, 0) / you.length;
    return avg * 100 >= (S.stealthMaxAcc | 0);
  }

  function bookMoveIfAny() {
    if (!S.bookForce) return null;
    try {
      const ply = moveHistUci.length;
      if (ply >= (S.bookMaxPly | 0)) return null;
      const hist = moveHistUci.join(' ');
      let bestKey = '';
      for (const k of Object.keys(OPENINGS)) {
        if (hist) {
          if (!k.startsWith(hist + ' ')) continue;
        } else if (k.split(' ').length !== 1) continue;
        if (k.length > bestKey.length) bestKey = k;
      }
      if (!bestKey) return null;
      const next = bestKey.split(' ')[ply];
      if (next && /^[a-h][1-8][a-h][1-8]/.test(next)) return next;
    } catch (_) {}
    return null;
  }

  function pushRatedMove(uci, key) {
    try {
      const def = (typeof RATING_DEFS !== 'undefined' && RATING_DEFS[key]) ? RATING_DEFS[key] : null;
      const accMap = { brilliant: 1, great: 1, best: 1, excellent: 0.95, good: 0.85, book: 0.9, inaccuracy: 0.55, mistake: 0.3, miss: 0.25, blunder: 0.05 };
      const acc = accMap[key] != null ? accMap[key] : 0.7;
      let side = 'me';
      try {
        const mine = (typeof detectBottomColor === 'function') ? detectBottomColor() : null;
        const turnNow = (run.fen || '').split(' ')[1];
        if (mine && turnNow) side = (turnNow === mine) ? 'opp' : 'me';
      } catch (_) {}
      if (side === 'me') assist.accYou.push(acc); else assist.accOpp.push(acc);
      if (assist.accYou.length > 80) assist.accYou.shift();
      if (assist.accOpp.length > 80) assist.accOpp.shift();
      assist.moveLog.push({
        ply: (typeof moveHistUci !== 'undefined' && moveHistUci.length) || assist.moveLog.length + 1,
        uci, side, key,
        label: def ? def.label : key,
        color: def ? def.color : '#888',
        acc,
      });
      if (assist.moveLog.length > 60) assist.moveLog.shift();
      layoutAccuracy();
      layoutMoveLog();
    } catch (_) {}
  }

  const accHost = h('div', { id: 'kca-acc', style: 'display:none;position:fixed;z-index:2147483600;pointer-events:auto;min-width:160px;max-width:220px;background:#12121ae8;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 12px;color:#fff;font:12px system-ui,sans-serif;backdrop-filter:blur(8px);box-shadow:0 8px 28px rgba(0,0,0,.45)' });
  const logHost = h('div', { id: 'kca-movelog', style: 'display:none;position:fixed;z-index:2147483600;pointer-events:auto;width:200px;max-height:260px;overflow:auto;background:#12121ae8;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:8px;color:#fff;font:11px system-ui,sans-serif;backdrop-filter:blur(8px)' });

  function avgAcc(arr) {
    if (!arr || !arr.length) return null;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }
  function layoutAccuracy() {
    try {
      if (!S.accuracyPanel || S.killSwitch || (S.streamerMode && S.streamHidePanel)) {
        accHost.style.display = 'none'; return;
      }
      const y = avgAcc(assist.accYou), o = avgAcc(assist.accOpp);
      accHost.style.display = 'block';
      accHost.style.left = '12px';
      accHost.style.bottom = '12px';
      const yt = y == null ? '—' : Math.round(y * 100) + '%';
      const ot = o == null ? '—' : Math.round(o * 100) + '%';
      accHost.innerHTML = '<div style="font-weight:800;margin-bottom:6px;letter-spacing:.4px">ACCURACY</div>'
        + '<div style="display:flex;justify-content:space-between;gap:12px"><span>You</span><b style="color:#6ee7a8">' + yt + '</b></div>'
        + '<div style="display:flex;justify-content:space-between;gap:12px"><span>Opp</span><b style="color:#fca5a5">' + ot + '</b></div>'
        + '<div style="margin-top:6px;height:6px;border-radius:99px;background:#222;overflow:hidden"><i style="display:block;height:100%;width:' + (y == null ? 0 : Math.round(y * 100)) + '%;background:linear-gradient(90deg,#34d399,#a3e635)"></i></div>';
    } catch (_) {}
  }
  function layoutMoveLog() {
    try {
      if (!S.moveLog || S.killSwitch || (S.streamerMode && S.streamHidePanel)) {
        logHost.style.display = 'none'; return;
      }
      logHost.style.display = 'block';
      logHost.style.right = '12px';
      logHost.style.bottom = '12px';
      const rows = assist.moveLog.slice(-12).reverse().map((m) => {
        return '<div style="display:flex;gap:6px;align-items:center;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.06)">'
          + '<span style="width:8px;height:8px;border-radius:50%;background:' + m.color + '"></span>'
          + '<span style="opacity:.75">' + (m.uci || '') + '</span>'
          + '<span style="margin-left:auto;font-weight:700;color:' + m.color + '">' + m.label + '</span></div>';
      }).join('');
      logHost.innerHTML = '<div style="font-weight:800;margin-bottom:6px">MOVE LOG</div>' + (rows || '<div style="opacity:.5">No moves yet</div>');
    } catch (_) {}
  }

  function assistTab() {
    return [
      h('div', { class: 'note', text: 'Streamer, kill switch, accuracy, book, threats, clock, hotkeys, stealth.' }),
      sec('Safety'),
      toggle('killSwitch', 'Kill switch (Alt+K)', () => { applyKillSwitch(); build(); }),
      toggle('streamerMode', 'Streamer mode (Alt+S)', () => { applyStreamerMode(); build(); }),
      toggle('streamHidePanel', 'Streamer: hide panel', () => applyStreamerMode()),
      toggle('streamHideArrows', 'Streamer: hide arrows', () => renderOverlay()),
      sec('Play helpers'),
      toggle('hotkeyMove', 'Hotkey move (Alt+M)', null),
      toggle('bookForce', 'Opening book first', null),
      sliderRow('bookMaxPly', 'Book max ply', 4, 20, 1),
      toggle('threats', 'Show threats (beta)', () => renderOverlay()),
      toggle('clockAware', 'Clock-aware autoplay', null),
      sliderRow('clockLowSec', 'Slow under (sec)', 5, 60, 1),
      sliderRow('clockStopSec', 'Stop under (sec)', 1, 30, 1),
      toggle('smartAdjust', 'Smart adjust timing', null),
      toggle('autoAdaptElo', 'Auto-adapt to opp Elo', null),
      toggle('stealthCap', 'Stealth accuracy cap', null),
      sliderRow('stealthMaxAcc', 'Stealth max %', 70, 99, 1),
      sec('Review'),
      toggle('accuracyPanel', 'Accuracy panel', () => layoutAccuracy()),
      toggle('moveLog', 'Move log with ratings', () => layoutMoveLog()),
      sec('Arrows'),
      select('arrowStyleMode', 'Arrow design', [['native', 'Native (chess.com)'], ['classic', 'Classic'], ['bold', 'Bold'], ['boxes', 'Boxes'], ['glow', 'Glow']], () => { S.arrowStyle = S.arrowStyleMode === 'thin' ? 'thin' : (S.arrowStyleMode === 'native' ? 'native' : S.arrowStyle); renderOverlay(); }),
      toggle('arrowGlow', 'Arrow glow', () => renderOverlay()),
      sliderRow('arrowSize', 'Arrow size', 0.6, 1.6, 0.1),
      sec('Page'),
      toggle('blockAds', 'Block ads', applyPrivacy),
      h('div', { class: 'note', text: 'Board/piece design is under Skins. Config export/import stays under Privacy tools.' }),
    ];
  }

  const privacyTab = () => [
    h('div', { class: 'note', text: 'Hide parts of the page that identify people, e.g. for streaming or screenshots.' }),
    toggle('hideNames', 'Usernames', applyPrivacy), toggle('hideRatings', 'Ratings', applyPrivacy),
    toggle('hideAvatars', 'Avatars', applyPrivacy), toggle('hideFlags', 'Country flags', applyPrivacy),
    toggle('hideTitles', 'Titles (GM, IM…)', applyPrivacy), toggle('hideChat', 'Chat', applyPrivacy),
    toggle('anonymiseNames', 'Show "Player" instead of names', applyPrivacy),
    toggle('blurInstead', 'Blur instead of hide', applyPrivacy),
    toggle('blockAds', 'Block ads', applyPrivacy),
    h('div', { class: 'note', text: 'Uses modern chess.com/lichess selectors + live DOM rewrite so names stay hidden after re-renders. Blur keeps layout; hide removes text.' }),
  ];

  function exportSettingsJson() {
    try {
      const data = JSON.stringify(S, null, 2);
      const ta = document.createElement('textarea');
      ta.value = data;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
      if (ok) { toast('Config copied as JSON'); return; }
      // Fallback: prompt so user can copy
      prompt('Copy your config JSON:', data);
      toast('Config ready to copy');
    } catch (e) {
      toast('Export failed');
    }
  }
  function importSettingsJson() {
    const raw = prompt('Paste config JSON here:');
    if (raw == null || !String(raw).trim()) return;
    try {
      const obj = JSON.parse(raw);
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('not an object');
      Object.assign(S, obj);
      save();
      skin(); applyPrivacy(); applyCustomTitles(); applySkin();
      build();
      requestAnalysis(true);
      toast('Config loaded');
    } catch (e) {
      toast('Invalid JSON');
    }
  }
  const aboutTab = () => [
    h('div', { class: 'line' }, h('span', { class: 'pvtxt', text: 'Tap the floating button · Alt+H panel · Alt+E engine · Alt+A arrows · Alt+R re-analyse' })),
    sec('Save / share config'),
    h('div', { class: 'btns' },
      button('Export JSON', exportSettingsJson),
      button('Import JSON', importSettingsJson, true),
    ),
    h('div', { class: 'note', text: 'Export copies your full settings as JSON (phone ↔ iPad, backup). Import pastes JSON back and applies it. Auto-saves while you change settings.' }),
    button('Save now', () => { save(); toast('Saved'); }, true),
    button('Reset all settings', () => {
      if (!confirm('Reset everything to defaults?')) return;
      Object.assign(S, DEFAULTS);
      save(); skin(); applyPrivacy(); applyCustomTitles(); applySkin(); requestAnalysis(true); build();
    }, true),
  ];

  const TAB_ICONS = {
    Engine: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    Display: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    Skins: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.4 0z"/>',
    Assist: '<path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z"/>',
    Privacy: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    About: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  };
  const tabInd = h('div', { class: 'ind' });
  function moveInd() {
    const on = tabsEl.querySelector('.tab.on');
    if (!on) { tabInd.style.display = 'none'; return; }
    tabInd.style.display = 'block';
    tabInd.style.top = on.offsetTop + 'px';
    tabInd.style.height = on.offsetHeight + 'px';
  }
  let scrollMemo = 0, buildTab = null;
  function build() {
    scrollMemo = body.scrollTop;
    tabsEl.replaceChildren(tabInd, ...TABS.map((t) => {
      const ic = svgEl('svg', { viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      ic.innerHTML = TAB_ICONS[t];
      const b = h('button', { class: 'tab' + (S.tab === t ? ' on' : '') }, ic, h('span', { text: t }));
      b.addEventListener('click', () => { S.tab = t; save(); scrollMemo = 0; build(); });
      return b;
    }));
    for (const k of Object.keys(previewImgs)) previewImgs[k] = [];
    body.replaceChildren(...({ Engine: engineTab, Assist: assistTab, Display: displayTab, Skins: skinsTab, Privacy: privacyTab, About: aboutTab }[S.tab] || engineTab)());
    body.scrollTop = scrollMemo;
    { const root = body;
      let run = []; const flush = () => { if (run.length) { const card = h('div', { class: 'card' }); run[0].before(card); card.append(...run); run = []; } };
      for (const el of [...root.children]) { if (el.classList.contains('row')) run.push(el); else flush(); }
      flush();
      [...root.children].forEach((el, k) => { el.style.animationDelay = Math.min(k, 12) * 24 + 'ms'; });
    }
    requestAnimationFrame(moveInd);
    if (S.tab !== buildTab) { buildTab = S.tab; body.classList.remove('fx'); void body.offsetWidth; body.classList.add('fx'); }
    doRefresh();
  }

  const infoText = () => `${engine.name ? engine.name + ' · ' : ''}${engine.note ? engine.note + ' · ' : ''}${run.status}${run.depth ? ` · depth ${run.depth}` : ''}${run.nps ? ` · ${(run.nps / 1000).toFixed(0)}k nps` : ''}`;
  const ev = { cur: 0, target: 0, raf: 0, has: false };
  const paintEval = (t) => { headChip.textContent = launchBadge.textContent = t; if (live.eval) live.eval.textContent = t; };
  const fmtCp = (v) => (v >= 0 ? '+' : '') + v.toFixed(2);
  function showEval(l) {   // the number eases to its new value instead of jumping
    if (!l || l.mate != null) { cancelAnimationFrame(ev.raf); ev.raf = 0; ev.has = false; paintEval(fmtEval(l)); return; }
    if (ev.has && live.eval && Math.abs(l.cp / 100 - ev.target) > 0.25 && live.eval.animate) live.eval.animate([{ transform: 'scale(1.07)' }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.22,1,.36,1)' });
    ev.target = l.cp / 100;
    if (!ev.has) { ev.has = true; ev.cur = ev.target; }
    const step = () => {
      ev.cur += (ev.target - ev.cur) * 0.28;
      if (Math.abs(ev.target - ev.cur) < 0.005) { ev.cur = ev.target; ev.raf = 0; } else ev.raf = requestAnimationFrame(step);
      paintEval(fmtCp(ev.cur));
    };
    if (!ev.raf) { if (ev.cur === ev.target) paintEval(fmtCp(ev.cur)); else ev.raf = requestAnimationFrame(step); }
  }
  let refreshTimer = 0;
  function refreshLive() { if (!refreshTimer) refreshTimer = setTimeout(() => { refreshTimer = 0; doRefresh(); }, 80); }
  function doRefresh() {
    const l1 = run.lines[1];
    showEval(l1);
    // Big best-move card (main thing when panel is open)
    if (live.mainMv) {
      if (l1 && l1.pv && l1.pv[0]) {
        const u = l1.pv[0];
        let lab = u.slice(0, 2) + ' → ' + u.slice(2, 4) + (u[4] ? '=' + u[4] : '');
        
        live.mainMv.textContent = lab;
        live.mainMv.className = 'mv';
      } else {
        live.mainMv.textContent = engine.busy || run.status ? (run.status || 'Thinking…') : 'Waiting for move…';
        live.mainMv.className = 'mv mvempty';
      }
      if (live.mainEval) live.mainEval.textContent = fmtEval(l1);
      if (live.mainDepth) live.mainDepth.textContent = (run.depth || (l1 && l1.depth) || '—');
    }
    if (l1 && run.key) {   // eval history for the sparkline
      const last = run.hist[run.hist.length - 1], sh = evalShare(l1);
      if (last && last.k === run.key) last.s = sh; else { run.hist.push({ k: run.key, s: sh }); if (run.hist.length > 150) run.hist.shift(); }
    }
    if (!live.eval || S.tab !== 'Engine') return;
    { const hs = run.hist, n = hs.length, ln = live.spark.querySelector('.ln'), ar = live.spark.querySelector('.area');
      if (n >= 2) { const d = 'M' + hs.map((e, i) => (i / (n - 1) * 300).toFixed(1) + ' ' + (56 - e.s * 56).toFixed(1)).join('L'); ln.setAttribute('d', d); ar.setAttribute('d', d + 'L300 56L0 56Z'); }
      else { ln.setAttribute('d', ''); ar.setAttribute('d', ''); } }
    showEval(l1);
    if (l1 && l1.wdl) { live.fill.style.width = (l1.wdl[0] / 10).toFixed(1) + '%'; live.draw.style.width = (l1.wdl[1] / 10).toFixed(1) + '%'; }   // white wins | draw | black wins
    else { live.fill.style.width = (evalShare(l1) * 100).toFixed(1) + '%'; live.draw.style.width = '0%'; }
    const wdlEl = live.fill.parentElement; if (wdlEl) wdlEl.classList.toggle('busy', engine.busy);
    const st = parseFen(run.fen);
    const mat = st ? material(st.g) : null;
    const who = !l1 ? '' : l1.mate != null ? `Mate in ${Math.abs(l1.mate)} for ${l1.mate > 0 ? 'White' : 'Black'}` : l1.cp > 30 ? 'White is better' : l1.cp < -30 ? 'Black is better' : 'Roughly equal';
    const wd = l1 && l1.wdl ? `W ${Math.round(l1.wdl[0] / 10)}% · D ${Math.round(l1.wdl[1] / 10)}% · L ${Math.round(l1.wdl[2] / 10)}%` : '';
    live.cap.textContent = [who, wd, l1 ? 'best ' + l1.pv[0] : '', mat == null ? '' : 'board material ' + (mat === 0 ? 'equal' : (mat > 0 ? 'White +' : 'Black +') + Math.abs(mat))].filter(Boolean).join(' · ');
    live.info.textContent = infoText();
    const opn = openingName();
    if (live.cap && opn) {
      // prefix opening into caption when present
    }
    if (typeof footL !== 'undefined' && footL) {
      const base = `${engine.name || 'engine'}${run.depth ? ' · depth ' + run.depth : ''}${run.nps ? ' · ' + (run.nps / 1000 | 0) + 'k nps' : ''}`;
      footL.textContent = opn ? opn + ' · ' + base : base;
    }
    const colours = [S.c1, S.c2, S.c3];
    live.rows.forEach((r, idx) => {
      const l = run.lines[idx + 1];
      const on = S.showPv && idx < S.multiPv && l;
      r.root.style.display = on ? 'flex' : 'none';
      if (!on) return;
      r.dot.style.background = colours[idx];
      r.ev.textContent = fmtEval(l);
      const st2 = S.showMat ? lineStats(l) : null;
      if (st2 && st2.plies) {
        r.chip.style.display = ''; r.chip.className = 'mchip ' + (st2.gain > 0 ? 'pos' : st2.gain < 0 ? 'neg' : '');
        r.chip.textContent = 'mat ' + fmtMat(st2.gain); r.chip.title = `material change over ${st2.plies} plies, side to move's view`;
      } else r.chip.style.display = 'none';
      r.pv.textContent = l.pv.slice(0, 7).join(' ');
    });
  }

  const closeBtn = h('button', { class: 'ibtn', text: '✕', title: 'Close (back to the small button)' });
  const lockBtn = h('button', { class: 'ibtn', title: 'Lock the panel: no dragging, no accidental clicks' });
  const launchDot = h('span', { class: 'ld' });
  const launchBadge = h('span', { class: 'lb', text: '—' });
  const launcher = h('button', { class: 'launch', title: 'Open Skid Client' }, h('img', { src: LOGO, alt: '' }), launchDot, launchBadge);
  function popIn(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  // Prefer visualViewport on iPad/iOS (innerWidth alone can be wrong / off-screen)
  function viewSize() {
    const vv = window.visualViewport;
    const w = Math.max(320, Math.floor((vv && vv.width) || innerWidth || document.documentElement.clientWidth || 1024));
    const h = Math.max(320, Math.floor((vv && vv.height) || innerHeight || document.documentElement.clientHeight || 768));
    return { w, h };
  }
  function safeLauncherPos() {
    const { w, h } = viewSize();
    const margin = 12;
    const size = 56;
    let x = S.launcherX, y = S.launcherY;
    // Default: top-right, away from the board center
    if (x == null || !isFinite(x)) x = Math.max(margin, w - size - 20);
    if (y == null || !isFinite(y)) y = margin + 20;

    // If the button sits over the board, push it to the nearest free edge
    try {
      const b = typeof domBoard === 'function' ? domBoard() : null;
      if (b) {
        const r = b.getBoundingClientRect();
        const cx = x + size / 2, cy = y + size / 2;
        const over = cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
        if (over) {
          // Prefer right of board, else left, else above
          if (r.right + size + margin <= w) x = r.right + 10;
          else if (r.left - size - margin >= 0) x = r.left - size - 10;
          else x = Math.max(margin, w - size - margin);
          if (y + size > r.top && y < r.bottom) {
            if (r.top - size - margin >= 0) y = r.top - size - 8;
            else y = Math.min(r.bottom + 8, h - size - margin);
          }
        }
      }
    } catch (_) {}

    S.launcherX = clamp(x, margin, w - size - margin);
    S.launcherY = clamp(y, margin, h - size - margin);
    return { w, h, size };
  }
  function layout() {
    try { backdrop.classList.toggle('show', !!S.open); } catch (_) {}

    const { w, h, size } = safeLauncherPos();
    if (S.open && w < 700) {
      // Phone / narrow: keep centered so you don't need to drag
      const pw = Math.min(400, w - 16);
      S.panelX = Math.max(8, Math.round((w - pw) / 2));
      panel.style.width = pw + 'px';
    }
    panel.style.left = clamp(S.panelX, 0, w - 60) + 'px';
    panel.style.top = clamp(S.panelY, 0, h - 40) + 'px';
    launcher.style.left = S.launcherX + 'px';
    launcher.style.top = S.launcherY + 'px';
    launcher.style.width = size + 'px';
    launcher.style.height = size + 'px';
    launcher.style.zIndex = '2147483647';
    launcher.style.pointerEvents = 'auto';
    launcher.style.position = 'fixed';
    if (S.open && layout.was === false) popIn(panel);
    if (!S.open && layout.was === true) popIn(launcher);
    layout.was = !!S.open;
    if (S.open) {
      if (layout.closing) { clearTimeout(layout.closing); layout.closing = undefined; }
      panel.classList.remove('out');
      panel.style.display = 'block';
      panel.style.opacity = '1';
      panel.style.pointerEvents = 'auto';
      try { host.style.pointerEvents = 'auto'; } catch (_) {}
      requestAnimationFrame(moveInd);
    } else if (layout.closing === undefined && panel.style.display === 'block') {
      panel.classList.add('out');
      layout.closing = setTimeout(() => {
        layout.closing = undefined;
        if (!S.open) {
          panel.style.display = 'none';
          panel.classList.remove('out');
          try { host.style.pointerEvents = 'none'; } catch (_) {}
        }
      }, 190);
    } else if (layout.closing === undefined) {
      panel.style.display = 'none';
      try { host.style.pointerEvents = 'none'; } catch (_) {}
    }
    launcher.style.display = S.open ? 'none' : 'grid';
    launcher.style.visibility = 'visible';
    launcher.style.opacity = '1';
    launcher.style.pointerEvents = 'auto';
    panel.classList.toggle('locked', !!S.locked);
    panel.classList.toggle('fade', !!S.fadeIdle);
    launcher.classList.toggle('locked', !!S.locked);
    lockBtn.textContent = S.locked ? '🔒' : '🔓';
    lockBtn.classList.toggle('on', !!S.locked);
  }
  lockBtn.addEventListener('click', () => { S.locked = !S.locked; save(); layout(); });
  let openedAt = 0;
  function openPanel() {
    if (layout.closing) { clearTimeout(layout.closing); layout.closing = undefined; }
    openedAt = Date.now();
    S.open = true;
    S.tab = 'Engine'; // main move is on Engine tab
    const vs = viewSize();
    // Center panel — no dragging needed on mobile / website
    const pw = Math.min(400, vs.w - 16);
    S.panelX = Math.max(8, Math.round((vs.w - pw) / 2));
    S.panelY = Math.max(8, Math.round(vs.h * 0.12));
    try { host.style.pointerEvents = 'auto'; } catch (_) {}
    save();
    build();
    layout();
    try {
      panel.style.display = 'block';
      panel.style.opacity = '1';
      panel.classList.remove('out');
      panel.style.width = pw + 'px';
    } catch (_) {}
    try { shadow.querySelectorAll('.sc-sounds-acc').forEach((el) => el.removeAttribute('open')); } catch (_) {}
    try { refreshLive(); } catch (_) {}
  }
  function closePanel() {
    if (Date.now() - openedAt < 250) return;
    S.open = false;
    try { host.style.pointerEvents = 'none'; } catch (_) {}
    save();
    layout();
  }
  closeBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); });
  closeBtn.onclick = (e) => { e.stopPropagation(); openedAt = 0; closePanel(); };

  // Open on tap/click — high threshold so tiny finger jitter still counts as open
  let launchPtr = null, handledPointerUp = false;
  launcher.addEventListener('pointerdown', (e) => {
    try { e.preventDefault(); e.stopPropagation(); } catch (_) {}
    try { launcher.setPointerCapture(e.pointerId); } catch (_) {}
    handledPointerUp = false;
    launchPtr = {
      id: e.pointerId,
      sx: e.clientX, sy: e.clientY,
      ox: S.launcherX, oy: S.launcherY,
      moved: false,
    };
  }, { passive: false });
  launcher.addEventListener('pointermove', (e) => {
    if (!launchPtr || e.pointerId !== launchPtr.id) return;
    const dist = Math.hypot(e.clientX - launchPtr.sx, e.clientY - launchPtr.sy);
    if (dist < 14) return; // ignore jitter
    if (S.locked) return;
    launchPtr.moved = true;
    S.launcherX = launchPtr.ox + e.clientX - launchPtr.sx;
    S.launcherY = launchPtr.oy + e.clientY - launchPtr.sy;
    layout();
  });
  function endLaunchPtr(e) {
    if (!launchPtr || (e && e.pointerId !== launchPtr.id)) return;
    const wasMoved = launchPtr.moved;
    launchPtr = null;
    handledPointerUp = true;
    try { launcher.releasePointerCapture(e.pointerId); } catch (_) {}
    if (wasMoved) { save(); return; }
    openPanel();
  }
  launcher.addEventListener('pointerup', endLaunchPtr);
  launcher.addEventListener('pointercancel', (e) => {
    if (launchPtr && e && e.pointerId === launchPtr.id) {
      launchPtr = null;
      try { launcher.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  });
  // Backup: plain click (desktop + some WebViews)
  launcher.addEventListener('click', (e) => {
    try { e.preventDefault(); e.stopPropagation(); } catch (_) {}
    if (handledPointerUp) { handledPointerUp = false; return; }
    if (launchPtr) return;
    openPanel();
  });

  const header = h('div', { class: 'head' }, statusDot, h('img', { class: 'logo', src: LOGO, alt: '' }), h('div', { class: 'title' }, h('div', { class: 't1' }, 'Skid Client', h('small', { text: '5.1.0' })), headSub), headChip, lockBtn, closeBtn);
  header.addEventListener('pointerdown', (e) => {
    if (S.locked || (e.target.closest && e.target.closest('.ibtn'))) return;
    const dx = e.clientX - S.panelX, dy = e.clientY - S.panelY;
    header.style.cursor = 'grabbing';
    const move = (m) => { S.panelX = m.clientX - dx; S.panelY = m.clientY - dy; layout(); };
    const up = () => { header.style.cursor = 'grab'; removeEventListener('pointermove', move); removeEventListener('pointerup', up); save(); };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  });

  const footL = h('span', { text: '' }), footR = h('span', { text: 'Alt+H panel · Alt+E engine · Alt+A arrows' });
  const foot = h('div', { class: 'foot' }, footL, footR);
  const toastEl = h('div', { class: 'toast' });
  let toastTimer = 0;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600); }
  panel.append(header, h('div', { class: 'main' }, tabsEl, body), foot, toastEl);

  shadow.append(h('style', { text: CSS }), backdrop, panel);
  // Launcher lives on document (not shadow) so board squares can't cover it
  const launchStyle = h('style', { id: 'kca-launch-css', text: `
    #kca-launch-btn{all:unset;position:fixed;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;cursor:pointer;
      font-size:22px;color:#fff;z-index:2147483647 !important;pointer-events:auto !important;
      background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--accent,#7c5cff) 70%,#fff),var(--accent,#7c5cff));
      box-shadow:0 8px 28px rgba(0,0,0,.55),0 0 0 2px rgba(255,255,255,.25);user-select:none;touch-action:none;
      -webkit-tap-highlight-color:transparent;isolation:isolate}
    #kca-launch-btn.locked{cursor:default}
    #kca-launch-btn img{width:100%;height:100%;border-radius:50%;object-fit:cover;pointer-events:none}
    #kca-launch-btn .lb{position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);font:800 10px system-ui,sans-serif;
      background:#14141a;color:#fff;border:1px solid rgba(255,255,255,.25);padding:1px 6px;border-radius:999px;white-space:nowrap;pointer-events:none}
    #kca-launch-btn .ld{position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;border:2px solid #14141a;background:#e5534b;pointer-events:none}
    #kca-launch-btn:active{transform:scale(.95)}
  ` });
  launcher.id = 'kca-launch-btn';
  try { document.documentElement.append(launchStyle, launcher); } catch (_) { shadow.append(launcher); }



  // ───────────────────────── move ratings (Brilliant → Blunder) ─────────────────────────



  // Custom move samples (user-provided producer tags)
  const SFX_SAMPLES = {
    brilliant: 'data:audio/mpeg;base64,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',
  };

  // ───────────────────────── producer-tag move sounds (Web Audio) ─────────────────────────
  const sfx = {
    ctx: null,
    unlock() {
      try {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
      } catch (_) {}
      return this.ctx;
    },
    vol() { return Math.max(0, Math.min(1, S.soundVolume == null ? 0.55 : S.soundVolume)); },
    // Tiny noise burst for texture
    noise(ctx, t0, dur, gain) {
      const n = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      src.connect(g); g.connect(ctx.destination);
      src.start(t0); src.stop(t0 + dur + 0.02);
    },
    tone(ctx, { f, t0, dur, type, a, peak, end, detune }) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(f, t0);
      if (detune) o.detune.setValueAtTime(detune, t0);
      const pk = peak != null ? peak : 0.2;
      const en = end != null ? end : 0.001;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, pk), t0 + (a != null ? a : 0.01));
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, en), t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.03);
      return o;
    },
    // Soft board place — clean click + low thump
    playMove() {
      const ctx = this.unlock(); if (!ctx || !S.moveSounds) return;
      const t0 = ctx.currentTime + 0.01, v = this.vol();
      this.tone(ctx, { f: 180, t0, dur: 0.09, type: 'sine', peak: 0.18 * v, end: 0.001 });
      this.tone(ctx, { f: 620, t0, dur: 0.05, type: 'triangle', peak: 0.08 * v, end: 0.001 });
      this.noise(ctx, t0, 0.03, 0.04 * v);
    },
    // Play a sample (data URI / URL) at current volume
    playSample(src) {
      if (!S.moveSounds || !src) return false;
      try {
        const a = new Audio(src);
        a.volume = this.vol();
        a.play().catch(() => {});
        return true;
      } catch (_) { return false; }
    },
    // Producer-tag stingers per classification
    play(key) {
      try {
        const custom = S.soundCustom && S.soundCustom[key];
        if (custom) {
          this.unlock();
          const a = new Audio(custom);
          a.volume = Math.max(0, Math.min(1, S.soundVolume != null ? S.soundVolume : 0.55));
          a.play().catch(() => {});
          return;
        }
      } catch (_) {}

      if (!S.moveSounds) return;
      const k = key || 'move';
      // Prefer real sample when available (e.g. user Brilliant tag)
      if (SFX_SAMPLES[k] && this.playSample(SFX_SAMPLES[k])) return;

      const ctx = this.unlock(); if (!ctx) return;
      const t0 = ctx.currentTime + 0.015, v = this.vol();

      if (k === 'brilliant') {
        // Fallback synth if sample missing
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(ctx, { f, t0: t0 + i * 0.05, dur: 0.28 - i * 0.03, type: 'sine', peak: 0.16 * v, a: 0.008 });
          this.tone(ctx, { f: f * 2, t0: t0 + i * 0.05, dur: 0.18, type: 'triangle', peak: 0.04 * v, a: 0.01 });
        });
        this.noise(ctx, t0, 0.08, 0.05 * v);
        return;
      }
      if (k === 'great') {
        // Confident two-note tag
        this.tone(ctx, { f: 392, t0, dur: 0.14, type: 'sine', peak: 0.2 * v });
        this.tone(ctx, { f: 587.33, t0: t0 + 0.09, dur: 0.22, type: 'sine', peak: 0.18 * v });
        this.tone(ctx, { f: 784, t0: t0 + 0.09, dur: 0.18, type: 'triangle', peak: 0.06 * v });
        return;
      }
      if (k === 'best') {
        // Clean major hit
        this.tone(ctx, { f: 440, t0, dur: 0.16, type: 'sine', peak: 0.2 * v });
        this.tone(ctx, { f: 554.37, t0: t0 + 0.04, dur: 0.2, type: 'sine', peak: 0.14 * v });
        this.tone(ctx, { f: 659.25, t0: t0 + 0.08, dur: 0.24, type: 'triangle', peak: 0.1 * v });
        return;
      }
      if (k === 'excellent') {
        this.tone(ctx, { f: 493.88, t0, dur: 0.14, type: 'sine', peak: 0.16 * v });
        this.tone(ctx, { f: 659.25, t0: t0 + 0.07, dur: 0.18, type: 'sine', peak: 0.12 * v });
        return;
      }
      if (k === 'good') {
        this.tone(ctx, { f: 349.23, t0, dur: 0.12, type: 'sine', peak: 0.14 * v });
        this.tone(ctx, { f: 440, t0: t0 + 0.05, dur: 0.14, type: 'triangle', peak: 0.09 * v });
        return;
      }
      if (k === 'book') {
        this.tone(ctx, { f: 300, t0, dur: 0.1, type: 'triangle', peak: 0.1 * v });
        this.tone(ctx, { f: 450, t0: t0 + 0.06, dur: 0.1, type: 'sine', peak: 0.08 * v });
        return;
      }
      if (k === 'inaccuracy') {
        // Soft warning wobble
        this.tone(ctx, { f: 320, t0, dur: 0.18, type: 'sine', peak: 0.14 * v });
        this.tone(ctx, { f: 280, t0: t0 + 0.08, dur: 0.16, type: 'triangle', peak: 0.1 * v });
        return;
      }
      if (k === 'mistake') {
        this.tone(ctx, { f: 220, t0, dur: 0.2, type: 'sawtooth', peak: 0.08 * v });
        this.tone(ctx, { f: 185, t0: t0 + 0.1, dur: 0.22, type: 'sine', peak: 0.12 * v });
        this.noise(ctx, t0, 0.06, 0.05 * v);
        return;
      }
      if (k === 'miss') {
        this.tone(ctx, { f: 200, t0, dur: 0.16, type: 'square', peak: 0.06 * v });
        this.tone(ctx, { f: 150, t0: t0 + 0.12, dur: 0.2, type: 'sine', peak: 0.1 * v });
        return;
      }
      if (k === 'blunder') {
        // Deep dissonant drop tag
        this.tone(ctx, { f: 180, t0, dur: 0.12, type: 'sawtooth', peak: 0.1 * v });
        this.tone(ctx, { f: 140, t0: t0 + 0.08, dur: 0.28, type: 'sine', peak: 0.16 * v });
        this.tone(ctx, { f: 110, t0: t0 + 0.16, dur: 0.32, type: 'triangle', peak: 0.12 * v });
        this.noise(ctx, t0, 0.1, 0.07 * v);
        return;
      }
      // default place
      this.playMove();
    },
    // Preview for settings UI
    preview(key) { this.play(key || 'best'); },
  };
  // Unlock audio on first user gesture
  addEventListener('pointerdown', () => sfx.unlock(), { once: true, passive: true });
  addEventListener('keydown', () => sfx.unlock(), { once: true, passive: true });

  // ───────────────────────── move ratings (Chess.com-style EP + official icons) ─────────────────────────
  // Expected-points thresholds mirror Chess.com Game Review (approx.):
  // Best 0, Excellent ≤0.02, Good ≤0.05, Inaccuracy ≤0.10, Mistake ≤0.20, Blunder >0.20
  // Brilliant = near-best + real material sac; Great = critical only-move (big gap to 2nd).
  const RATING_DEFS = {
    brilliant:  { label: 'Brilliant',  color: '#1baca6', glow: 'rgba(27,172,166,.55)', kind: '!!' },
    great:      { label: 'Great',      color: '#5c8bb0', glow: 'rgba(92,139,176,.5)', kind: '!' },
    best:       { label: 'Best',       color: '#81b64c', glow: 'rgba(129,182,76,.5)', kind: 'star' },
    excellent:  { label: 'Excellent',  color: '#96bc4b', glow: 'rgba(150,188,75,.45)', kind: 'check' },
    good:       { label: 'Good',       color: '#95b776', glow: 'rgba(149,183,118,.4)', kind: 'thumb' },
    book:       { label: 'Book',       color: '#a28b5e', glow: 'rgba(162,139,94,.4)', kind: 'book' },
    inaccuracy: { label: 'Inaccuracy', color: '#f7c631', glow: 'rgba(247,198,49,.5)', kind: '?!' },
    mistake:    { label: 'Mistake',    color: '#e6912c', glow: 'rgba(230,145,44,.5)', kind: '?' },
    miss:       { label: 'Miss',       color: '#e4572e', glow: 'rgba(228,87,46,.5)', kind: 'miss' },
    blunder:    { label: 'Blunder',    color: '#ca3431', glow: 'rgba(202,52,49,.55)', kind: '??' },
  };

  // Official-style circular logos (Chess.com-like icons)
  function ratingLogoSvg(kind, color) {
    const svg = (inner) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="56" height="56">` +
      `<defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".35"/></filter></defs>` +
      `<circle cx="32" cy="32" r="30" fill="${color}" filter="url(#s)"/>` +
      `<circle cx="32" cy="32" r="30" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/>` +
      inner + `</svg>`;
    if (kind === '!!') return svg(`<text x="32" y="42" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="900" font-size="28" fill="#fff">!!</text>`);
    if (kind === '!') return svg(`<text x="32" y="44" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="900" font-size="34" fill="#fff">!</text>`);
    if (kind === 'star') return svg(`<path fill="#fff" d="M32 14l5.2 10.6 11.7 1.7-8.5 8.3 2 11.6L32 40.8 21.6 46.2l2-11.6-8.5-8.3 11.7-1.7z"/>`);
    if (kind === 'check') return svg(`<path fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M18 33l10 10 18-20"/>`);
    if (kind === 'thumb') return svg(`<path fill="#fff" d="M26 54h-8V28h8v26zm4-26c0-2 1-4 3-5l7-4V14c0-3 2-5 5-5h2v8l-6 10h13c3 0 5 2 5 5l-3 16c-1 4-4 6-8 6H30V28z"/>`);
    if (kind === 'book') return svg(`<path fill="#fff" d="M16 14h14c4 0 7 2 7 6v28c-3-2-6-3-9-3H16V14zm32 0H34c-4 0-7 2-7 6v28c3-2 6-3 9-3h12V14z"/>`);
    if (kind === '?!') return svg(`<text x="32" y="42" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="900" font-size="24" fill="#1a1a1a">?!</text>`);
    if (kind === '?') return svg(`<text x="32" y="44" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="900" font-size="34" fill="#fff">?</text>`);
    if (kind === 'miss') return svg(`<path fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" d="M20 20l24 24M44 20L20 44"/>`);
    if (kind === '??') return svg(`<text x="32" y="42" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="900" font-size="26" fill="#fff">??</text>`);
    return svg(`<text x="32" y="42" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-weight="800" font-size="18" fill="#fff">•</text>`);
  }

  const ratingHost = h('div', { id: 'kca-rating-host', style: 'position:fixed;inset:0;pointer-events:none;z-index:2147483645;overflow:hidden' });
  const ratingStyle = h('style', { id: 'kca-rating-css', text: `
    @keyframes kcaRateIn{0%{opacity:0;transform:translate(-50%,-40%) scale(.4)}55%{opacity:1;transform:translate(-50%,-50%) scale(1.12)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
    @keyframes kcaRateOut{to{opacity:0;transform:translate(-50%,-70%) scale(.75)}}
    @keyframes kcaRing{0%{opacity:.95;transform:scale(.5)}100%{opacity:0;transform:scale(2.1)}}
    @keyframes kcaSpark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}}
    @keyframes kcaLogoPop{0%{transform:scale(.5) rotate(-8deg)}60%{transform:scale(1.08) rotate(2deg)}100%{transform:scale(1) rotate(0)}}
    .kca-rate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;
      animation:kcaRateIn .48s cubic-bezier(.22,1,.36,1) both;filter:drop-shadow(0 12px 28px rgba(0,0,0,.65));
      z-index:2147483645;isolation:isolate;pointer-events:none}
    .kca-rate.out{animation:kcaRateOut .38s ease forwards}
    .kca-rate .logo{width:52px;height:52px;animation:kcaLogoPop .5s cubic-bezier(.22,1,.36,1) both;
      border-radius:50%;box-shadow:0 0 0 3px rgba(0,0,0,.45),0 8px 20px rgba(0,0,0,.55);background:rgba(0,0,0,.15)}
    .kca-rate .logo svg{display:block;width:52px;height:52px}
    .kca-rate .lab{font:800 12px/1 system-ui,sans-serif;color:#fff;letter-spacing:.5px;text-transform:uppercase;
      text-shadow:0 2px 10px rgba(0,0,0,.75);padding:5px 11px;border-radius:999px;background:rgba(0,0,0,.72);
      border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(6px)}
    .kca-rate .sub{font:700 11px/1.2 system-ui,sans-serif;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.85);
      padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.14);white-space:nowrap}
    .kca-rate .piece-chip{font:800 12px/1 system-ui,sans-serif;color:#fff;letter-spacing:.3px;
      padding:5px 10px;border-radius:999px;background:var(--rc);border:1px solid rgba(255,255,255,.25);
      box-shadow:0 4px 14px rgba(0,0,0,.4);text-shadow:0 1px 4px rgba(0,0,0,.35)}
    .kca-ring{position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;
      border:3px solid var(--rc);animation:kcaRing 1s ease-out forwards;opacity:0;z-index:2147483644}
    .kca-spark{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:var(--rc);
      box-shadow:0 0 10px var(--glow);animation:kcaSpark .75s ease-out forwards;z-index:2147483644}
  ` });

  function scoreOfLine(l, povTurn) {
    if (!l) return null;
    const sign = povTurn === 'b' ? -1 : 1;
    if (l.mate != null) {
      const m = l.mate * sign;
      return m > 0 ? 10000 - m : -10000 - m;
    }
    return l.cp == null ? null : l.cp * sign;
  }

  // cp (side-to-move POV) → win probability ≈ Chess.com expected points for the side to move
  function cpToWinProb(cp) {
    if (cp == null) return 0.5;
    if (Math.abs(cp) >= 10000) return cp > 0 ? 1 : 0;
    // logistic: 1 / (1 + exp(-cp/400))  — matches common engine→WDL maps
    return 1 / (1 + Math.exp(-cp / 400));
  }

  function uciBetween(fenA, fenB) {
    const a = parseFen(fenA), b = parseFen(fenB);
    if (!a || !b) return null;
    const from = [], to = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const pa = a.g[y][x], pb = b.g[y][x];
      if (pa !== pb) {
        if (pa && !pb) from.push({ x, y, p: pa });
        else if (!pa && pb) to.push({ x, y, p: pb });
        else if (pa && pb) { from.push({ x, y, p: pa }); to.push({ x, y, p: pb }); }
      }
    }
    if (from.length === 1 && to.length === 1) {
      const f = from[0], tt = to[0];
      let promo = '';
      if (f.p.toLowerCase() !== tt.p.toLowerCase()) promo = tt.p.toLowerCase();
      return String.fromCharCode(97 + f.x) + (8 - f.y) + String.fromCharCode(97 + tt.x) + (8 - tt.y) + promo;
    }
    if (from.length === 2 && to.length === 2) {
      const k = from.find(z => z.p.toLowerCase() === 'k');
      if (k) {
        const kt = to.find(z => z.p.toLowerCase() === 'k');
        if (kt) return String.fromCharCode(97 + k.x) + (8 - k.y) + String.fromCharCode(97 + kt.x) + (8 - kt.y);
      }
    }
    return null;
  }

  // Chess.com-like classification using expected-points loss
  function classifyMove(bestSc, playedSc, playedIsBest, secondSc, sac) {
    if (bestSc == null) return playedIsBest ? 'best' : 'good';
    const bestWP = cpToWinProb(bestSc);
    const playWP = playedSc == null ? Math.max(0, bestWP - 0.35) : cpToWinProb(playedSc);
    const epLoss = Math.max(0, bestWP - playWP); // expected points lost

    // Brilliant: good sac that stays near best
    if (sac >= 2 && epLoss <= 0.03 && (playedIsBest || epLoss <= 0.02)) return 'brilliant';

    // Great: critical only-move (big gap to second best) and you found it
    if (playedIsBest && secondSc != null) {
      const gap = bestWP - cpToWinProb(secondSc);
      if (gap >= 0.08) return 'great';
    }

    if (playedIsBest || epLoss <= 0.005) return 'best';
    if (epLoss <= 0.02) return 'excellent';
    if (epLoss <= 0.05) return 'good';
    if (epLoss <= 0.10) return 'inaccuracy';
    if (epLoss <= 0.20) return 'mistake';
    // Miss: left a big chance on the table (not necessarily game-losing yet)
    if (epLoss <= 0.35 && bestWP >= 0.65) return 'miss';
    return 'blunder';
  }

  let pendingRating = null;
  function finalizeRating(prevFen, newFen, uci, prevLines, postBestLine) {
    if (!S.moveRatings) return;
    const moverTurn = (prevFen.split(' ')[1] || 'w');
    const best = prevLines && prevLines[1];
    const second = prevLines && prevLines[2];
    const bestSc = scoreOfLine(best, moverTurn);
    const secondSc = scoreOfLine(second, moverTurn);

    let played = null, playedIdx = 0;
    if (prevLines) {
      for (let i = 1; i <= 7; i++) {
        const l = prevLines[i];
        if (l && l.pv && l.pv[0] === uci) { played = l; playedIdx = i; break; }
      }
    }

    // Use MultiPV line if matched, otherwise use post-move engine eval (same moverTurn POV!)
    let playedSc = played ? scoreOfLine(played, moverTurn) : scoreOfLine(postBestLine, moverTurn);
    if (playedSc == null && bestSc != null) playedSc = bestSc - 35;

    // Material sac along the played (or best) line
    let sac = 0;
    try {
      const line = played || best;
      if (line && line.pv) {
        const st = pvMaterialGain(prevFen, line.pv, 6);
        if (st) sac = Math.max(0, -st.gain);
      }
    } catch (_) {}

    const isBestMove = playedIdx === 1 || (best && best.pv && best.pv[0] === uci);
    const key = classifyMove(bestSc, playedSc, isBestMove, secondSc, sac);
    run.lastRating = key;
    try { sfx.play(key); } catch (_) {}
    showMoveRating(key, uci, {
      epLoss: bestSc != null && playedSc != null ? Math.max(0, cpToWinProb(bestSc) - cpToWinProb(playedSc)) : null,
      playedIdx,
      prevFen,
      newFen,
    });
    try { pushRatedMove(uci, key); } catch (_) {}
  }

  function ratePlayedMove(prevFen, newFen, prevLines) {
    if (!S.moveRatings) return;
    const uci = uciBetween(prevFen, newFen);
    if (!uci) return;
    run.lastUci = uci;

    // Check if the played move is already in prevLines
    let matched = false;
    if (prevLines) {
      for (let i = 1; i <= 7; i++) {
        const l = prevLines[i];
        if (l && l.pv && l.pv[0] === uci) { matched = true; break; }
      }
    }
    if (matched) {
      pendingRating = null;
      finalizeRating(prevFen, newFen, uci, prevLines, null);
    } else {
      // Wait for the new position's engine search to reach depth >= 6 so we rate accurately instead of guessing a Mistake
      pendingRating = {
        prevFen,
        newFen,
        newKey: newFen.split(' ').slice(0, 4).join(' '),
        uci,
        prevLines: Object.assign({}, prevLines),
        at: Date.now(),
      };
    }
  }

  function squareCenterPx(sq) {
    const b = domBoard();
    if (!b || !sq) return null;
    const rect = b.getBoundingClientRect();
    const flipped = boardFlipped(b);
    const file = sq.charCodeAt(0) - 97, rank = +sq[1] - 1;
    const fx = flipped ? 7 - file : file;
    const fy = flipped ? rank : 7 - rank;
    return { x: rect.left + (fx + 0.5) * rect.width / 8, y: rect.top + (fy + 0.5) * rect.height / 8, s: rect.width / 8 };
  }

  function pieceNameFromFen(fen, sq) {
    try {
      if (!fen || !sq || !/^[a-h][1-8]$/.test(sq)) return '';
      const file = sq.charCodeAt(0) - 97, rank = +sq[1];
      const rows = fen.split(/\s+/)[0].split('/');
      if (rows.length !== 8) return '';
      const row = rows[8 - rank];
      let col = 0;
      for (const ch of row) {
        if (/[1-8]/.test(ch)) { col += +ch; continue; }
        if (col === file) {
          const names = { p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King' };
          const nm = names[ch.toLowerCase()] || ch;
          return (ch === ch.toUpperCase() ? 'White ' : 'Black ') + nm;
        }
        col += 1;
      }
    } catch (_) {}
    return '';
  }

  function showMoveRating(key, uci, meta) {
    const def = RATING_DEFS[key] || RATING_DEFS.good;
    const from = uci && uci.length >= 4 ? uci.slice(0, 2) : null;
    const to = uci && uci.length >= 4 ? uci.slice(2, 4) : null;
    const pos = squareCenterPx(to) || { x: innerWidth / 2, y: innerHeight * 0.35, s: 64 };
    while (ratingHost.firstChild) ratingHost.firstChild.remove();

    // Sit on the TOP-RIGHT corner of the destination square so the piece doesn't cover the badge
    const s = pos.s || 64;
    const badgeX = pos.x + s * 0.38;
    const badgeY = pos.y - s * 0.42;

    const wrap = h('div', { class: 'kca-rate' });
    wrap.style.left = badgeX + 'px';
    wrap.style.top = badgeY + 'px';
    wrap.style.setProperty('--rc', def.color);
    wrap.style.setProperty('--glow', def.glow);

    const logo = h('div', { class: 'logo' });
    logo.innerHTML = ratingLogoSvg(def.kind, def.color);

    // Which piece moved (from prev fen on the from-square)
    let pieceTxt = '';
    try {
      const prevFen = (meta && meta.prevFen) || (pendingRating && pendingRating.prevFen) || null;
      // After the move the piece is on `to`; prefer that, else from-square on prev fen
      pieceTxt = pieceNameFromFen((meta && meta.newFen) || null, to)
        || pieceNameFromFen(prevFen, from)
        || '';
    } catch (_) {}

    const lab = h('div', { class: 'lab', text: def.label });
    let subTxt = '';
    if (pieceTxt) subTxt = pieceTxt + (from && to ? '  ' + from + '→' + to : '');
    else if (from && to) subTxt = from + ' → ' + to + (uci[4] ? '=' + uci[4].toUpperCase() : '');
    if (meta && meta.epLoss != null) subTxt += (subTxt ? ' · ' : '') + '−' + (meta.epLoss * 100).toFixed(1) + ' EP';
    const sub = h('div', { class: 'sub', text: subTxt });

    if (pieceTxt) {
      const chip = h('div', { class: 'piece-chip', text: pieceTxt });
      wrap.append(logo, chip, lab, sub);
    } else {
      wrap.append(logo, lab, sub);
    }
    ratingHost.append(wrap);

    // Soft ring on the destination square center (under badge, still visible)
    if (S.ratingAnim) {
      const ring = h('div', { class: 'kca-ring' });
      ring.style.left = pos.x + 'px'; ring.style.top = pos.y + 'px';
      ring.style.setProperty('--rc', def.color);
      ratingHost.append(ring);
      const n = key === 'brilliant' || key === 'blunder' ? 14 : 10;
      for (let i = 0; i < n; i++) {
        const sp = h('div', { class: 'kca-spark' });
        const ang = (Math.PI * 2 * i) / n, dist = 30 + Math.random() * 40;
        sp.style.left = pos.x + 'px'; sp.style.top = pos.y + 'px';
        sp.style.setProperty('--rc', def.color);
        sp.style.setProperty('--glow', def.glow);
        sp.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
        sp.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
        sp.style.animationDelay = (i * 16) + 'ms';
        ratingHost.append(sp);
      }
    }
    try {
      toast(def.label + (pieceTxt ? ' · ' + pieceTxt : '') + (from && to ? ' · ' + from + '→' + to : ''));
    } catch (_) {}
    setTimeout(() => { wrap.classList.add('out'); }, 2000);
    setTimeout(() => { while (ratingHost.firstChild) ratingHost.firstChild.remove(); }, 2500);
  }


  // ───────────────────────── boot ─────────────────────────
  function mount() {
    document.documentElement.append(host, overlayHost, barHost, barLabel, ratingHost, accHost, logHost);
    document.head.append(privacyStyle, skinStyle, ratingStyle, titleStyle);
    // Keep launcher on <html> (above board), not trapped under squares
    try {
      if (launcher.parentNode !== document.documentElement) document.documentElement.append(launcher);
    } catch (_) {}
    safeLauncherPos();
    if (S.open) {
      // leave panel open if it was; still ensure launcher recovers when closed
    }
    skin(); applyPrivacy(); applyCustomTitles(); build(); layout(); applySkin();
    const relayout = () => { safeLauncherPos(); layout(); };
    addEventListener('resize', relayout, { passive: true });
    addEventListener('orientationchange', () => setTimeout(relayout, 250), { passive: true });
    if (window.visualViewport) {
      visualViewport.addEventListener('resize', relayout, { passive: true });
      visualViewport.addEventListener('scroll', relayout, { passive: true });
    }
  }

  addEventListener('keydown', (e) => {
    if (!e.altKey || typing()) return;
    const k = e.key.toLowerCase();
    if (k === 'h') { if (S.open) closePanel(); else openPanel(); }
    else if (k === 'e') { S.enabled = !S.enabled; save(); S.enabled ? requestAnalysis(true) : engine.halt(); renderOverlay(); build(); }
    else if (k === 'a') { S.arrows = !S.arrows; save(); renderOverlay(); build(); }
    else if (k === 'r') requestAnalysis(true);
    else if (k === 'k') { S.killSwitch = !S.killSwitch; applyKillSwitch(); build(); }
    else if (k === 's') { S.streamerMode = !S.streamerMode; applyStreamerMode(); build(); }
    else if (k === 'm') {
      if (!S.hotkeyMove || S.killSwitch) return;
      try {
        const prev = S.autoplay;
        S.autoplay = true;
        tryAutoplay();
        S.autoplay = prev;
      } catch (_) {}
    }
    else return;
    e.preventDefault();
  });

  let observed = null, observer = null, moveTimer = 0;
  function watchBoard() {
    const b = domBoard();
    if (b === observed) return;
    if (observer) observer.disconnect();
    observed = b;
    if (!b) return;
    observer = new MutationObserver(() => { clearTimeout(moveTimer); moveTimer = setTimeout(() => { if (S.autoAnalyse) requestAnalysis(false); }, 25); });
    observer.observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  mount();
  engine.start();

  let lastVersion = -1, lastNote = '', lastTest = 0;
  setInterval(() => {
    engine.watch();
    watchBoard();
    if (S.titleEnabled) applyCustomTitles();
    if (S.autoAnalyse) requestAnalysis(false);
    if (S.autoplay) { try { tryAutoplay(); } catch (_) {} }
    try { layoutAccuracy(); layoutMoveLog(); } catch (_) {}
    if (S.enabled && engine.ready && engine.state === 'idle' && run.key && !run.lines[1] && run.retries < 3 && Date.now() - engine.idleAt > 2500) { run.retries++; requestAnalysis(true); }
    statusDot.style.background = engine.ready ? (engine.busy ? '#ffc247' : '#5fd068') : '#e5534b';
    statusDot.style.color = statusDot.style.background;
    statusDot.classList.toggle('busy', engine.busy);
    statusDot.style.background = engine.ready ? (engine.busy ? '#fbbf24' : '#34d399') : '#f87171';
    headSub.textContent = engine.note || run.status || '';
    footL.textContent = `${engine.name || 'engine'}${run.depth ? ' · depth ' + run.depth : ''}${run.nps ? ' · ' + (run.nps / 1000 | 0) + 'k nps' : ''}`;
    if (engine.testSeq !== lastTest) { lastTest = engine.testSeq; if (lastTest) toast(`Engine OK · self-test ${engine.testMs} ms`); }
    if (engine.note !== lastNote) { lastNote = engine.note; if (lastNote) toast(lastNote); }
    launchDot.style.background = statusDot.style.background;
    if (run.version !== lastVersion) { lastVersion = run.version; refreshLive(); }
    else if (S.tab === 'Engine' && live.info) live.info.textContent = infoText();
  }, 350);

  (function frame(ts) { drawOverlay(ts); requestAnimationFrame(frame); })(0);
})();
