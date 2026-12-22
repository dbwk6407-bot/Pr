/* 손 그림 · 제스처 도해 (직접 그린 SVG)
   - 외부 일러스트를 쓰지 않고 선과 면으로 새로 그린다.
   - 좌표계: 제스처 도해는 800x500, 스크린샷 위 덧그림은 스크린샷 픽셀 좌표. */
export const RED = '#e5322d';
export const ANIM = !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
const D = 3;
export const an = (attr, vals, dur = D, extra = '') => ANIM ? `<animate attributeName="${attr}" values="${vals.join(';')}" dur="${dur}s" repeatCount="indefinite" ${extra}/>` : '';
export const anT = (type, vals, dur = D) => ANIM ? `<animateTransform attributeName="transform" type="${type}" values="${vals.join(';')}" dur="${dur}s" repeatCount="indefinite"/>` : '';
export const fade = (c, vals, st, dur = D) => `<g opacity="${ANIM ? vals[0] : st}">${c}${an('opacity', vals, dur)}</g>`;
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

export function rippleA(x, y, k = 1) {
  return [38, 66].map((r, i) =>
    `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="${RED}" stroke-width="${6 * k}" opacity="${i ? 0.45 : 0.9}">` +
    an('r', [r * k, r * k * 1.22, r * k], 1.6) + an('opacity', i ? [0.45, 0.1, 0.45] : [0.9, 0.35, 0.9], 1.6) + `</circle>`).join('');
}

const f1 = n => (+n).toFixed(1);
function geom(tips, { s, thumb, pt }) {
  const W = 46 * s, L0 = 190 * s;
  const bases = tips.map(t => {
    const a = (t.a || 0) * Math.PI / 180, L = L0 * (t.l || 1);
    return { x: t.x + Math.sin(a) * L, y: t.y + Math.cos(a) * L };
  });
  const full = tips.filter(t => !t.l);
  const ref = (full.length ? full : tips).map(t => bases[tips.indexOf(t)]);
  const xs = ref.map(b => b.x), mx = avg(xs), my = avg(ref.map(b => b.y));
  const pw = Math.max(150 * s, Math.max(...xs) - Math.min(...xs) + 120 * s);
  const palm = { x: mx - pw / 2, y: my - pt * s, w: pw, h: 430 * s, r: 70 * s };
  const fingers = tips.map((t, i) => `M${f1(t.x)} ${f1(t.y)}L${f1(bases[i].x)} ${f1(bases[i].y)}`).join('');
  const th = thumb ? `M${f1(palm.x + 34 * s)} ${f1(palm.y + 170 * s)}L${f1(palm.x - 50 * s)} ${f1(palm.y + 50 * s)}` : '';
  const nails = tips.map(t => {
    const a = t.a || 0;
    return { cx: t.x + Math.sin(a * Math.PI / 180) * 26 * s, cy: t.y + Math.cos(a * Math.PI / 180) * 26 * s, a };
  });
  return { d: fingers + th, palm, nails };
}

/* 손: frames = 손가락 끝 위치 목록의 배열. 2개 이상이면 프레임 사이를 움직인다.
   tips: [{x, y, a, l}]  a = 손가락이 기우는 각도(도), l = 엄지 길이 배율. still = 움직임을 끈 때 보여 줄 프레임 번호. */
