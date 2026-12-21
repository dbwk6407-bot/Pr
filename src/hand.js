/* 손 그림 · 제스처 도해 (직접 그린 SVG)
   - 외부 일러스트를 쓰지 않고 선과 면으로 새로 그린다.
   - 좌표계: 제스처 도해는 800x500, 스크린샷 위 덧그림은 스크린샷 픽셀 좌표. */
export const RED = '#e5322d';
const SKIN = '#f6cfaa', EDGE = '#b97a4d', NAIL = '#fff2e6';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const avg = a => a.reduce((s, v) => s + v, 0) / a.length;

export function textW(s, fs) {
  let w = 0;
  for (const ch of String(s)) w += ch.charCodeAt(0) > 0x2e80 ? fs : fs * 0.58;
  return w;
}

/* 라벨 알약(빨간 테두리, 책 스타일) */
export function pill(x, y, text, { fs = 26, anchor = 'start' } = {}) {
  const pad = fs * 0.55, w = textW(text, fs) + pad * 2, h = fs * 1.75;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="${fs * 0.3}" fill="#fff" stroke="${RED}" stroke-width="${fs * 0.11}"/>` +
    `<text x="${x0 + pad}" y="${y + h / 2}" font-size="${fs}" dominant-baseline="central" fill="#222" font-weight="700">${esc(text)}</text>`;
}

export function arrow(x1, y1, x2, y2, { k = 1, color = RED } = {}) {
  const w = 10 * k, head = 34 * k, a = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - Math.cos(a) * head * 0.7, by = y2 - Math.sin(a) * head * 0.7;
  const p1 = [x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)];
  const p2 = [x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)];
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${color}"/>`;
}

export function curve(x1, y1, cx, cy, x2, y2, { k = 1, color = RED } = {}) {
  const w = 10 * k, head = 34 * k, a = Math.atan2(y2 - cy, x2 - cx);
  const bx = x2 - Math.cos(a) * head * 0.7, by = y2 - Math.sin(a) * head * 0.7;
  const p1 = [x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)];
  const p2 = [x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)];
  return `<path d="M${x1} ${y1} Q${cx} ${cy} ${bx} ${by}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${color}"/>`;
}

export function ripple(x, y, k = 1) {
  return [38, 66].map((r, i) =>
    `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="${RED}" stroke-width="${6 * k}" opacity="${i ? 0.45 : 0.9}"/>`).join('');
}

/* 손: 손가락 끝(tips)을 지정하면 손가락·손바닥·엄지를 그려 준다.
   tips: [{x, y, a}]  a = 손가락이 손바닥 쪽으로 기우는 각도(도). s = 크기. */
export function hand(tips, { s = 1, op = 1, thumb = true, pt = 125 } = {}) {
  const W = 46 * s, L0 = 190 * s;
  const bases = tips.map(t => {
    const a = (t.a || 0) * Math.PI / 180, L = L0 * (t.l || 1);
    return { x: t.x + Math.sin(a) * L, y: t.y + Math.cos(a) * L };
  });
  const full = tips.filter(t => !t.l);                 // 엄지(l 지정)는 손바닥 위치 계산에서 제외
  const ref = (full.length ? full : tips).map(t => bases[tips.indexOf(t)]);
  const xs = ref.map(b => b.x), mx = avg(xs), my = avg(ref.map(b => b.y));
  const pw = Math.max(150 * s, Math.max(...xs) - Math.min(...xs) + 120 * s);
  const palm = { x: mx - pw / 2, y: my - pt * s, w: pw, h: 430 * s, r: 70 * s };
  const fingers = tips.map((t, i) => `M${t.x} ${t.y}L${bases[i].x} ${bases[i].y}`).join('');
  const th = thumb
    ? `M${palm.x + 34 * s} ${palm.y + 170 * s}L${palm.x - 50 * s} ${palm.y + 50 * s}` : '';
  const rect = (extra) => `<rect x="${palm.x}" y="${palm.y}" width="${palm.w}" height="${palm.h}" rx="${palm.r}" ${extra}/>`;
  const nails = tips.map(t => {
    const a = (t.a || 0);
    const nx = t.x + Math.sin(a * Math.PI / 180) * 26 * s, ny = t.y + Math.cos(a * Math.PI / 180) * 26 * s;
    return `<ellipse cx="${nx}" cy="${ny}" rx="${13 * s}" ry="${17 * s}" fill="${NAIL}" opacity=".85" transform="rotate(${-a} ${nx} ${ny})"/>`;
  }).join('');
  return `<g opacity="${op}">` +
    `<g stroke-linecap="round" fill="none"><path d="${fingers}${th}" stroke="${EDGE}" stroke-width="${W + 11 * s}"/>${rect(`fill="${EDGE}" stroke="${EDGE}" stroke-width="${11 * s}"`)}</g>` +
    `<g stroke-linecap="round" fill="none"><path d="${fingers}${th}" stroke="${SKIN}" stroke-width="${W}"/>${rect(`fill="${SKIN}"`)}</g>` +
    nails + `</g>`;
}

/* ------------------------------------------------------------ 제스처 도해 */
const base = (extra = '') =>
  `<rect x="40" y="30" width="720" height="420" rx="34" fill="#2b2a31"/>` +
  `<rect x="64" y="54" width="672" height="372" rx="12" fill="#fff"/>` +
  `<ellipse cx="400" cy="235" rx="175" ry="112" fill="#efedf8" stroke="#d8d4ee" stroke-width="3"/>${extra}`;

