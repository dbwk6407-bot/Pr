/* 화면 렌더링 — 홈(3컬럼), 기능 상세(화면+설명 나란히), 검색, 제스처, 즐겨찾기, 설정, 정보 */
import {
  FEATURES, FEATURE_BY_ID, CATEGORIES, CATEGORY_BY_ID, STATUS, VERSIONS, GESTURES, GESTURE_BY_ID,
  APP_META, featuresByCat, categoryCounts, contentStats, searchAll, autocomplete, suggestions,
  validateContent, applyContentBundle, setActiveFeatures, contentManifest
} from '../content/index.js';
import { GESTURES as GLIST } from '../content/gestures.js';
import {
  getState, setSetting, toggleFavorite, isFavorite, moveFavorite, setLast, clearLogs,
  resetUserData, replaceState, patchState
} from './state.js';
import { ui, saveUI, toggleIn, isOpen, toggleOpen } from './ui-state.js';
import { esc, $, $$, toast, highlight, debounce, fmtDate } from '../utils/dom.js';
import { exportLogs, recordError, setCurrentFeature } from '../utils/logs.js';
import { showBanner } from './banner.js';
import { screenHTML, gestureScreenHTML, applyHighlights, mediaKind, MEDIA_LABEL } from '../screen/repro.js';
import { attachZoom, attachSplitter } from '../screen/zoom.js';

/* ------------------------------------------------------------- 공통 부품 */
const KIND_CHIP = k => `<span class="chip is-${k}">${MEDIA_LABEL[k]}</span>`;
const statusBadge = s => `<span class="badge ${STATUS[s].cls}">${STATUS[s].ko}</span>`;

function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = h.split('?');
  const seg = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');
  return { name: seg[0] || 'home', arg: seg[1] ? decodeURIComponent(seg[1]) : null, params };
}
const go = hash => { location.hash = hash; };

/* ------------------------------------------------------------------ 셸 */
export function shellHTML() {
  const st = getState();
  return `
  <header class="topbar">
    <button class="iconbtn drawer-toggle" id="drawerBtn" aria-label="목록 열기">☰</button>
    <button class="brand" id="brandBtn" aria-label="홈으로">
      <span class="logo">✎</span>
      <span class="btxt">Procreate 기능 안내<small>5.4.11 기준 · 한국어</small></span>
    </button>
    <div class="searchbox" role="search">
      <span class="ico">🔍</span>
      <input id="q" type="search" autocomplete="off" enterkeyhint="search"
        placeholder="기능·메뉴·설정·제스처 검색 (한국어/English)"
        aria-label="기능 검색" value="${esc(ui.q)}">
      <button class="clear" id="qClear" aria-label="검색어 지우기" hidden>✕</button>
      <div class="suggest" id="suggest" hidden role="listbox"></div>
    </div>
    <div class="topbar-actions">
      <button class="iconbtn" id="favBtn" aria-label="즐겨찾기">★<span class="lbl">즐겨찾기</span><span class="n">${st.favorites.length}</span></button>
      <button class="iconbtn" id="themeBtn" aria-label="테마 전환">${st.settings.theme === 'dark' ? '🌙' : '☀️'}</button>
      <button class="iconbtn" id="setBtn" aria-label="설정">⚙<span class="lbl">설정</span></button>
    </div>
  </header>
  <div class="tree-scrim" id="treeScrim"></div>
  <div class="layout">
    <aside class="tree" id="tree" aria-label="기능 목록"></aside>
    <main id="view" class="panel-main"></main>
    <aside class="rail" id="rail" aria-label="요약"></aside>
  </div>`;
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f5f9' : '#0d0d12');
}

export function bindShell() {
  $('#brandBtn').addEventListener('click', () => go('#/'));
  $('#favBtn').addEventListener('click', () => go('#/favorites'));
  $('#setBtn').addEventListener('click', () => go('#/settings'));
  $('#themeBtn').addEventListener('click', () => {
    const next = (getState().settings.theme === 'dark') ? 'light' : 'dark';
    setSetting('theme', next);
    applyTheme(next);
    $('#themeBtn').textContent = next === 'dark' ? '🌙' : '☀️';
  });
  $('#drawerBtn').addEventListener('click', () => toggleDrawer(true));
  $('#treeScrim').addEventListener('click', () => toggleDrawer(false));

  const q = $('#q'), clear = $('#qClear'), sug = $('#suggest');
  const runSearch = () => {
    ui.q = q.value;
    saveUI();
    if (location.hash.startsWith('#/search')) renderRoute(); else go('#/search');
  };
  const debouncedSuggest = debounce(() => renderSuggest(), 110);

  q.addEventListener('input', () => {
    clear.hidden = !q.value;
    debouncedSuggest();
    if (location.hash.startsWith('#/search')) debouncedSearch();
  });
  const debouncedSearch = debounce(() => { ui.q = q.value; saveUI(); renderRoute(); }, 220);
  q.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); sug.hidden = true; runSearch(); q.blur(); }
    if (e.key === 'Escape') { sug.hidden = true; q.blur(); }
  });
  q.addEventListener('focus', () => renderSuggest());
  clear.addEventListener('click', () => {
    q.value = ''; ui.q = ''; clear.hidden = true; sug.hidden = true; saveUI();
    if (location.hash.startsWith('#/search')) renderRoute();
    q.focus();
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.searchbox')) sug.hidden = true;
  });

  function renderSuggest() {
    const term = q.value.trim();
    const list = autocomplete(term, 8);
    if (!term || !list.length) { sug.hidden = true; return; }
    sug.innerHTML = list.map(r => {
      const k = r.kind === 'feature' ? '기능' : r.kind === 'menu' ? '메뉴 경로' : '분류';
      return `<button class="sg" role="option" data-kind="${r.kind}" data-id="${esc(r.id)}">
        <span>${esc(r.label)}</span>
        <span class="en">${esc(r.sub || '')}</span>
        <span class="k">${k}</span></button>`;
    }).join('');
    sug.hidden = false;
    $$('.sg', sug).forEach(b => b.addEventListener('click', () => {
      sug.hidden = true;
      if (b.dataset.kind === 'category') { ui.cat = b.dataset.id; ui.q = ''; q.value = ''; saveUI(); go('#/'); }
      else go(`#/f/${b.dataset.id}`);
    }));
  }
}

function toggleDrawer(on) {
  const t = $('#tree'), s = $('#treeScrim');
  t.classList.toggle('open', on);
  s.classList.toggle('on', on);
  t.style.display = '';
}

