import { GROUPS, ITEMS, BY_ID } from './content.js';
import { figureHTML } from './figure.js';

const app = document.getElementById('app');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const GROUP_BY_ID = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const pad = n => String(n).padStart(2, '0');

function home() {
  document.title = '드로잉 앱 입문 가이드';
  let n = 0;
  const sections = GROUPS.map(g => {
    const rows = ITEMS.filter(i => i.group === g.id).map(i => {
      n++;
      return `<a class="row" href="#/i/${i.id}"><span class="no">${pad(n)}</span>` +
        `<span class="rt"><strong>${esc(i.title)}</strong><small>${esc(i.summary)}</small></span><span class="go" aria-hidden="true">›</span></a>`;
    }).join('');
    return `<section class="group"><h2>${esc(g.name)}<small>${esc(g.desc)}</small></h2>${rows}</section>`;
  }).join('');
  app.innerHTML = `
    <header class="hero">
      <p class="eyebrow">Procreate 사용자를 위한 비공식 안내서</p>
      <h1>드로잉 앱 입문 가이드</h1>
      <p class="lead">처음 쓰는 사람에게 꼭 필요한 ${ITEMS.length}가지만 골랐습니다. 그림을 보고 순서대로 확인하세요.</p>
    </header>
    <main class="home">${sections}</main>
    <footer class="foot">
      <p>이 안내서는 Procreate와 제휴·보증 관계가 없는 비공식 자료입니다. Procreate는 Savage Interactive Pty Ltd.의 상표입니다.</p>
      <p>화면 이미지는 직접 촬영(한국어 UI)했고, 설명은 공식 핸드북을 바탕으로 합니다. 각 항목 아래에서 출처를 확인할 수 있습니다.</p>
    </footer>`;
}

function item(id) {
  const it = BY_ID[id];
  if (!it) return home();
  const idx = ITEMS.indexOf(it), prev = ITEMS[idx - 1], next = ITEMS[idx + 1];
  document.title = `${it.title} · 드로잉 앱 입문 가이드`;
  const g = GROUP_BY_ID[it.group];
  const terms = it.terms ? `<section class="block"><h3>메뉴 항목</h3><dl class="terms">${it.terms.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></section>` : '';
  const tips = (it.tips || []).map(t => `<div class="tip"><span class="tip-badge">TIP</span><p>${esc(t)}</p></div>`).join('');
  app.innerHTML = `
    <div class="bar"><a class="back" href="#/">‹ 목록</a><span class="chip">${esc(g.name)}</span><span class="cnt">${idx + 1} / ${ITEMS.length}</span></div>
    <main class="item">
      <h1>${esc(it.title)}</h1>
      <p class="sum">${esc(it.summary)}</p>
      <div class="figs">${it.figs.map(figureHTML).join('')}</div>
      <section class="block"><h3>이렇게 합니다</h3><ol class="steps">${it.steps.map((s, i) => `<li><b>${pad(i + 1)}</b><span>${esc(s)}</span></li>`).join('')}</ol></section>
      ${terms}
      ${tips ? `<section class="block">${tips}</section>` : ''}
      <p class="src">출처: ${it.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p>
    </main>
    <nav class="pager">
      ${prev ? `<a href="#/i/${prev.id}" class="p"><small>이전</small>${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="#/i/${next.id}" class="n"><small>다음</small>${esc(next.title)}</a>` : `<a href="#/" class="n"><small>끝</small>목록으로</a>`}
    </nav>`;
}

function route() {
  const m = location.hash.match(/^#\/i\/([\w-]+)/);
  m ? item(m[1]) : home();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
