/* 스크린샷이 없는 결과 장면을 위한 직접 그린 설명 그림 */
import { fade, pill, an, ANIM, RED } from './hand.js';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const row = (x, y, w, fill, text, tc = '#17315f') =>
  `<rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="${fill}" stroke="#9db6e8" stroke-width="3"/>` +
  `<text x="${x + 24}" y="${y + 33}" font-size="24" font-weight="700" fill="${tc}" dominant-baseline="central">${esc(text)}</text>`;

const D = {
  merge: () => {
    const before = row(140, 110, 520, '#dbe7ff', '위 레이어') + row(140, 190, 520, '#dbe7ff', '가운데 레이어') + row(140, 270, 520, '#c3d6fb', '아래 레이어');
    const after = row(140, 270, 520, '#c3d6fb', '합쳐진 레이어 (이름은 맨 아래 레이어)');
    return fade(before, [1, 1, 0, 0, 1], 0, 3.6) + fade(after, [0, 0, 1, 1, 0], 1, 3.6) + pill(140, 40, '세 줄이 한 줄로 합쳐짐', { fs: 26 });
  },
  alpha: () => {
    const path = 'M170 190 L630 190 L170 250 L630 250 L170 310 L630 310';
    const clip = `<clipPath id="ac"><circle cx="400" cy="250" r="120"/></clipPath>`;
    const stroke = (c, w) => `<path d="${path}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${ANIM ? 1 : 0}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">` +
      (ANIM ? `<animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.7;1" dur="3.6s" repeatCount="indefinite"/>` : '') + `</path>`;
    return `<defs>${clip}</defs>` +
      `<circle cx="400" cy="250" r="120" fill="#bcd2fb"/>` +
      `<path d="${path}" fill="none" stroke="#c9c6d3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 10"/>` +
      `<g clip-path="url(#ac)">${stroke(RED, 24)}</g>` +
      pill(40, 40, '그려진 부분 안에서만 칠해짐', { fs: 26 }) + pill(540, 420, '바깥은 그대로', { fs: 24 });
  }
};

export function diagramSVG(d, alt = '') {
  return `<svg class="gfig" viewBox="0 0 800 500" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="500" fill="#fff"/>${D[d]()}</svg>`;
}