/* ------------------------------------------------------------ 좌측 트리 */
function treeHTML() {
  const counts = categoryCounts();
  const activeId = parseHash().name === 'f' ? parseHash().arg : ui.selected;
  const cats = CATEGORIES.filter(c => (counts[c.id] || 0) > 0);
  const catsHTML = cats.map(c => {
    const open = ui.open.includes(c.id);
    const items = featuresByCat(c.id);
    return `<button class="tree-cat" data-cat="${c.id}" aria-expanded="${open}">
        <span class="chev">▶</span><span class="ico">${c.icon}</span>
        <span>${esc(c.ko)}</span><span class="cnt">${items.length}</span>
      </button>
      <div class="tree-items" data-items="${c.id}" ${open ? '' : 'hidden'}>
        ${items.map(f => `<button class="tree-item ${f.id === activeId ? 'is-active' : ''}" data-id="${f.id}">
          <span>${esc(f.ko)}</span>${isFavorite(f.id) ? '<span class="fav st">★</span>' : ''}
          <span class="st" title="${STATUS[f.status].ko}">${f.status === 'verified' ? '✓' : f.status === 'partial' ? '◐' : '?'}</span>
        </button>`).join('')}
      </div>`;
  }).join('');

  return `<div class="tree-head">
      <div class="seg" role="tablist">
        <button data-mode="all" class="${ui.treeMode === 'all' ? 'is-on' : ''}" role="tab">전체 분류</button>
        <button data-mode="fav" class="${ui.treeMode === 'fav' ? 'is-on' : ''}" role="tab">즐겨찾기</button>
      </div>
    </div>
    ${ui.treeMode === 'fav' ? favTreeHTML() : catsHTML}`;
}

function favTreeHTML() {
  const st = getState();
  if (!st.favorites.length) {
    return `<p class="rail-empty" style="padding:14px 10px">아직 즐겨찾기가 없습니다. 기능 화면의 ★ 버튼으로 추가하세요.</p>`;
  }
  return `<div class="tree-items" style="border-left:0;margin-left:0;padding-left:0">
    ${st.favorites.map(f => {
      const feat = FEATURE_BY_ID[f.id];
      if (!feat) return '';
      return `<button class="tree-item" data-id="${feat.id}"><span>${esc(feat.ko)}</span><span class="fav st">★</span></button>`;
    }).join('')}
  </div>`;
}

function bindTree() {
  const tree = $('#tree');
  $$('.seg button', tree).forEach(b => b.addEventListener('click', () => {
    ui.treeMode = b.dataset.mode; saveUI(); tree.innerHTML = treeHTML(); bindTree();
  }));
  $$('.tree-cat', tree).forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.cat;
    toggleOpen(id);
    const items = tree.querySelector(`[data-items="${id}"]`);
    const open = isOpen(id);
    b.setAttribute('aria-expanded', String(open));
    if (items) items.hidden = !open;
    if (open) ui.cat = id;
    saveUI();
  }));
  $$('.tree-item', tree).forEach(b => b.addEventListener('click', () => {
    toggleDrawer(false);
    go(`#/f/${b.dataset.id}`);
  }));
}

/* ------------------------------------------------------------- 홈(카드) */
function homeHTML() {
  const counts = categoryCounts();
  const stats = contentStats();
  const cats = CATEGORIES.filter(c => (counts[c.id] || 0) > 0);
  if (!ui.cat && !ui.searchMode) {
    return `
    <section class="hero">
      <h1>Procreate 5.4.11 기능 안내</h1>
      <p>실제로 그리는 중에 메뉴 위치와 설정을 바로 확인하는 참고서입니다. 화면은 모두 <b>안내용 재현 화면</b>이며 실제 앱 화면이 아닙니다.</p>
    </section>
    <div class="note">총 <b>${stats.features}</b>개 기능 · <b>${stats.categories}</b>개 분류 · 제스처 <b>${stats.gestures}</b>개 ·
      확인 완료 ${stats.byStatus.verified} · 일부 확인 ${stats.byStatus.partial} · 미확인 ${stats.byStatus.unverified}</div>
    <div class="sec-head"><h2>분류</h2><span class="sub">탭하면 해당 분류의 기능이 열립니다</span></div>
    <div class="cards">
      ${cats.map(c => `<button class="card" data-cat="${c.id}">
        <span class="ico">${c.icon}</span>
        <span class="t">${esc(c.ko)}</span>
        <span class="e">${esc(c.en)}</span>
        <span class="d">${esc(c.desc)} · ${counts[c.id]}개</span>
      </button>`).join('')}
    </div>
    <div class="sec-head"><h2>제스처 빠른 안내</h2><span class="sub"><button class="btn" id="allGestures" style="min-height:34px;padding:6px 12px">전체 제스처 보기</button></span></div>
    <div class="cards">
      ${GLIST.slice(0, 6).map(g => `<button class="card" data-gesture="${g.id}">
        <span class="ico">🖐️</span><span class="t">${esc(g.ko)}</span>
        <span class="e">${esc(g.en)}</span><span class="d">${esc(g.result)}</span>
      </button>`).join('')}
    </div>`;
  }
  const cat = CATEGORY_BY_ID[ui.cat];
  const list = featuresByCat(ui.cat);
  return `
    <div class="sec-head" style="margin-top:6px">
      <button class="btn" id="backCats" style="min-height:36px;padding:6px 12px">← 분류 전체</button>
      <h2>${cat ? cat.icon + ' ' + esc(cat.ko) : ''}</h2>
      <span class="sub">${esc(cat ? cat.en : '')} · ${list.length}개</span>
    </div>
    <p class="lead" style="color:var(--txt-2);font-size:14px;margin:0 0 12px">${esc(cat ? cat.desc : '')}</p>
    <div class="cards">
      ${list.map(f => `<button class="card ${ui.selected === f.id ? 'is-selected' : ''}" data-id="${f.id}">
        ${isFavorite(f.id) ? '<span class="favmark">★</span>' : ''}
        <span class="t">${esc(f.ko)}</span>
        <span class="e">${esc(f.en)}</span>
        <span class="d">${highlight(f.purpose, [])}</span>
        <span>${statusBadge(f.status)}</span>
      </button>`).join('')}
    </div>`;
}

