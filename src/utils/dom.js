/* 공통 DOM 유틸 */
export const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function toast(msg, ms = 2600) {
  const host = document.getElementById('toast');
  if (!host) return;
  const node = el(`<div class="toast">${esc(msg)}</div>`);
  host.appendChild(node);
  setTimeout(() => { node.classList.add('out'); setTimeout(() => node.remove(), 320); }, ms);
}

/** 검색어 하이라이트(이스케이프 후 적용) */
export function highlight(text, terms) {
  let out = esc(text);
  const list = (terms || []).filter(Boolean).sort((a, b) => b.length - a.length).slice(0, 6);
  for (const t of list) {
    const safe = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!safe) continue;
    out = out.replace(new RegExp(safe, 'gi'), m => `\u0001${m}\u0002`);
  }
  return out.replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>');
}

export const debounce = (fn, ms = 140) => {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
};

export function fmtDate(ts) {
  try {
    const d = new Date(ts);
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  } catch { return '-'; }
}
