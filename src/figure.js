/* 스크린샷 위에 번호 박스·손·화살표를 덧그리는 렌더러 */
import { handA, arrow, rippleA, pill, RED, gestureSVG, an, ANIM } from './hand.js';
import { diagramSVG } from './diagrams.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const IMG_W = 2388, IMG_H = 1668;

function mark(m, i, [cx, cy, cw, ch], fs) {
  const r = fs * 0.72, sw = Math.max(6, fs * 0.2);
  let shape, bx, by;
  if (m.c) {
    const [x, y, rad] = m.c;
    shape = `<circle cx="${x}" cy="${y}" r="${rad}" fill="none" stroke="${RED}" stroke-width="${sw}"/>`;
    bx = x - rad * 0.72; by = y - rad * 0.72;
  } else {
    const [x, y, w, h] = m.box;
    shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${fs * 0.4}" fill="none" stroke="${RED}" stroke-width="${sw}"/>`;
    bx = x; by = y;
  }
  bx = Math.min(Math.max(bx, cx + r + 4), cx + cw - r - 4);
  by = Math.min(Math.max(by, cy + r + 4), cy + ch - r - 4);
  return shape +
    `<circle cx="${bx}" cy="${by}" r="${r}" fill="${RED}" stroke="#fff" stroke-width="${sw * 0.5}"/>` +
    `<text x="${bx}" y="${by}" font-size="${fs * 0.95}" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`;
}

let clipN = 0;
function shotSVG(f) {
  const crop = f.crop || [0, 0, IMG_W, IMG_H], fs = f.fs || 34, k = fs / 26;
  const cid = `clip${++clipN}`;
  let s = `<svg class="shot" viewBox="${crop.join(' ')}" role="img" aria-label="${esc(f.alt || '')}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<defs><clipPath id="${cid}"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}"/></clipPath></defs><g clip-path="url(#${cid})">`;
  s += `<image href="${f.img}" x="0" y="0" width="${IMG_W}" height="${IMG_H}"/>`;
  if (f.img2) s += `<image href="${f.img2}" x="0" y="0" width="${IMG_W}" height="${IMG_H}" opacity="${ANIM ? 0 : 1}">${an('opacity', [0, 0, 1, 1, 0], 4)}</image>`;
  (f.hands || []).forEach(h => { s += handA(h.frames || [h.tips], { s: h.s || 1.8, op: h.op ?? 0.93, thumb: h.thumb ?? false, still: h.still || 0, dur: h.dur || 3 }); });
  (f.extras || []).forEach(e => {
    if (e.t === 'arrow') s += arrow(...e.from, ...e.to, { k });
    else if (e.t === 'ripple') s += rippleA(e.x, e.y, k * 1.4);
    else if (e.t === 'dot') s += `<circle r="${e.r || 62}" fill="${RED}" fill-opacity=".35" stroke="${RED}" stroke-width="${k * 7}" cx="${ANIM ? e.from[0] : e.to[0]}" cy="${ANIM ? e.from[1] : e.to[1]}">` +
      an('cx', [e.from[0], e.to[0], e.to[0], e.from[0]], 3) + an('cy', [e.from[1], e.to[1], e.to[1], e.from[1]], 3) + `</circle>`;
    else if (e.t === 'bar') s += `<rect x="${e.x}" y="${e.y}" width="${ANIM ? 60 : e.w * 0.6}" height="${k * 16}" rx="${k * 8}" fill="#2d7cf6">${an('width', [60, e.w, e.w * 0.3, 60], 3.2)}</rect>`;
    else if (e.t === 'pill') s += pill(e.x, e.y, e.text, { fs, anchor: e.anchor || 'start' });
  });
  (f.marks || []).forEach((m, i) => { s += mark(m, i, crop, fs); });
  return s + '</g></svg>';
}

function legend(f) {
  const items = (f.marks || []).filter(m => m.txt);
  if (!items.length) return '';
  return `<ol class="legend">` + (f.marks || []).map((m, i) => m.txt
    ? `<li><b class="badge">${i + 1}</b><span><strong>${esc(m.txt)}</strong>${m.desc ? ` — ${esc(m.desc)}` : ''}</span></li>` : '').join('') + `</ol>`;
}

export { legend };
export function figureHTML(f) {
  let svg, ar = 1.6;
  if (f.kind === 'gesture') svg = gestureSVG(f, f.alt || '');
  else if (f.kind === 'diagram') svg = diagramSVG(f.d, f.alt || '');
  else { svg = shotSVG(f); const c = f.crop || [0, 0, IMG_W, IMG_H]; ar = c[2] / c[3]; }
  svg = svg.replace('<svg ', `<svg style="--ar:${ar.toFixed(3)}" `);
  return `<figure class="fig">${svg}${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
}