/* --------------------------------------------------- 우측 요약(레일) */
function railHTML() {
  const { name, arg } = parseHash();
  if (name === 'f' && FEATURE_BY_ID[arg]) {
    const f = FEATURE_BY_ID[arg];
    const cat = CATEGORY_BY_ID[f.cat];
    const k = mediaKind(f);
    return `
      <h3>선택한 기능</h3>
      <p class="sum-title">${esc(f.ko)}</p>
      <p class="sum-en">${esc(f.en)}</p>
      <div>${statusBadge(f.status)} ${KIND_CHIP(k)}</div>
      <div class="sum-path">${f.path.map((p, i) => `<span>${i ? '› ' : ''}${esc(p)}</span>`).join('')}</div>
      <p class="sum-desc">${esc(f.purpose)}</p>
      <button class="cta" id="railOpen">기능 자세히 보기</button>
      ${f.related.length ? `<h3 style="margin-top:18px">관련 기능</h3><div class="quick">${f.related.slice(0, 6).map(r => {
        const rf = FEATURE_BY_ID[r];
        return rf ? `<button data-id="${rf.id}">${esc(rf.ko)}</button>` : '';
      }).join('')}</div>` : ''}
      ${cat ? `<h3 style="margin-top:18px">분류</h3><p class="sum-desc">${cat.icon} ${esc(cat.ko)}</p>` : ''}`;
  }
  if (name === 'search') {
    const r = searchAll(ui.q, ui.filters);
    return `
      <h3>검색 요약</h3>
      <p class="sum-title">“${esc(ui.q)}”</p>
      <p class="sum-en">결과 ${r.total}건</p>
      <dl class="kv">
        <dt>기능</dt><dd>${r.feature.length}</dd>
        <dt>메뉴 경로</dt><dd>${r.menu.length}</dd>
        <dt>제스처</dt><dd>${r.gesture.length}</dd>
        <dt>설정 항목</dt><dd>${r.setting.length}</dd>
      </dl>
      <button class="cta ghost" id="railClear">검색 조건 초기화</button>`;
  }
  const st = getState();
  return `
    <h3>이 안내서</h3>
    <p class="sum-title">Procreate ${APP_META.baseVersion}</p>
    <p class="sum-en">${esc(APP_META.contentVersion)} · 앱 ${esc(APP_META.appVersion)}</p>
    <p class="sum-desc">모든 화면은 설명용으로 새로 그린 <b>안내용 재현 화면</b>과 <b>설명 도해</b>입니다. 실제 Procreate 화면 캡처가 아닙니다.</p>
    <dl class="kv" style="margin-top:12px">
      <dt>기능</dt><dd>${FEATURES.length}</dd>
      <dt>제스처</dt><dd>${GLIST.length}</dd>
      <dt>최근 본 기능</dt><dd>${st.last && FEATURE_BY_ID[st.last.id] ? esc(FEATURE_BY_ID[st.last.id].ko) : '없음'}</dd>
    </dl>
    ${st.last && FEATURE_BY_ID[st.last.id] ? `<button class="cta" id="railLast">마지막 확인 기능 열기</button>` : ''}
    <button class="cta ghost" id="railGestures">제스처 전체 보기</button>
    <button class="cta ghost" id="railSources">출처·검증 안내</button>`;
}

function bindRail() {
  const rail = $('#rail');
  const root = $('#rail');
  root.querySelector('#railOpen')?.addEventListener('click', () => go(`#/f/${parseHash().arg}`));
  root.querySelector('#railClear')?.addEventListener('click', () => {
    ui.q = ''; ui.filters = { cat: [], status: [], type: [] };
    const q = $('#q'); if (q) q.value = '';
    saveUI(); renderRoute();
  });
  root.querySelector('#railGestures')?.addEventListener('click', () => go('#/gestures'));
  root.querySelector('#railSources')?.addEventListener('click', () => go('#/about'));
  root.querySelector('#railLast')?.addEventListener('click', () => go(`#/f/${getState().last.id}`));
  $$('.quick button', rail).forEach(b => b.addEventListener('click', () => go(`#/f/${b.dataset.id}`)));
}

/* ------------------------------------------------------------- 기능 상세 */
function detailHTML(f) {
  const cat = CATEGORY_BY_ID[f.cat];
  const k = mediaKind(f);
  const list = featuresByCat(f.cat);
  const idx = list.findIndex(x => x.id === f.id);
  const prev = list[idx - 1], next = list[idx + 1];
  const fav = isFavorite(f.id);

  return `
  <div class="view">
    <div class="detail-bar">
      <button class="iconbtn" id="backBtn" style="min-height:38px">←</button>
      <div class="crumb">
        <span>${cat.icon} ${esc(cat.ko)}</span><span>›</span><b>${esc(f.ko)}</b>
      </div>
      <div class="grow"></div>
      ${prev ? `<button class="iconbtn" id="prevBtn" style="min-height:38px">‹ 이전</button>` : ''}
      ${next ? `<button class="iconbtn" id="nextBtn" style="min-height:38px">다음 ›</button>` : ''}
      <button class="iconbtn ${fav ? 'is-on' : ''}" id="favToggle" style="min-height:38px">${fav ? '★ 즐겨찾기' : '☆ 즐겨찾기'}</button>
    </div>
    <div class="split" id="split" style="--ratio:${ui.ratio}%">
      <section class="pane-screen" id="paneScreen">
        <div class="screen-wrap">
          <div class="screen-tools">
            ${KIND_CHIP(k)}
            ${statusBadge(f.status)}
            <span class="grow"></span>
            <button class="chip" data-zoom="-" aria-label="축소">−</button>
            <button class="chip" data-zoom="fit">맞춤</button>
            <button class="chip" data-zoom="+" aria-label="확대">＋</button>
          </div>
          <div class="zoomstage" id="zoomstage">
            <div class="zoomlayer" id="zoomlayer"><div class="zoominner" id="zoominner">
              ${screenHTML(f)}
            </div></div>
            <span class="zoomhint">핀치/휠 확대 · 끌어서 이동 · 두 번 탭하면 복원</span>
          </div>
          <p class="src-hint">※ 이 화면은 설명을 위해 새로 그린 <b>${MEDIA_LABEL[k]}</b>이며 실제 Procreate 앱 화면이 아닙니다.</p>
        </div>
      </section>
      <button class="splitter" id="splitter" aria-label="화면 크기 조절"></button>
      <section class="pane-info"><div class="info">
        <h1>${esc(f.ko)}</h1>
        <div class="en">${esc(f.en)}</div>
        <div class="meta-row">${statusBadge(f.status)}<span class="badge">Procreate ${esc(f.version)}</span>${KIND_CHIP(k)}</div>

        <h2>한눈에</h2>
        <p class="lead">${esc(f.purpose)}</p>
        ${f.easy ? `<div class="note"><b>쉬운 설명</b> — ${f.easy}</div>` : ''}

        <h2>메뉴 위치</h2>
        <div class="menu-path">${f.path.map((p, i) => `${i ? '<span class="arw">›</span>' : ''}<span>${esc(p)}</span>`).join('')}</div>

        <h2>여는 방법</h2>
        <ol>${f.entry.map(s => `<li>${s.t}</li>`).join('')}</ol>

        <h2>조작 순서</h2>
        <ol>${f.steps.map(s => `<li>${s.t}</li>`).join('')}</ol>

        ${f.settings.length ? `<details class="acc" open><summary>설정 항목 <span class="cnt">${f.settings.length}</span></summary>
          <div class="acc-body"><ul class="setlist">${f.settings.map(s => `<li><span class="n">${esc(s.n)}</span><span class="d">${esc(s.d)}</span>${s.v ? `<span class="v">${esc(s.v)}</span>` : ''}</li>`).join('')}</ul></div></details>` : ''}

        ${f.cautions.length ? `<details class="acc" open><summary>주의사항 <span class="cnt">${f.cautions.length}</span></summary>
          <div class="acc-body"><ul>${f.cautions.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></details>` : ''}

        ${f.mistakes.length ? `<details class="acc"><summary>헷갈리기 쉬운 점 <span class="cnt">${f.mistakes.length}</span></summary>
          <div class="acc-body"><ul>${f.mistakes.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></details>` : ''}

        ${f.similar.length ? `<details class="acc"><summary>비슷한 기능과 구분 <span class="cnt">${f.similar.length}</span></summary>
          <div class="acc-body"><ul class="setlist">${f.similar.map(s => `<li><span class="n">${esc(s.n)}</span><span class="d">${esc(s.d)}</span></li>`).join('')}</ul></div></details>` : ''}

        <details class="acc"><summary>검증 상태 <span class="cnt">${STATUS[f.status].ko}</span></summary>
          <div class="acc-body">
            <p style="font-size:13.5px;color:var(--txt-2)">${esc(f.verifyNote)}</p>
            <p style="font-size:12.5px;color:var(--txt-3)">${esc(STATUS[f.status].desc)}</p>
          </div></details>

        ${f.related.length ? `<h2>관련 기능</h2>
          <div class="rel-grid">${f.related.map(r => {
            const rf = FEATURE_BY_ID[r];
            if (!rf) return '';
            return `<button class="rel" data-id="${rf.id}">${esc(rf.ko)}<small>${esc(rf.en)}</small></button>`;
          }).join('')}</div>` : ''}

        ${f.sources.length ? `<h2>출처</h2>
          <ul class="src-list">${f.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label || s.url)}</a></li>`).join('')}</ul>` : '<h2>출처</h2><p class="src-hint">등록된 출처 링크가 없습니다.</p>'}
      </div></section>
    </div>
  </div>`;
}

function bindDetail(f) {
  $('#backBtn').addEventListener('click', () => history.length > 1 ? history.back() : go('#/'));
  $('#prevBtn')?.addEventListener('click', () => go(`#/f/${prevOf(f).id}`));
  $('#nextBtn')?.addEventListener('click', () => go(`#/f/${nextOf(f).id}`));
  $('#favToggle').addEventListener('click', () => {
    const on = toggleFavorite(f.id);
    toast(on ? '즐겨찾기에 추가했습니다.' : '즐겨찾기에서 제거했습니다.');
    renderRoute();
  });
  $$('.rel', $('#view')).forEach(b => b.addEventListener('click', () => go(`#/f/${b.dataset.id}`)));

  // 화면 강조 표시
  const screenEl = $('#zoominner .screen');
  applyHighlights(screenEl, (f.screen && f.screen.hl) || [], (f.screen && f.screen.notes) || {});

  // 확대/축소
  const stage = $('#zoomstage'), layer = $('#zoomlayer');
  const zoom = attachZoom(stage, layer);
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.zoom === '+') zoom.zoomIn();
    else if (b.dataset.zoom === '-') zoom.zoomOut();
    else zoom.reset();
  }));

  // 좌우 비율 조절
  const sp = $('#splitter'), split = $('#split');
  if (sp && split) {
    const ctl = attachSplitter(sp, split);
    ctl.onRatio(v => { ui.ratio = v; saveUI(); });
    sp.addEventListener('dblclick', () => { ui.ratio = 52; split.style.setProperty('--ratio', '52%'); saveUI(); });
  }

  // 고정된 강조 비율 재계산 (창 크기 변화 대응)
  const ro = new ResizeObserver(debounce(() => {
    const s = $('#zoominner .screen');
    if (s) { s.querySelectorAll('.hl-box,.pin,.hl-tip').forEach(n => n.remove()); applyHighlights(s, (f.screen && f.screen.hl) || [], (f.screen && f.screen.notes) || {}); }
  }, 200));
  ro.observe($('#paneScreen'));
}
const prevOf = f => { const l = featuresByCat(f.cat); const i = l.findIndex(x => x.id === f.id); return l[i - 1] || l[l.length - 1]; };
const nextOf = f => { const l = featuresByCat(f.cat); const i = l.findIndex(x => x.id === f.id); return l[i + 1] || l[0]; };

