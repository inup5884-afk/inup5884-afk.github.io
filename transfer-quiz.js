/* File transfer for the quiz profiles only. Other application keys are untouched. */
(() => {
  'use strict';
  const KEY = 'hidamari.quiz.players.v1';
  const BACKUP = 'hidamari.quiz.players.v1.transfer-undo';
  const obj = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const count = value => Number.isSafeInteger(value) && value >= 0;
  const string = value => typeof value === 'string' && value.length > 0 && value.length <= 1024;
  function safeJson(value, depth = 0) {
    if (depth > 30) return false;
    if (value === null || typeof value === 'boolean') return true;
    if (typeof value === 'number') return Number.isFinite(value) && Number.isSafeInteger(value);
    if (typeof value === 'string') return value.length <= 100000;
    if (Array.isArray(value)) return value.length <= 50000 && value.every(v => safeJson(v, depth + 1));
    if (!obj(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) return false;
    const keys = Object.keys(value);
    return keys.length <= 50000 && keys.every(k => k !== '__proto__' && k !== 'prototype' && k !== 'constructor' && k.length <= 1024 && safeJson(value[k], depth + 1));
  }
  function validJourney(j) {
    if (!obj(j)) return false;
    if (!['skills','days','bond','wins'].every(k => obj(j[k]))) return false;
    if (!['misses','history','tickets','season'].every(k => Array.isArray(j[k]))) return false;
    if (!['streak','longest','cleared'].every(k => count(j[k]))) return false;
    if (!(j.last === null || Number.isSafeInteger(j.last))) return false;
    if (!Object.values(j.skills).every(v => obj(v) && count(v.total) && count(v.right) && v.right <= v.total)) return false;
    if (!Object.values(j.days).every(v => obj(v) && count(v.total) && count(v.right) && v.right <= v.total)) return false;
    if (!Object.values(j.bond).every(count) || !Object.values(j.wins).every(v => typeof v === 'boolean')) return false;
    if (!j.misses.every(v => obj(v) && string(v.file) && string(v.key) && Number.isSafeInteger(v.day))) return false;
    if (j.recall !== undefined && (!Array.isArray(j.recall) || !j.recall.every(v => obj(v) && string(v.file) && string(v.key) && count(v.step) && Number.isSafeInteger(v.due)))) return false;
    if (j.mastered !== undefined && (!Array.isArray(j.mastered) || !j.mastered.every(string))) return false;
    if (j.paused !== undefined && !obj(j.paused)) return false;
    return true;
  }
  function validate(data) {
    try {
      if (!Array.isArray(data) || data.length > 100 || !safeJson(data) || JSON.stringify(data).length > 5000000) return false;
      const names = new Set();
      for (const p of data) {
        if (!obj(p) || typeof p.name !== 'string' || !p.name.trim() || p.name.length > 12 || names.has(p.name)) return false;
        names.add(p.name);
        if (!['coins','study','quiz','rounds','best'].every(k => count(p[k])) || !obj(p.marks) || !Object.values(p.marks).every(count)) return false;
        if (!Array.isArray(p.owned) || !p.owned.every(string) || !obj(p.eq) || !string(p.eq['キャラ']) || !string(p.eq['衣装']) || !Object.values(p.eq).every(string)) return false;
        if (p.journey !== undefined && !validJourney(p.journey)) return false;
      }
      return true;
    } catch { return false; }
  }
  function read() {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return null;
    let data;
    try { data = JSON.parse(raw); } catch { throw new Error('クイズ対決の記録を読み取れません。'); }
    if (!validate(data)) throw new Error('クイズ対決の記録が不正です。');
    return data.length ? data : null;
  }
  function same(a,b) { return JSON.stringify(a) === JSON.stringify(b); }
  function checkExpected(expected) {
    if (!(expected === null || validate(expected) && expected.length > 0)) throw new Error('確認した記録が不正です。');
    if (!same(read(), expected)) throw new Error('記録が別の画面で更新されました。再読み込みしてください。');
  }
  function summary(data) {
    if (data === null || Array.isArray(data) && !data.length) return '記録なし';
    if (!validate(data)) throw new Error('クイズ対決の記録が不正です。');
    const shown = data.slice(0, 3).map(p => `${p.name}（🪙${p.coins.toLocaleString('ja-JP')}）`).join('、');
    return `${data.length}人：${shown}${data.length > 3 ? ' ほか' : ''}`;
  }
  function restoreBackupKey(raw) {
    if (raw === null) localStorage.removeItem(BACKUP); else localStorage.setItem(BACKUP, raw);
  }
  function apply(data, expected) {
    if (!validate(data)) throw new Error('移行ファイルのクイズ対決記録が不正です。');
    checkExpected(expected);
    const old = localStorage.getItem(KEY), previousBackup = localStorage.getItem(BACKUP);
    const encoded = JSON.stringify(data);
    try {
      localStorage.setItem(BACKUP, JSON.stringify({version:1, raw:old}));
      if (localStorage.getItem(KEY) !== old) throw new Error('記録が別の画面で更新されました。');
      localStorage.setItem(KEY, encoded);
    } catch (error) {
      try { restoreBackupKey(previousBackup); } catch (_) {}
      throw error;
    }
    return read();
  }
  function getBackup() {
    const raw = localStorage.getItem(BACKUP);
    if (raw === null) return null;
    let backup;
    try { backup = JSON.parse(raw); } catch { throw new Error('復元用の記録を読み取れません。'); }
    if (!obj(backup) || backup.version !== 1 || !(backup.raw === null || typeof backup.raw === 'string')) throw new Error('復元用の記録が不正です。');
    if (backup.raw !== null) {
      let parsed;
      try { parsed = JSON.parse(backup.raw); } catch { throw new Error('復元用の記録が不正です。'); }
      if (!validate(parsed)) throw new Error('復元用の記録が不正です。');
    }
    return backup;
  }
  function hasUndo() { try { return getBackup() !== null; } catch { return false; } }
  function undo(expected) {
    checkExpected(expected);
    const backup = getBackup();
    if (!backup) throw new Error('復元できる記録がありません。');
    if (backup.raw === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, backup.raw);
    localStorage.removeItem(BACKUP);
    return read();
  }
  window.QuizTransfer = {read, validate, summary, apply, undo, hasUndo};
})();
