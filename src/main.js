import { GROUPS, ITEMS, BY_ID } from './content.js';
import { SCENES } from './scenes.js';
import { SITUATIONS } from './situations.js';
import { figureHTML, legend } from './figure.js';

const app = document.getElementById('app');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const GROUP_BY_ID = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const pad = n => String(n).padStart(2, '0');

/* 저장소: 막히면 조용히 건너뜀 */
const store = {
  get(k, d) { try { const v = localStorage.getItem('g5.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('g5.' + k, JSON.stringify(v)); } catch { /* 무시 */ } }
};
let listBack = '#/';

const NOTICE = `<footer class="foot">
  <p>이 안내서는 Procreate와 제휴·보증 관계가 없는 비공식 자료입니다. Procreate는 Savage Interactive Pty Ltd.의 상표입니다.</p>
  <p>화면 이미지는 직접 촬영(한국어 UI)했고, 설명은 공식 핸드북을 바탕으로 합니다. 각 항목의 마지막 장에서 출처를 확인할 수 있습니다.</p></footer>`;
const tabs = cur => `<nav class="tabs" aria-label="메인 메뉴"><a href="#/" class="${cur === 'sit' ? 'on' : ''}"><i>🔎</i>상황별 찾기</a><a href="#/all" class="${cur === 'all' ? 'on' : ''}"><i>📚</i>전체 ${ITEMS.length}개</a></nav>`;

function resume() {
  const l = store.get('last');
  const it = l && BY_ID[l.id];
  if (!it) return '';
  const n = it.steps.length;
  return `<a class="resume" href="#/i/${it.id}/${Math.min(l.step + 1, n + 1)}"><small>이어서 보기</small><strong>${esc(it.title)}</strong><span>${Math.min(l.step + 1, n)} / ${n} 단계 ›</span></a>`;
}

function home() {
  document.title = '드로잉 앱 입문 가이드';
  app.className = '';
  const sits = SITUATIONS.map(s => {
    const its = s.ids.map(i => BY_ID[i]);
    const hay = (s.q + ' ' + its.map(i => i.title + ' ' + i.summary).join(' ')).toLowerCase();
    if (its.length === 1) {
      return `<li data-t="${esc(hay)}"><a class="sit" href="#/i/${its[0].id}/1"><span>${esc(s.q)}</span><em>›</em></a></li>`;
    }
    return `<li data-t="${esc(hay)}"><details class="sitd"><summary><span>${esc(s.q)}</span><em>⌄</em></summary>` +
      its.map(i => `<a class="sub" href="#/i/${i.id}/1"><strong>${esc(i.title)}</strong><small>${esc(i.summary)}</small></a>`).join('') + `</details></li>`;
  }).join('');
  app.innerHTML = `
    <header class="hero"><p class="eyebrow">Procreate 사용자를 위한 비공식 안내서</p>
      <h1>무엇을 하고 싶으세요?</h1>
      <p class="lead">하고 싶은 일을 고르면 한 단계씩 움직이는 그림으로 보여 드려요.</p></header>
    ${resume()}
    <label class="search"><span class="sr">검색</span><input id="q" type="search" placeholder="예: 취소, 색, 레이어, 지우기" autocomplete="off"></label>
    <ul class="sits" id="sits">${sits}</ul>
    <p class="none" id="none" hidden>찾는 내용이 없어요. '전체' 탭에서 모든 항목을 볼 수 있어요.</p>
    ${NOTICE}${tabs('sit')}`;
  const q = document.getElementById('q'), lis = [...document.querySelectorAll('#sits li')];
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase(); let c = 0;
    lis.forEach(li => { const ok = !v || li.dataset.t.includes(v); li.hidden = !ok; if (ok) c++; });
    document.getElementById('none').hidden = c > 0;
  });
}

function all() {
  document.title = '전체 항목 · 드로잉 앱 입문 가이드';
  app.className = '';
  const done = new Set(store.get('done', []));
  let n = 0;
  const sections = GROUPS.map(g => {
    const rows = ITEMS.filter(i => i.group === g.id).map(i => {
      n++;
      return `<a class="row" href="#/i/${i.id}/1"><span class="no">${done.has(i.id) ? '✓' : pad(n)}</span>` +
        `<span class="rt"><strong>${esc(i.title)}</strong><small>${esc(i.summary)}</small></span><span class="go" aria-hidden="true">›</span></a>`;
    }).join('');
    return `<section class="group"><h2>${esc(g.name)}<small>${esc(g.desc)}</small></h2>${rows}</section>`;
  }).join('');
  app.innerHTML = `<header class="hero"><h1>전체 ${ITEMS.length}개</h1><p class="lead">✓ 표시는 끝까지 본 항목입니다. (이 기기에만 저장됩니다)</p></header>${sections}${NOTICE}${tabs('all')}`;
}

function viewer(id, step) {
  const it = BY_ID[id];
  if (!it) return home();
  const scenes = SCENES[id], n = it.steps.length, total = n + 1;
  step = Math.max(0, Math.min(total - 1, step));
  const idx = ITEMS.indexOf(it), next = ITEMS[idx + 1];
  document.title = `${it.title} · 드로잉 앱 입문 가이드`;
  app.className = 'view';
  const prog = Array.from({ length: total }, (_, i) => `<i class="${i < step ? 'on' : i === step ? 'cur' : ''}"></i>`).join('');
  let body, nav;
  if (step < n) {
    const sc = scenes[step];
    body = `<div class="vgrid"><div class="vtext"><p class="sn">${pad(step + 1)}<small> / ${pad(n)}</small></p><p class="st">${esc(it.steps[step])}</p>${sc.kind === 'shot' ? legend(sc) : ''}</div>` +
      `<div class="vfig">${figureHTML({ ...sc, alt: it.steps[step] })}</div></div>`;
    nav = `<button class="b ghost" data-go="${step - 1}" ${step === 0 ? 'disabled' : ''}>‹ 이전</button><button class="b main" data-go="${step + 1}">${step === n - 1 ? '정리 보기' : '다음 단계 ›'}</button>`;
    store.set('last', { id, step });
  } else {
    const terms = it.terms ? `<details class="fold"><summary>메뉴 항목 설명 ${it.terms.length}개</summary><dl class="terms">${it.terms.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></details>` : '';
    const tips = (it.tips || []).map(t => `<div class="tip"><span class="tip-badge">TIP</span><p>${esc(t)}</p></div>`).join('');
    body = `<div class="sum-card"><p class="sn ok">✓ 다 봤어요</p><h2>${esc(it.title)}</h2><p>${esc(it.summary)}</p>
      <ol class="mini">${it.steps.map((s, i) => `<li><b>${pad(i + 1)}</b><span>${esc(s)}</span></li>`).join('')}</ol>
      ${tips}${terms}
      <p class="src">출처: ${it.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p></div>`;
    nav = `<button class="b ghost" data-go="0">↺ 처음부터</button>` +
      (next ? `<a class="b main" href="#/i/${next.id}/1">다음: ${esc(next.title)} ›</a>` : `<a class="b main" href="${listBack}">목록으로</a>`);
    const d = new Set(store.get('done', [])); d.add(id); store.set('done', [...d]);
    store.set('last', { id, step: n });
  }
  app.innerHTML = `<header class="vbar"><a class="x" href="${listBack}" aria-label="닫기">✕</a><div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${step + 1}">${prog}</div><span class="cnt">${esc(GROUP_BY_ID[it.group].name)}</span></header>
    <h1 class="vt">${esc(it.title)}</h1><main class="vmain" key="${step}">${body}</main><nav class="vnav">${nav}</nav>`;
  app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(id, +b.dataset.go)));
  let x0 = null;
  const m = app.querySelector('.vmain');
  m.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  m.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60) go(id, step + (dx < 0 ? 1 : -1));
  }, { passive: true });
  cur = { id, step, total };
  window.scrollTo(0, 0);
}
let cur = null;
function go(id, step) {
  if (step < 0) return;
  if (step >= ITEMS.length * 0 + BY_ID[id].steps.length + 1) return;
  history.replaceState(null, '', `#/i/${id}/${step + 1}`);
  viewer(id, step);
}
document.addEventListener('keydown', e => {
  if (!cur || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') go(cur.id, cur.step + 1);
  if (e.key === 'ArrowLeft') go(cur.id, cur.step - 1);
  if (e.key === 'Escape') location.hash = listBack;
});

function route() {
  const h = location.hash;
  const m = h.match(/^#\/i\/([\w-]+)(?:\/(\d+))?/);
  cur = null;
  if (m) { viewer(m[1], (+m[2] || 1) - 1); return; }
  if (h.startsWith('#/all')) { listBack = '#/all'; all(); } else { listBack = '#/'; home(); }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