/* --------------------------------------------------------------- 검색 뷰 */
function searchHTML() {
  const q = ui.q.trim();
  if (!q) {
    return `<div class="empty"><h3>검색어를 입력하세요</h3>
      <p>한국어와 English 이름, 메뉴 위치, 설정값, 제스처, 주의사항까지 찾습니다.</p>
      <div class="sugg">${['레이어', '알파 잠금', '클리핑 마스크', '블렌드', 'QuickShape', '불투명도', '두 손가락 탭', 'Curves', 'ColorDrop', '대칭']
        .map(t => `<button data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
  }
  const r = searchAll(q, ui.filters);
  const total = r.total;
  const filters = `
    <div class="filters">
      <div class="filters-head"><b style="font-size:13px">필터</b><span style="color:var(--txt-3);font-size:12px">다중 선택 가능</span>
        <span style="flex:1"></span><button id="fReset">필터 초기화</button></div>
      <div class="frow"><span class="flabel">상태</span>
        ${Object.entries(STATUS).map(([k, v]) => `<button class="fchip ${ui.filters.status.includes(k) ? 'is-on' : ''}" data-f="status" data-v="${k}">${v.ko}</button>`).join('')}
      </div>
      <div class="frow"><span class="flabel">유형</span>
        ${[['feature', '기능'], ['menu', '메뉴 경로'], ['gesture', '제스처'], ['setting', '설정 항목']].map(([k, l]) =>
          `<button class="fchip ${ui.filters.type.includes(k) ? 'is-on' : ''}" data-f="type" data-v="${k}">${l}</button>`).join('')}
      </div>
      <div class="frow"><span class="flabel">분류</span>
        ${CATEGORIES.filter(c => FEATURES.some(f => f.cat === c.id)).map(c =>
          `<button class="fchip ${ui.filters.cat.includes(c.id) ? 'is-on' : ''}" data-f="cat" data-v="${c.id}">${esc(c.ko)}</button>`).join('')}
      </div>
    </div>`;

  if (!total) {
    const sg = suggestions(q);
    return `${filters}
      <div class="empty">
        <h3>“${esc(q)}”에 대한 결과가 없습니다</h3>
        <p>오타이거나 아직 이 안내서에 등록되지 않은 기능일 수 있습니다.</p>
        ${sg.terms.length ? `<p style="margin-top:10px">비슷한 검색어</p><div class="sugg terms">${sg.terms.map(t => `<button data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
        ${sg.features.length ? `<p style="margin-top:14px">관련 기능 추천</p><div class="sugg">${sg.features.map(f => `<button data-id="${f.id}">${esc(f.ko)}</button>`).join('')}</div>` : ''}
      </div>`;
  }

  const tabs = [['all', '전체', total], ['feature', '기능', r.feature.length], ['menu', '메뉴 경로', r.menu.length],
    ['gesture', '제스처', r.gesture.length], ['setting', '설정 항목', r.setting.length]];
  const tab = ui.tab;

  const card = f => `<button class="card ${ui.selected === f.id ? 'is-selected' : ''}" data-id="${f.id}">
      <span class="t">${highlight(f.ko, [q])}</span>
      <span class="e">${highlight(f.en, [q])}</span>
      <span class="d">${highlight(f.purpose, [q])}</span>
      <span>${statusBadge(f.status)}</span>
    </button>`;

  const row = (f, extra = '') => `<button class="res-row" data-id="${f.id}">
      <div><div class="rt">${highlight(f.ko, [q])}</div>
      <div class="rs">${highlight(extra || f.en, [q])}</div></div>
      <span class="rm">${statusBadge(f.status)}<span class="rk">${f.path.join(' › ')}</span></span>
    </button>`;

  let body = '';
  const showFeatures = tab === 'all' || tab === 'feature';
  const showMenu = tab === 'all' || tab === 'menu';
  const showGesture = tab === 'all' || tab === 'gesture';
  const showSetting = tab === 'all' || tab === 'setting';

  if (showFeatures && r.feature.length) {
    body += `<div class="sec-head"><h2>기능</h2><span class="sub">${r.feature.length}건</span></div>`;
    body += r.feature.length > 8
      ? `<div class="res-list">${r.feature.map(f => row(f)).join('')}</div>`
      : `<div class="res-cards">${r.feature.map(card).join('')}</div>`;
  }
  if (showMenu && r.menu.length) {
    body += `<div class="sec-head"><h2>메뉴 경로</h2><span class="sub">${r.menu.length}건</span></div>
      <div class="res-list">${r.menu.slice(0, 20).map(f => row(f, f.path.join(' › '))).join('')}</div>`;
  }
  if (showGesture && r.gesture.length) {
    body += `<div class="sec-head"><h2>제스처</h2><span class="sub">${r.gesture.length}건</span></div>
      <div class="res-list">${r.gesture.map(g => `<button class="res-row" data-gesture="${g.id}">
        <div><div class="rt">${highlight(g.ko, [q])}</div><div class="rs">${highlight(g.en + ' — ' + g.result, [q])}</div></div>
        <span class="rm"><span class="rk">손가락 ${g.fingers}개</span></span></button>`).join('')}</div>`;
  }
  if (showSetting && r.setting.length) {
    body += `<div class="sec-head"><h2>설정 항목</h2><span class="sub">${r.setting.length}건</span></div>
      <div class="res-list">${r.setting.slice(0, 20).map(s => `<button class="res-row" data-id="${s.feature.id}">
        <div><div class="rt">${highlight(s.n, [q])}</div><div class="rs">${highlight(s.d, [q])}</div></div>
        <span class="rm"><span class="rk">${highlight(s.feature.ko, [q])}</span></span></button>`).join('')}</div>`;
  }

  return `${filters}
    <div class="res-tabs">${tabs.map(([k, l, n]) => `<button data-tab="${k}" class="${tab === k ? 'is-on' : ''}">${l}<span class="n">${n}</span></button>`).join('')}</div>
    ${tab === 'all' ? (r.feature.length > 4 ? body : `<p class="src-hint">결과 ${total}건</p>${body}`) : body}
    <div class="sec-head"><h2>다른 검색어</h2></div>
    <div class="sugg" style="justify-content:flex-start">${suggestions(q).terms.concat(suggestions(q).features.map(f => f.ko)).slice(0, 6)
      .map(t => `<button data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
}

function bindSearch() {
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => { ui.tab = b.dataset.tab; saveUI(); renderRoute(); }));
  $$('.fchip').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.f, v = b.dataset.v;
    toggleIn(ui.filters[k], v); saveUI(); renderRoute();
  }));
  $('.filters-head #fReset')?.addEventListener('click', () => {
    ui.filters = { cat: [], status: [], type: [] }; saveUI(); renderRoute();
  });
  $$('[data-q]').forEach(b => b.addEventListener('click', () => {
    ui.q = b.dataset.q; const q = $('#q'); if (q) q.value = ui.q; saveUI(); renderRoute();
  }));
  $$('[data-id]').forEach(b => b.addEventListener('click', () => go(`#/f/${b.dataset.id}`)));
  $$('[data-gesture]').forEach(b => b.addEventListener('click', () => openGesture(b.dataset.gesture)));
}