export function handA(frames, { s = 1, op = 1, thumb = true, pt = 125, dur = D, still = 0 } = {}) {
  const W = 46 * s;
  const gs = frames.map(f => geom(f, { s, thumb, pt }));
  const anim = ANIM && frames.length > 1;
  const g = gs[anim ? 0 : Math.min(still, gs.length - 1)];
  const A = (attr, fn) => anim ? an(attr, gs.map(fn).map(f1), dur) : '';
  const AD = anim ? an('d', gs.map(x => x.d), dur) : '';
  const rect = fill => `<rect x="${f1(g.palm.x)}" y="${f1(g.palm.y)}" width="${f1(g.palm.w)}" height="${f1(g.palm.h)}" rx="${g.palm.r}" ${fill}>` +
    A('x', x => x.palm.x) + A('y', x => x.palm.y) + A('width', x => x.palm.w) + `</rect>`;
  const nails = g.nails.map((n, i) => `<ellipse cx="${f1(n.cx)}" cy="${f1(n.cy)}" rx="${13 * s}" ry="${17 * s}" fill="${NAIL}" opacity=".85" transform="rotate(${-n.a} ${f1(n.cx)} ${f1(n.cy)})">` +
    (anim ? an('cx', gs.map(x => f1(x.nails[i].cx)), dur) + an('cy', gs.map(x => f1(x.nails[i].cy)), dur) +
      `<animateTransform attributeName="transform" type="rotate" values="${gs.map(x => `${f1(-x.nails[i].a)} ${f1(x.nails[i].cx)} ${f1(x.nails[i].cy)}`).join(';')}" dur="${dur}s" repeatCount="indefinite"/>` : '') +
    `</ellipse>`).join('');
  return `<g opacity="${op}">` +
    `<g stroke-linecap="round" fill="none"><path d="${g.d}" stroke="${EDGE}" stroke-width="${W + 11 * s}">${AD}</path>${rect(`fill="${EDGE}" stroke="${EDGE}" stroke-width="${11 * s}"`)}</g>` +
    `<g stroke-linecap="round" fill="none"><path d="${g.d}" stroke="${SKIN}" stroke-width="${W}">${AD}</path>${rect(`fill="${SKIN}"`)}</g>` +
    nails + `</g>`;
}
export const hand = (tips, o = {}) => handA([tips], o);

/* ------------------------------------------------------------ 제스처 장면 (단계별) */
let _n = 0;
const tab = (inner, over = '') =>
  `<rect x="40" y="30" width="720" height="420" rx="34" fill="#2b2a31"/>` +
  `<rect x="64" y="54" width="672" height="372" rx="12" fill="#fff"/>` +
  `<g clip-path="url(#scr)">${inner}</g>${over}`;
const ART = `<ellipse cx="400" cy="240" rx="175" ry="112" fill="#efedf8" stroke="#d8d4ee" stroke-width="3"/>` +
  `<circle cx="345" cy="212" r="30" fill="#8e7cf0"/><rect x="405" y="225" width="78" height="52" rx="8" fill="#f2a43a"/>` +
  `<path d="M300 292 Q400 332 500 282" fill="none" stroke="#2a2a30" stroke-width="6" stroke-linecap="round"/>`;
const xf = (c, type, vals, st) => {
  const tr = type === 'scale' ? `scale(${st})` : `rotate(${st})`;
  return `<g transform="translate(400 240)"><g transform="${tr}">${anT(type, vals)}<g transform="translate(-400 -240)">${c}</g></g></g>`;
};
const spread = (n, sp, x0 = 400) => Array.from({ length: n }, (_, i) => x0 + (i - (n - 1) / 2) * sp);
const CX = 383, CY = 261, UX = 0.686, UY = -0.728;
function pinch(h, rot = 0) {
  const r = rot * Math.PI / 180;
  const rp = (x, y) => [CX + (x - CX) * Math.cos(r) - (y - CY) * Math.sin(r), CY + (x - CX) * Math.sin(r) + (y - CY) * Math.cos(r)];
  const t = rp(CX - UX * h, CY - UY * h), i = rp(CX + UX * h, CY + UY * h);
  return [{ x: t[0], y: t[1], a: 52 - rot, l: 0.9 }, { x: i[0], y: i[1], a: -10 - rot }];
}
const PH = { thumb: false, pt: 20 };
const pArrows = (h1, h2) => arrow(CX + UX * h1, CY + UY * h1, CX + UX * h2, CY + UY * h2) + arrow(CX - UX * h1, CY - UY * h1, CX - UX * h2, CY - UY * h2);
const P = (t, o) => pill(96, 78, t, o);
const squig = `<path d="M250 200 C300 130 360 300 420 220 S520 170 560 250" fill="none" stroke="#2a2a30" stroke-width="9" stroke-linecap="round"/>`;
const toast = t => pill(400, 368, t, { anchor: 'middle' });

function qsPts(k = 1) {
  const pts = [];
  for (let d = 0; d <= 335; d += 7) {
    const r = 105 + Math.sin(d * 0.09) * 9 * k, a = (d + 25) * Math.PI / 180;
    pts.push([400 + r * Math.cos(a), 240 + r * Math.sin(a)]);
  }
  return pts;
}
const ptsD = pts => 'M' + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');