const spread = (n, sp, x0 = 400) => Array.from({ length: n }, (_, i) => x0 + (i - (n - 1) / 2) * sp);

function tapFig(n) {
  const xs = spread(n, 62);
  const tips = xs.map((x, i) => ({ x, y: 250 + Math.abs(i - (n - 1) / 2) * 10, a: (i - (n - 1) / 2) * 7 }));
  const rk = n >= 3 ? 0.72 : 1;
  return base(hand(tips) + tips.map(t => ripple(t.x, t.y, rk)).join('') + pill(560, 110, '탭'));
}

const PINCH_TIPS = [{ x: 318, y: 330, a: 52, l: 0.9 }, { x: 448, y: 192, a: -10 }];
const PH = { thumb: false, pt: 20 };

const FIGS = {
  tap: o => tapFig(o.n || 2),

  pinchOut: () => base(hand(PINCH_TIPS, PH) +
    arrow(466, 176, 548, 96) + arrow(313, 337, 232, 418) + pill(96, 78, '벌리기 → 확대')),

  pinchIn: () => base(hand(PINCH_TIPS, PH) +
    arrow(545, 96, 470, 170) + arrow(222, 420, 290, 354) + pill(96, 78, '모으기 → 축소')),

  twist: () => base(
    `<ellipse cx="400" cy="235" rx="175" ry="112" fill="none" stroke="#b9b3e0" stroke-width="4" stroke-dasharray="12 9" transform="rotate(-28 400 235)"/>` +
    hand(PINCH_TIPS, PH) +
    curve(430, 140, 580, 140, 595, 275) + curve(345, 385, 205, 385, 190, 250) + pill(96, 78, '돌리듯 비틀기')),

  fit: () => base(
    `<rect x="120" y="96" width="560" height="288" rx="10" fill="none" stroke="#b9b3e0" stroke-width="4" stroke-dasharray="12 9"/>` +
    hand(PINCH_TIPS, PH) +
    arrow(545, 96, 470, 170) + arrow(222, 420, 290, 354) +
    pill(96, 78, '빠르게 모으고 손 떼기')),

  scrub: () => {
    const tips = [330, 400, 470].map((x, i) => ({ x, y: 262 - (i === 1 ? 8 : 0), a: (i - 1) * 8 }));
    return base(
      hand(tips.map(t => ({ ...t, x: t.x - 120 })), { op: 0.22 }) + hand(tips.map(t => ({ ...t, x: t.x + 120 })), { op: 0.22 }) +
      hand(tips) + arrow(392, 160, 232, 160) + arrow(408, 160, 568, 160) + pill(500, 84, '좌우로 문지르기'));
  },

  swipeDown: () => {
    const tips = [200, 262, 324].map((x, i) => ({ x, y: 150 - (i === 1 ? 8 : 0), a: (i - 1) * 7 }));
    const items = ['잘라내기', '복사', '전체 복사', '복제', '잘라내고 붙여넣기', '붙여넣기'];
    const menu = `<rect x="500" y="86" width="232" height="276" rx="16" fill="#fff" stroke="#c9c6d3" stroke-width="3"/>` +
      items.map((t, i) => `<text x="520" y="${126 + i * 42}" font-size="21" fill="#333" dominant-baseline="central">${esc(t)}</text>` +
        (i ? `<line x1="504" y1="${105 + i * 42}" x2="728" y2="${105 + i * 42}" stroke="#e6e3ee" stroke-width="2"/>` : '')).join('');
    return base(
      hand(tips.map(t => ({ ...t, y: t.y + 130 })), { op: 0.2 }) + hand(tips) +
      arrow(120, 110, 120, 330) + menu);
  },

  qs1: () => {
    const pts = [];
    for (let d = 0; d <= 335; d += 7) {
      const r = 105 + Math.sin(d * 0.09) * 9, a = (d + 25) * Math.PI / 180;
      pts.push([400 + r * Math.cos(a), 240 + r * Math.sin(a)]);
    }
    const path = 'M' + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
    const end = pts[pts.length - 1];
    return base(`<path d="${path}" fill="none" stroke="#2a2a30" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
      hand([{ x: end[0], y: end[1], a: -8 }]) + ripple(end[0], end[1]) +
      `<circle cx="${end[0]}" cy="${end[1]}" r="92" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="14 11" opacity=".8"/>` +
      pill(96, 78, '그린 뒤 손을 떼지 않고 유지', { fs: 24 }));
  },

  qs2: () => {
    const pts = [];
    for (let d = 0; d <= 335; d += 7) {
      const r = 105 + Math.sin(d * 0.09) * 9, a = (d + 25) * Math.PI / 180;
      pts.push([400 + r * Math.cos(a), 240 + r * Math.sin(a)]);
    }
    const path = 'M' + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
    return base(`<path d="${path}" fill="none" stroke="#bdb9cf" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/>` +
      `<circle cx="400" cy="240" r="108" fill="none" stroke="#2a2a30" stroke-width="7"/>` +
      pill(96, 78, '반듯한 도형으로 바뀝니다', { fs: 24 }));
  }
};

export function gestureSVG(kind, opts = {}, alt = '') {
  const inner = FIGS[kind](opts);
  return `<svg class="gfig" viewBox="0 0 800 500" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