/* ----------------------------------------------------------- 제스처 목록 */
function gesturesHTML() {
  return `<div class="page">
    <h1>제스처 전체 안내</h1>
    <p class="lead">동영상 대신 <b>정지 도해</b>와 손가락 개수·방향·결과 설명으로만 정리했습니다.
    각 제스처는 Actions → Prefs → Gesture Controls에서 켜고 끌 수 있습니다.</p>
    ${GLIST.map(g => `<div class="gesture-card" id="g-${g.id}">
      <div class="gd">${gestureScreenHTML(g).replace('class="screen"', 'class="screen" style="font-size:6px"')}</div>
      <div style="flex:1;min-width:0">
        <div class="gt">${esc(g.ko)}</div>
        <div class="gk">${esc(g.en)} · 손가락 ${g.fingers}개</div>
        <div class="gd2">${esc(g.result)}</div>
        ${g.caution ? `<div class="gd2" style="color:var(--warn)">주의: ${esc(g.caution)}</div>` : ''}
      </div>
    </div>`).join('')}
    <p class="src-hint">출처: <a href="${APP_META.handbook.replace('/introduction', '/interface-gestures/gestures')}" target="_blank" rel="noopener">Procreate Handbook — Gestures</a></p>
  </div>`;
}

let gestureModalOpen = false;
function openGesture(id) {
  const g = GESTURE_BY_ID[id];
  if (!g) return;
  openModal({
    title: g.ko, sub: g.en,
    body: `<div style="max-width:420px;margin:0 auto 12px">${gestureScreenHTML(g)}</div>
      <dl class="kv"><dt>손가락</dt><dd>${g.fingers}개</dd><dt>결과</dt><dd>${esc(g.result)}</dd>
      ${g.caution ? `<dt>주의</dt><dd>${esc(g.caution)}</dd>` : ''}</dl>`,
    foot: `<button class="btn" data-close>닫기</button>`
  });
}

/* ------------------------------------------------------------- 즐겨찾기 */
function favoritesHTML() {
  const st = getState();
  if (!st.favorites.length) {
    return `<div class="page"><h1>즐겨찾기</h1>
      <div class="empty"><h3>자주 보는 기능을 모아 두세요</h3>
      <p>기능 화면 오른쪽 위의 ☆ 즐겨찾기 버튼을 누르면 여기에 추가됩니다. 순서는 ↑↓ 버튼으로 바꿀 수 있습니다.</p></div></div>`;
  }
  return `<div class="page">
    <h1>즐겨찾기</h1>
    <p class="lead">순서를 바꾸면 기기 저장소에 그대로 유지됩니다. 왼쪽 목록의 “즐겨찾기” 탭에서도 같은 목록을 볼 수 있습니다.</p>
    ${st.favorites.map((row, i) => {
      const f = FEATURE_BY_ID[row.id];
      if (!f) return '';
      return `<div class="fav-row">
        <span class="idx">${i + 1}</span>
        <div class="ttl"><b>${esc(f.ko)}</b><span>${esc(f.en)} · ${f.path.join(' › ')}</span></div>
        <button class="mini" data-up="${f.id}" ${i === 0 ? 'disabled' : ''} aria-label="위로">↑</button>
        <button class="mini" data-down="${f.id}" ${i === st.favorites.length - 1 ? 'disabled' : ''} aria-label="아래로">↓</button>
        <button class="btn" data-id="${f.id}" style="min-height:38px">열기</button>
        <button class="btn danger" data-remove="${f.id}" style="min-height:38px">제거</button>
      </div>`;
    }).join('')}
  </div>`;
}

