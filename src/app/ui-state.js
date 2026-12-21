/* 화면 조작 상태(검색 조건·트리 펼침·패널 비율) — 탭을 닫아도 유지되도록 sessionStorage 사용 */
const KEY = 'procreate-guide.ui.v1';

function load() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null') || {}; } catch { return {}; }
}

const saved = load();

export const ui = {
  q: saved.q || '',
  filters: saved.filters || { cat: [], status: [], type: [] },
  tab: saved.tab || 'all',
  cat: saved.cat || null,
  treeMode: saved.treeMode || 'all',
  open: Array.isArray(saved.open) ? saved.open : [],
  selected: saved.selected || null,
  ratio: typeof saved.ratio === 'number' ? saved.ratio : 52,
  zoom: 1
};

export function saveUI() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({
      q: ui.q, filters: ui.filters, tab: ui.tab, cat: ui.cat,
      treeMode: ui.treeMode, open: ui.open, selected: ui.selected, ratio: ui.ratio
    }));
  } catch { /* 저장 실패해도 앱은 계속 동작 */ }
}

export const toggleIn = (list, v) => {
  const i = list.indexOf(v);
  if (i >= 0) list.splice(i, 1); else list.push(v);
  return list;
};

export function isOpen(id) { return ui.open.includes(id); }
export function toggleOpen(id) { toggleIn(ui.open, id); saveUI(); }
