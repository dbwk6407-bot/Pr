/* 사용자 상태 저장 — 로그인 없이 기기별 localStorage에만 저장.
   저장 대상: 즐겨찾기(순서 포함), 테마·설정, 마지막 확인 기능, 오류 로그, 콘텐츠 적용 정보
   저장하지 않는 것: 최근 기록 목록, 개인 메모(요청서 §1 제외 범위), 진도·점수 */
import { recordError } from '../utils/logs.js';

const KEY = 'procreate-guide.user.v1';
const LOG_LIMIT = 120;

export const DEFAULT_STATE = () => ({
  schema: 1,
  settings: { theme: 'dark', onboarded: false, version: '5.4.11', annotation: true },
  favorites: [],   // [{ id, at }] — 사용자가 정한 순서 유지
  last: null,      // { id, at } — 마지막 확인 기능 바로가기용
  logs: [],        // 오류 로그 (최대 120)
  content: { version: null, appliedAt: null, source: null },
  snapshot: null   // 콘텐츠 갱신 전 백업(복구용)
});

function coerce(raw) {
  const base = DEFAULT_STATE();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    settings: { ...base.settings, ...(raw.settings || {}) },
    favorites: Array.isArray(raw.favorites)
      ? raw.favorites.filter(f => f && typeof f.id === 'string').map(f => ({ id: f.id, at: f.at || Date.now() }))
      : [],
    last: raw.last && typeof raw.last.id === 'string' ? { id: raw.last.id, at: raw.last.at || Date.now() } : null,
    logs: Array.isArray(raw.logs) ? raw.logs.slice(-LOG_LIMIT) : [],
    content: { ...base.content, ...(raw.content || {}) },
    snapshot: raw.snapshot && typeof raw.snapshot === 'object' ? raw.snapshot : null
  };
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    return coerce(raw);
  } catch (e) {
    recordError('storage', '저장된 사용자 설정을 읽지 못했습니다.', { detail: String(e && e.message) });
    return DEFAULT_STATE();
  }
}

let state = load();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    // 저장 실패해도 앱은 계속 동작해야 한다
    recordError('storage', '사용자 설정을 저장하지 못했습니다. (저장 공간 부족 또는 차단)', { detail: String(e && e.message) });
    return false;
  }
}

/* 재로그 방지: 콘솔 폭주를 막기 위해 persist 실패는 조용히 반복 */
export const getState = () => state;

export function replaceState(next) {
  state = coerce(next);
  persist();
}

export function patchState(patch) {
  state = { ...state, ...patch };
  persist();
}

export function setSetting(key, value) {
  state.settings = { ...state.settings, [key]: value };
  persist();
}

export const isFavorite = id => state.favorites.some(f => f.id === id);

export function toggleFavorite(id) {
  const i = state.favorites.findIndex(f => f.id === id);
  if (i >= 0) state.favorites.splice(i, 1);
  else state.favorites.push({ id, at: Date.now() });
  persist();
  return i < 0;
}

export function moveFavorite(id, dir) {
  const i = state.favorites.findIndex(f => f.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= state.favorites.length) return false;
  const [row] = state.favorites.splice(i, 1);
  state.favorites.splice(j, 0, row);
  persist();
  return true;
}

export function reorderFavorites(ids) {
  const map = new Map(state.favorites.map(f => [f.id, f]));
  const next = [];
  ids.forEach(id => { if (map.has(id)) { next.push(map.get(id)); map.delete(id); } });
  map.forEach(v => next.push(v));
  state.favorites = next;
  persist();
}

export function setLast(id) {
  state.last = { id, at: Date.now() };
  persist();
}

export function pushLog(entry) {
  state.logs = [...(state.logs || []), entry].slice(-LOG_LIMIT);
  persist();
}

export function clearLogs() {
  state.logs = [];
  persist();
}

export function resetUserData() {
  const keepLogs = state.logs;
  state = DEFAULT_STATE();
  state.logs = keepLogs;
  persist();
}