function bindFavorites() {
  $$('[data-up]').forEach(b => b.addEventListener('click', () => { moveFavorite(b.dataset.up, -1); renderRoute(); }));
  $$('[data-down]').forEach(b => b.addEventListener('click', () => { moveFavorite(b.dataset.down, 1); renderRoute(); }));
  $$('[data-remove]').forEach(b => b.addEventListener('click', () => {
    toggleFavorite(b.dataset.remove); toast('즐겨찾기에서 제거했습니다.'); renderRoute();
  }));
  $$('[data-id]').forEach(b => b.addEventListener('click', () => go(`#/f/${b.dataset.id}`)));
}

/* --------------------------------------------------------------- 설정 뷰 */
function settingsHTML() {
  const st = getState();
  const v = VERSIONS.find(x => x.id === st.settings.version) || VERSIONS[0];
  const stats = contentStats();
  return `<div class="page">
    <h1>설정</h1>
    <p class="lead">모든 설정은 이 브라우저에만 저장됩니다. 로그인·계정·서버 전송은 없습니다.</p>

    <div class="sec-head"><h2>화면</h2></div>
    <div class="setrow"><div class="st"><b>테마</b><span>어두운 화면(기본)과 밝은 화면 중 선택</span></div>
      <div class="seg" style="max-width:200px">
        <button data-theme="dark" class="${st.settings.theme === 'dark' ? 'is-on' : ''}">다크</button>
        <button data-theme="light" class="${st.settings.theme === 'light' ? 'is-on' : ''}">라이트</button>
      </div>
    </div>

    <div class="sec-head"><h2>기준 버전</h2><span class="sub">버전을 바꿔도 즐겨찾기와 설정은 그대로 유지됩니다</span></div>
    <div class="setrow"><div class="st"><b>설명 기준 버전</b><span>${esc(v.note)}</span></div>
      <select id="versionSel" class="fchip" style="border-radius:10px;padding:10px">
        ${VERSIONS.map(x => `<option value="${x.id}" ${x.id === st.settings.version ? 'selected' : ''}>${esc(x.label)}${x.verified ? ' — 검증됨' : ' — 미검증'}</option>`).join('')}
      </select>
    </div>
    ${v.verified ? '' : `<div class="note warn">선택한 버전은 <b>검증되지 않은 버전</b>입니다. ${esc(v.diff || '')}</div>`}
    <table class="diff" style="margin-top:8px">
      <thead><tr><th>버전</th><th>검증 여부</th><th>기준 버전과의 차이</th></tr></thead>
      <tbody>${VERSIONS.map(x => `<tr><td>${esc(x.id)}</td><td>${x.verified ? '확인 완료' : '미확인'}</td><td>${esc(x.diff || '기준 버전')}</td></tr>`).join('')}</tbody>
    </table>

    <div class="sec-head"><h2>콘텐츠</h2><span class="sub">현재 ${stats.features}개 기능</span></div>
    <div class="setrow"><div class="st"><b>콘텐츠 버전</b><span>${esc(st.content.version || APP_META.contentVersion)} · 적용 ${st.content.appliedAt ? esc(fmtDate(st.content.appliedAt)) : '내장 기본값'}</span></div>
      <button class="btn" id="updateCheck">업데이트 확인</button></div>
    <div class="btn-row">
      <button class="btn" id="contentExport">콘텐츠 내보내기(JSON)</button>
      <label class="btn" for="contentFile">콘텐츠 가져오기</label>
      <input id="contentFile" type="file" accept="application/json,.json" hidden>
      <button class="btn danger" id="contentRevert">내장 콘텐츠로 되돌리기</button>
    </div>
    <p class="src-hint">콘텐츠는 기능 데이터만 교체합니다(설명·이미지·버전 정보). 앱 코드와 분리되어 있으므로 앱을 다시 배포하지 않고 설명을 갱신할 수 있습니다.</p>

    <div class="sec-head"><h2>내 데이터</h2></div>
    <div class="setrow"><div class="st"><b>백업(JSON 내보내기)</b><span>즐겨찾기·설정·최근 본 기능</span></div>
      <button class="btn" id="backupBtn">내보내기</button></div>
    <div class="setrow"><div class="st"><b>복원(가져오기)</b><span>다른 기기에서 내보낸 파일도 복원할 수 있습니다. 복원 전 현재 상태를 자동 백업합니다.</span></div>
      <label class="btn" for="restoreFile">파일 고르기</label>
      <input id="restoreFile" type="file" accept="application/json,.json" hidden>
    </div>
    <div class="btn-row">
      <button class="btn" id="snapshotRestore" ${st.snapshot ? '' : 'disabled'}>복원 전 백업으로 되돌리기</button>
      <button class="btn danger" id="resetBtn">내 데이터 초기화</button>
    </div>

    <div class="sec-head"><h2>오류 로그</h2><span class="sub">${st.logs.length}건</span></div>
    <div class="btn-row">
      <button class="btn" id="logExport">로그 내보내기</button>
      <button class="btn danger" id="logClear">로그 지우기</button>
    </div>
    <div id="logs">${st.logs.length ? st.logs.slice(-8).reverse().map(l => `<div class="log-entry">
        <div class="lt">${esc(fmtDate(l.ts))} · ${esc(l.type)} · ${esc(l.featureId || '-')}</div>
        <div class="lm">${esc(l.message)}</div>
        ${l.detail ? `<div class="ld">${esc(l.detail)}</div>` : ''}
      </div>`).join('') : '<p class="src-hint">기록된 오류가 없습니다.</p>'}</div>

    <div class="sec-head"><h2>안내</h2></div>
    <div class="setrow"><div class="st"><b>앱 정보</b><span>Procreate 5.4.11 기능 안내 · 앱 버전 ${esc(APP_META.appVersion)}</span></div>
      <button class="btn" id="aboutBtn">출처·검증 안내</button></div>
  </div>`;
}

