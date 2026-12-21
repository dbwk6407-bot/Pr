/* 오류 로그 — 요청서 §12
   기록 항목: 발생 시각, 앱 버전, 콘텐츠 버전, 오류 유형, 기능 ID, 재현 범위 기술 정보
   개인정보/기기 식별 정보는 기록하지 않는다. */
import { getState, pushLog } from '../app/state.js';

let appVersion = '0.0.0';
let contentVersion = null;
let currentFeature = null;

export function setLogContext(ctx) {
  if (ctx.appVersion) appVersion = ctx.appVersion;
  if (ctx.contentVersion !== undefined) contentVersion = ctx.contentVersion;
}
export function setCurrentFeature(id) { currentFeature = id || null; }

function safeStack(err) {
  const s = (err && err.stack) || '';
  return String(s).split('\n').slice(0, 4).map(l => l.trim().slice(0, 180)).join(' | ');
}

export function recordError(type, message, extra = {}) {
  const entry = {
    ts: Date.now(),
    appVersion,
    contentVersion: contentVersion || 'n/a',
    type,                       // 'script' | 'promise' | 'render' | 'storage' | 'network' | 'content'
    featureId: extra.featureId || currentFeature || null,
    message: String(message).slice(0, 300),
    detail: String(extra.detail || '').slice(0, 400)
  };
  // 중복 방지: 같은 유형·메시지가 3초 내 반복되면 무시
  const logs = getState().logs || [];
  const last = logs[logs.length - 1];
  if (last && last.type === entry.type && last.message === entry.message && entry.ts - last.ts < 3000) return;
  pushLog(entry);
  /* eslint-disable no-console */
  console.warn('[guide-error]', entry);
  return entry;
}

export function exportLogs() {
  const payload = {
    exportKind: 'procreate-guide-error-log',
    exportedAt: new Date().toISOString(),
    appVersion,
    contentVersion,
    note: '개인정보 및 기기 식별 정보는 포함되지 않습니다.',
    entries: getState().logs || []
  };
  return JSON.stringify(payload, null, 2);
}

export function installGlobalHandlers() {
  window.addEventListener('error', e => {
    recordError('script', e.message || 'Unknown error', {
      detail: `${e.filename || ''}:${e.lineno || 0} ${safeStack(e.error)}`
    });
  });
  window.addEventListener('unhandledrejection', e => {
    const r = e.reason;
    recordError('promise', (r && r.message) || String(r), { detail: safeStack(r) });
  });
}