const GS = {
  tap: (st, o) => {
    const n = o.n || 2, xs = spread(n, 62), rk = n >= 3 ? 0.72 : 1;
    const mk = dy => xs.map((x, i) => ({ x, y: 250 + Math.abs(i - (n - 1) / 2) * 10 + dy, a: (i - (n - 1) / 2) * 7 }));
    const at = mk(0);
    if (st === 0) return tab(ART, handA([mk(0)]) + P(`손가락 ${n}개를 올리기`));
    if (st === 1) return tab(ART, handA([mk(70), mk(0), mk(0), mk(70)], { still: 1, dur: 1.8 }) +
      fade(at.map(t => ripple(t.x, t.y, rk)).join(''), [0, 1, 1, 0], 1, 1.8) + P('탭'));
    if (o.res === 'undo') return tab(fade(squig, [1, 1, 0, 0, 1], 0), toast('되돌리기') + P('직전 동작이 취소됨'));
    if (o.res === 'redo') return tab(fade(squig, [0, 0, 1, 1, 0], 1), toast('다시 실행') + P('취소했던 동작이 돌아옴'));
    const bars = `<rect x="64" y="54" width="672" height="38" fill="#d9d6e6"/><rect x="64" y="92" width="44" height="334" fill="#e6e3ee"/>`;
    return tab(ART + fade(bars, [1, 1, 0, 0, 1], 0), P('메뉴가 사라지고 캔버스만 보임'));
  },
  pinch: st => {
    const A1 = pinch(38), A2 = pinch(120);
    if (st === 0) return tab(xf(ART, 'scale', [1], 1), handA([A1], PH) + P('두 손가락 올리기'));
    if (st === 1) return tab(xf(ART, 'scale', [1, 1.45, 1.45, 1], 1.45), handA([A1, A2, A2, A1], { ...PH, still: 2 }) + pArrows(135, 185) + P('벌리기 → 확대'));
    return tab(xf(ART, 'scale', [1.45, 1, 1, 1.45], 1), handA([A2, A1, A1, A2], { ...PH, still: 2 }) + pArrows(195, 140) + P('모으기 → 축소'));
  },
  twist: st => {
    const A0 = pinch(38), A1 = pinch(38, 40);
    const ring = `<ellipse cx="400" cy="240" rx="205" ry="140" fill="none" stroke="#b9b3e0" stroke-width="4" stroke-dasharray="12 9"/>`;
    if (st === 0) return tab(xf(ART, 'rotate', [0], 0) + ring, handA([A0], PH) + P('두 손가락을 핀치'));
    if (st === 1) return tab(xf(ART, 'rotate', [0, 40, 40, 0], 40) + ring, handA([A0, A1, A1, A0], { ...PH, still: 1 }) +
      curve(470, 120, 590, 130, 610, 250) + curve(300, 390, 190, 380, 175, 270) + P('돌리듯 비틀기'));
    return tab(xf(ART, 'rotate', [40], 40) + ring, handA([A1], { ...PH, op: 0.25 }) + P('캔버스가 손가락을 따라 회전'));
  },
  fit: st => {
    const A1 = pinch(38), A2 = pinch(120);
    const box = `<rect x="120" y="96" width="560" height="288" rx="10" fill="none" stroke="#b9b3e0" stroke-width="4" stroke-dasharray="12 9"/>`;
    if (st === 0) return tab(xf(ART, 'scale', [1.7], 1.7), handA([A2], PH) + P('두 손가락 올리기'));
    if (st === 1) return tab(xf(ART, 'scale', [1.7], 1.7), handA([A2, A1, A1, A2], { ...PH, still: 2, dur: 1.6 }) + pArrows(195, 140) + P('빠르게 모으기'));
    return tab(xf(ART, 'scale', [1.7, 1, 1, 1.7], 1) + box, P('손을 떼면 화면에 딱 맞춰짐'));
  },
  scrub: st => {
    const tips = dx => [330, 400, 470].map((x, i) => ({ x: x + dx, y: 262 - (i === 1 ? 8 : 0), a: (i - 1) * 8 }));
    if (st === 0) {
      const rows = [0, 1, 2].map(i => `<rect x="560" y="${110 + i * 80}" width="150" height="64" rx="10" fill="${i === 1 ? '#2d7cf6' : '#e6e3ee'}"/>`).join('');
      return tab(ART + rows, P('지울 레이어를 먼저 고르기'));
    }
    if (st === 1) return tab(ART, handA([tips(0)]) + tips(0).map(t => rippleA(t.x, t.y, 0.72)).join('') + P('세 손가락 올리기'));
    return tab(fade(ART, [1, 0.6, 0.3, 0, 0], 0, 2.4), handA([tips(-110), tips(110), tips(-110), tips(110), tips(-110)], { dur: 2.4, still: 1 }) +
      arrow(392, 150, 232, 150) + arrow(408, 150, 568, 150) + P('좌우로 문지르기'));
  },
  swipeDown: st => {
    const tips = dy => [200, 262, 324].map((x, i) => ({ x, y: 150 + dy - (i === 1 ? 8 : 0), a: (i - 1) * 7 }));
    const items = ['잘라내기', '복사', '전체 복사', '복제', '잘라내고 붙여넣기', '붙여넣기'];
    const menu = `<rect x="500" y="86" width="232" height="276" rx="16" fill="#fff" stroke="#c9c6d3" stroke-width="3"/>` +
      items.map((t, i) => `<text x="520" y="${126 + i * 42}" font-size="21" fill="#333" dominant-baseline="central">${esc(t)}</text>` +
        (i ? `<line x1="504" y1="${105 + i * 42}" x2="728" y2="${105 + i * 42}" stroke="#e6e3ee" stroke-width="2"/>` : '')).join('');
    if (st === 0) return tab(ART, handA([tips(0)]) + tips(0).map(t => rippleA(t.x, t.y, 0.72)).join('') + P('세 손가락 올리기'));
    if (st === 1) return tab(ART, handA([tips(0), tips(130), tips(130), tips(0)], { still: 1, dur: 2 }) + arrow(120, 100, 120, 330) + P('아래로 쓸기'));
    return tab(ART + fade(menu, [0, 1, 1, 1, 1], 1, 2), P('메뉴가 나타남'));
  },
  qs: st => {
    const w = qsPts(), end = w[w.length - 1], wd = ptsD(w);
    const ell = `<ellipse cx="400" cy="240" rx="132" ry="100" fill="none" stroke="#2a2a30" stroke-width="7"/>`;
    const circ = `<circle cx="400" cy="240" r="108" fill="none" stroke="#2a2a30" stroke-width="7"/>`;
    const wob = op => `<path d="${wd}" fill="none" stroke="#2a2a30" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
    const handEnd = handA([[{ x: end[0], y: end[1], a: -8 }]]);
    if (st === 0) {
      const draw = `<path d="${wd}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${ANIM ? 1 : 0}" fill="none" stroke="#2a2a30" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">` +
        (ANIM ? `<animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.7;1" dur="3.4s" repeatCount="indefinite"/>` : '') + `</path>`;
      const h = ANIM
        ? `<g>${hand([{ x: 0, y: 0, a: -8 }])}<animateMotion path="${wd}" dur="3.4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear"/></g>`
        : handEnd;
      return tab(draw, h + P('원을 그립니다', { fs: 24 }));
    }
    const ring = `<circle cx="${end[0]}" cy="${end[1]}" r="92" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="14 11" opacity=".8"/>`;
    if (st === 1) return tab(fade(wob(1), [1, 1, 0, 0], 0) + fade(ell, [0, 0, 1, 1], 1), handEnd + ring + rippleA(end[0], end[1], 1) + P('손을 떼지 않고 잠시 유지', { fs: 24 }));
    if (st === 2) return tab(fade(ell, [1, 1, 0, 0], 0) + fade(circ, [0, 0, 1, 1], 1), handEnd + fade(rippleA(600, 330, 1) + pill(520, 372, '다른 손가락 탭', { fs: 22 }), [0, 0, 1, 1], 1) + P('누른 채 다른 손가락으로 탭', { fs: 24 }));
    const btn = `<rect x="520" y="70" width="200" height="46" rx="23" fill="#2b6ef5"/><text x="620" y="93" font-size="22" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">Edit Shape</text>`;
    return tab(circ, btn + P('손을 떼면 편집 버튼 표시', { fs: 24, anchor: 'start' }).replace(/x="96"/, 'x="96"'));
  }
};

export function gestureSVG(f, alt = '') {
  const inner = GS[f.g](f.stage || 0, f);
  return `<svg class="gfig" viewBox="0 0 800 500" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="scr"><rect x="64" y="54" width="672" height="372" rx="12"/></clipPath></defs>${inner}</svg>`;
}