function bindSettings() {
  $$('[data-theme]').forEach(b => b.addEventListener('click', () => {
    setSetting('theme', b.dataset.theme); applyTheme(b.dataset.theme); renderRoute();
  }));
  $('#versionSel')?.addEventListener('change', e => {
    setSetting('version', e.target.value);
    toast('기준 버전을 바꿨습니다. 즐겨찾기와 설정은 그대로 유지됩니다.');
    renderRoute();
  });
  $('#aboutBtn')?.addEventListener('click', () => go('#/about'));
  $('#updateCheck')?.addEventListener('click', checkForUpdate);

  $('#contentExport')?.addEventListener('click', () => {
    downloadJSON(`procreate-guide-content-${APP_META.contentVersion}.json`, {
      schemaVersion: 1, contentVersion: APP_META.contentVersion, generatedAt: new Date().toISOString(),
      features: FEATURES.map(f => ({
        id: f.id, cat: f.cat, ko: f.ko, en: f.en, path: f.path, status: f.status, verifyNote: f.verifyNote,
        purpose: f.purpose, easy: f.easy, entry: f.entry, steps: f.steps, settings: f.settings,
        cautions: f.cautions, mistakes: f.mistakes, similar: f.similar, related: f.related,
        sources: f.sources, screen: f.screen
      }))
    });
  });
  $('#contentFile')?.addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(txt => {
      let data; try { data = JSON.parse(txt); } catch { toast('JSON을 읽지 못했습니다.'); return; }
      const res = validateContent(data);
      if (!res.ok) { toast('호환되지 않습니다: ' + res.errors[0]); return; }
      try {
        const bundle = applyContentBundle(data, data.mode || 'full');
        replaceState({ ...getState(), snapshot: { ...getState().snapshot, content: { features: FEATURES, at: Date.now() } } });
        localStorage.setItem('procreate-guide.content.v1', JSON.stringify(data));
        setActiveFeatures(bundle.features);
        patchState({ content: { version: data.contentVersion || 'custom', appliedAt: Date.now(), source: 'file' } });
        toast(`콘텐츠를 적용했습니다 (${bundle.count}개 기능).`);
        renderRoute();
      } catch (err) {
        recordError('content', '콘텐츠 적용 실패', { detail: String(err && err.message) });
        toast('적용에 실패해 기존 콘텐츠를 유지합니다.');
      }
    });
  });
  $('#contentRevert')?.addEventListener('click', () => {
    localStorage.removeItem('procreate-guide.content.v1');
    patchState({ content: { version: null, appliedAt: null, source: null } });
    toast('내장 콘텐츠로 되돌렸습니다. 새로 고칩니다…');
    setTimeout(() => location.reload(), 600);
  });

  $('#backupBtn')?.addEventListener('click', () => {
    const st = getState();
    downloadJSON(`procreate-guide-backup-${new Date().toISOString().slice(0, 10)}.json`, {
      kind: 'procreate-guide-backup', exportedAt: new Date().toISOString(), app: APP_META.appVersion,
      state: { settings: st.settings, favorites: st.favorites, last: st.last }
    });
  });
  $('#restoreFile')?.addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(txt => {
      let data; try { data = JSON.parse(txt); } catch { toast('백업 파일을 읽지 못했습니다.'); return; }
      if (data.kind !== 'procreate-guide-backup' || !data.state) { toast('이 안내서의 백업 파일이 아닙니다.'); return; }
      const ok = confirm('현재 즐겨찾기·설정을 이 백업으로 바꿉니다. 계속할까요?');
      if (!ok) return;
      const prev = getState();
      patchState({ snapshot: { settings: prev.settings, favorites: prev.favorites, last: prev.last, at: Date.now() } });
      replaceState({
        ...prev,
        settings: { ...prev.settings, ...(data.state.settings || {}) },
        favorites: Array.isArray(data.state.favorites) ? data.state.favorites : prev.favorites,
        last: data.state.last || prev.last,
        snapshot: { settings: prev.settings, favorites: prev.favorites, last: prev.last, at: Date.now() }
      });
      applyTheme(getState().settings.theme);
      toast('백업을 복원했습니다.');
      renderRoute();
    });
  });
  $('#snapshotRestore')?.addEventListener('click', () => {
    const snap = getState().snapshot;
    if (!snap) return;
    if (!confirm('복원 전 백업으로 되돌릴까요?')) return;
    replaceState({ ...getState(), settings: snap.settings || getState().settings, favorites: snap.favorites || getState().favorites, last: snap.last || getState().last });
    toast('이전 상태로 되돌렸습니다.');
    renderRoute();
  });
  $('#resetBtn')?.addEventListener('click', () => {
    if (!confirm('즐겨찾기·설정을 모두 지웁니다. 계속할까요?')) return;
    resetUserData(); applyTheme('dark'); toast('초기화했습니다.'); renderRoute();
  });
  $('#logExport')?.addEventListener('click', () => downloadJSON('procreate-guide-errors.json', JSON.parse(exportLogs())));
  $('#logClear')?.addEventListener('click', () => { clearLogs(); toast('로그를 지웠습니다.'); renderRoute(); });
}

function downloadJSON(name, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

/* 온라인 변경 확인 — content/manifest.json 이 배포되면 새 콘텐츠를 안내 */
async function checkForUpdate() {
  try {
    const res = await fetch('./content/manifest.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('manifest 없음');
    const man = await res.json();
    if (man.contentVersion && man.contentVersion !== APP_META.contentVersion) {
      showBanner(`새 콘텐츠(${man.contentVersion})가 있습니다.`, 'info', {
        label: '적용', run: () => loadContentUpdate(man)
      });
    } else {
      toast('현재 최신 콘텐츠입니다.');
    }
  } catch (e) {
    toast('업데이트 정보를 확인할 수 없습니다(오프라인이거나 배포 정보가 없음).');
  }
}

async function loadContentUpdate(man) {
  try {
    const payload = await (await fetch(man.url, { cache: 'no-store' })).json();
    const v = validateContent(payload);
    if (!v.ok) throw new Error(v.errors[0]);
    const bundle = applyContentBundle(payload, payload.mode || 'full');
    replaceState({ ...getState(), snapshot: { ...getState().snapshot, content: { ...getState().content, at: Date.now() } } });
    localStorage.setItem('procreate-guide.content.v1', JSON.stringify(payload));
    setActiveFeatures(bundle.features);
    patchState({ content: { version: payload.contentVersion || man.contentVersion, appliedAt: Date.now(), source: 'online' } });
    showBanner('새 콘텐츠를 적용했습니다.', 'ok', null, 2600);
    renderRoute();
  } catch (e) {
    recordError('content', '온라인 콘텐츠 적용 실패 — 기존 콘텐츠를 유지합니다.', { detail: String(e && e.message) });
    toast('적용에 실패해 기존 콘텐츠로 계속 동작합니다.');
  }
}

/* --------------------------------------------------- 출처·검증 안내 뷰 */
function aboutHTML() {
  const stats = contentStats();
  const rows = CATEGORIES.map(c => {
    const l = featuresByCat(c.id);
    if (!l.length) return '';
    const v = l.filter(f => f.status === 'verified').length;
    const p = l.filter(f => f.status === 'partial').length;
    const u = l.filter(f => f.status === 'unverified').length;
    return `<tr><td>${c.icon} ${esc(c.ko)}</td><td>${l.length}</td><td>${v}</td><td>${p}</td><td>${u}</td></tr>`;
  }).join('');
  return `<div class="page">
    <h1>출처와 검증 안내</h1>
    <p class="lead">이 안내서는 Procreate for iPad 공식 핸드북 5.4 문서를 기준으로 내용을 작성했습니다.
    확인하지 못한 항목은 숨기지 않고 “일부 확인·미확인”으로 표시합니다.</p>

    <div class="note">기준 버전 <b>Procreate ${APP_META.baseVersion}</b> · 공식 핸드북
      <a href="${APP_META.handbook}" target="_blank" rel="noopener">help.procreate.com/procreate/handbook/introduction</a></div>

    <div class="sec-head"><h2>화면 자료의 종류</h2></div>
    <dl class="kv">
      <dt>실제 화면</dt><dd>Procreate 앱 화면을 캡처한 자료. 이 버전에서는 실제 캡처를 확보하지 않아 사용하지 않았습니다.</dd>
      <dt>안내용 재현 화면</dt><dd>이 안내서를 위해 새로 그린 화면. 실제 앱 화면이 아닙니다.</dd>
      <dt>설명 도해</dt><dd>손가락 개수·방향·결과를 설명하는 도식.</dd>
    </dl>

    <div class="sec-head"><h2>분류별 검증 현황</h2><span class="sub">총 ${stats.features}개 기능</span></div>
    <table class="diff">
      <thead><tr><th>분류</th><th>기능</th><th>확인 완료</th><th>일부 확인</th><th>미확인</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="sec-head"><h2>명시적 제외 범위</h2></div>
    <p class="lead">요청서에 따라 다음은 이 안내서의 목차에 포함하지 않았습니다: 애니메이션, 파일 관리·내보내기, 이미지 삽입, 텍스트 도구, 도형 도구, 진도·퀴즈·과제, 로그인·계정.</p>

    <div class="sec-head"><h2>콘텐츠·앱 버전</h2></div>
    <pre style="font-size:12px;color:var(--txt-2);overflow:auto">${esc(JSON.stringify(contentManifest(), null, 2))}</pre>
  </div>`;
}

/* --------------------------------------------------------------- 모달 */
function openModal({ title, sub, body, foot }) {
  const host = $('#modal');
  host.hidden = false;
  host.innerHTML = `<div class="modal-backdrop" data-close></div>
    <div class="modal" role="dialog" aria-modal="true">
      <button class="close" data-close aria-label="닫기">✕</button>
      <h2>${esc(title || '')}</h2>${sub ? `<div class="msub">${esc(sub)}</div>` : ''}
      <div>${body || ''}</div><div class="mfoot">${foot || ''}</div>
    </div>`;
  host.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  host.querySelectorAll('.modal [data-close]').forEach(b => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', escModal);
}
function escModal(e) { if (e.key === 'Escape') closeModal(); }
function closeModal() {
  const host = $('#modal');
  host.hidden = true; host.innerHTML = '';
  document.removeEventListener('keydown', escModal);
}

export function showOnboarding() {
  openModal({
    title: 'Procreate 5.4.11 기능 안내에 오신 것을 환영합니다',
    sub: 'Procreate를 대체하거나 조작하는 앱이 아니라, 사용 중 옆에서 찾아보는 안내서입니다.',
    body: `<div class="onboard-art">
      <b>이 안내서의 약속</b>
      <ul>
        <li>화면은 모두 <b>안내용 재현 화면</b>과 <b>설명 도해</b>입니다. 실제 Procreate 화면과 다릅니다.</li>
        <li>확인이 부족한 항목은 <b>일부 확인·미확인</b>으로 표시하며 숨기지 않습니다.</li>
        <li>즐겨찾기·설정은 이 브라우저에만 저장됩니다. 로그인도 서버도 없습니다.</li>
        <li>인터넷이 끊겨도 저장된 콘텐츠로 계속 열립니다.</li>
      </ul>
    </div>`,
    foot: `<button class="btn primary" id="obDone">확인했습니다</button>`
  });
  $('#obDone')?.addEventListener('click', () => {
    setSetting('onboarded', true); closeModal();
  });
}

/* ------------------------------------------------------------- 라우팅 */
export function renderRoute() {
  const route = parseHash();
  const tree = $('#tree'), view = $('#view'), rail = $('#rail');
  if (!tree || !view) return;

  // 트리는 모든 화면에서 공통 표시(상세 화면 이동 후에도 유지)
  tree.innerHTML = treeHTML();
  bindTree();
  rail.innerHTML = railHTML();
  bindRail();

  if (route.name === 'f' && FEATURE_BY_ID[route.arg]) {
    const f = FEATURE_BY_ID[route.arg];
    view.className = 'detail';
    view.innerHTML = detailHTML(f);
    bindDetail(f);
    setCurrentFeature(f.id);
    setLast(f.id);
    document.title = `${f.ko} — Procreate 5.4.11 기능 안내`;
    if (!ui.open.includes(f.cat)) { ui.open.push(f.cat); }
    ui.cat = f.cat; ui.selected = f.id; saveUI();
    tree.innerHTML = treeHTML(); bindTree();
    return;
  }

  view.className = 'panel-main';
  setCurrentFeature(null);

  if (route.name === 'search') {
    view.innerHTML = searchHTML();
    bindSearch();
    document.title = `검색: ${ui.q} — Procreate 5.4.11 기능 안내`;
  } else if (route.name === 'gestures') {
    view.innerHTML = gesturesHTML();
    document.title = '제스처 — Procreate 5.4.11 기능 안내';
  } else if (route.name === 'favorites') {
    view.innerHTML = favoritesHTML();
    bindFavorites();
    document.title = '즐겨찾기 — Procreate 5.4.11 기능 안내';
  } else if (route.name === 'settings') {
    view.innerHTML = settingsHTML();
    bindSettings();
    document.title = '설정 — Procreate 5.4.11 기능 안내';
  } else if (route.name === 'about') {
    view.innerHTML = aboutHTML();
    document.title = '출처·검증 안내 — Procreate 5.4.11 기능 안내';
  } else {
    view.innerHTML = homeHTML();
    document.title = 'Procreate 5.4.11 기능 안내';
    $$('.card[data-cat]', view).forEach(b => b.addEventListener('click', () => { ui.cat = b.dataset.cat; saveUI(); renderRoute(); }));
    $$('.card[data-gesture]', view).forEach(b => b.addEventListener('click', () => openGesture(b.dataset.gesture)));
    $$('.card[data-id]', view).forEach(b => b.addEventListener('click', () => go(`#/f/${b.dataset.id}`)));
    $('#backCats')?.addEventListener('click', () => { ui.cat = null; saveUI(); renderRoute(); });
    $('#allGestures')?.addEventListener('click', () => go('#/gestures'));
  }
}
