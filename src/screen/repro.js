/* 안내용 재현 화면 · 설명 도해 렌더러
   - 실제 Procreate 화면 캡처가 아니다. 설명을 위해 새로 그린 재현 화면(repro)과
     손가락 움직임을 설명하는 도해(diagram)만 사용한다.
   - 각 요소에는 data-hl="..." 키가 붙고, 기능 데이터의 screen.hl 목록과 매칭해
     강조 상자·번호를 겹쳐 표시한다. */
import { GESTURE_BY_ID as GESTURES_BY_ID } from '../content/gestures.js';

const mi = (label, hl = '', on = false) =>
  `<div class="menu-item${on ? ' sel' : ''}"${hl ? ` data-hl="${hl}"` : ''}>${label}</div>`;
const rw = (label, { hl = '', meta = '', sel = false, thumb = '' } = {}) =>
  `<div class="row${sel ? ' sel' : ''}"${hl ? ` data-hl="${hl}"` : ''}>` +
  `<span class="thumb"${thumb ? ` style="background:${thumb}"` : ''}></span>` +
  `<span class="nm">${label}</span>${meta ? `<span class="meta">${meta}</span>` : ''}</div>`;
const sl = (label, val, hl = '') =>
  `<div class="slider"${hl ? ` data-hl="${hl}"` : ''}><span>${label}</span>` +
  `<span class="track"><i style="width:${val}%"></i></span></div>`;
const pnl = (title, pos, body) =>
  `<div class="panel" style="${pos}">${title ? `<div class="p-title">${title}</div>` : ''}${body}</div>`;

/* --------------------------------------------------------------- 패널들 */
const PANELS = {
  actions: () => pnl('Actions', 'left:12%;top:12%;width:27%', [
    mi('Add', '', false),
    mi('Canvas', 'actions-canvas'),
    mi('Share'),
    mi('Video'),
    mi('Preferences', 'actions-prefs'),
    mi('Help')
  ].join('')),

  adjust: () => pnl('Adjustments', 'left:11%;top:6%;width:62%', `
    <div class="ph"><span>Color adjustments</span><span>4</span></div>
    <div class="grid2">
      <div>
        ${mi('Hue, Saturation, Bright.', 'adj-color adj-hsb', true)}
        ${mi('Color Balance', 'adj-color adj-balance')}
        ${mi('Curves', 'adj-color adj-curves')}
        ${mi('Gradient Map', 'adj-color adj-grad')}
      </div>
      <div data-hl="adj-filter">
        ${mi('Blur', 'adj-blur')}
        ${mi('Noise', 'adj-noise')}
        ${mi('Sharpen', 'adj-sharpen')}
        ${mi('Bloom', 'adj-bloom')}
        ${mi('Glitch', 'adj-glitch')}
        ${mi('Halftone', 'adj-halftone')}
        ${mi('Chromatic Aberration', 'adj-chroma')}
        ${mi('Liquify', 'adj-liquify')}
        ${mi('Clone', 'adj-clone')}
      </div>
    </div>`),

  blend: () => pnl('Layers', 'right:6%;top:8%;width:30%', `
    ${rw('Multiply', { hl: 'blend-name', meta: 'N → M', sel: true, thumb: '#8a6cff' })}
    ${rw('Layer 2', { thumb: '#5ad1c8' })}
    ${sl('Opacity', 82, 'blend-opacity')}
    <div class="grid2" data-hl="blend-list">
      ${mi('Normal', '', true)}${mi('Multiply')}${mi('Screen')}${mi('Overlay')}
      ${mi('Soft Light')}${mi('Hard Light')}${mi('Color Dodge')}${mi('Difference')}
    </div>`),

  brushes: () => pnl('Brush Library', 'left:5%;top:6%;width:54%', `
    ${rw('Search brushes', { hl: 'brush-search', meta: '이름 검색' })}
    <div class="tabs">
      <span class="on" data-hl="brush-set">Default</span>
      <span data-hl="brush-set">Sketching</span>
      <span data-hl="brush-set">Inking</span>
      <span data-hl="brush-plus" style="flex:0 0 24px">+</span>
    </div>
    <div class="grid2">
      ${rw('6B Pencil', { hl: 'brush-item brush-swipe', sel: true, thumb: '#c9b28a', meta: '왼쪽 쓸기=삭제' })}
      ${rw('Narinder Pencil', { hl: 'brush-item', thumb: '#d8c79f' })}
      ${rw('Technical Pen', { hl: 'brush-item', thumb: '#8ea2c9' })}
      ${rw('Syrup', { hl: 'brush-item', thumb: '#e3a0b8' })}
      ${rw('Soft Brush', { hl: 'brush-item', thumb: '#9fd3c7' })}
      ${rw('Airbrush', { hl: 'brush-item', thumb: '#b7b0e8' })}
    </div>
    ${sl('Size', 46, 'size')}
    ${sl('Opacity', 74, 'opacity')}
    <div class="row" data-hl="brush-recent"><span class="thumb">↺</span><span class="nm">최근 사용한 브러시</span></div>`),

  brushstudio: () => pnl('Brush Studio', 'left:5%;top:6%;width:46%', `
    <div data-hl="bs-list">
      ${rw('Stroke Path', { hl: 'bs-stroke' })}
      ${rw('Stabilization', { hl: 'bs-stab' })}
      ${rw('Taper', { hl: 'bs-taper' })}
      ${rw('Shape', { hl: 'bs-shape' })}
      ${rw('Grain', { hl: 'bs-grain' })}
      ${rw('Rendering', { hl: 'bs-render' })}
      ${rw('Wet Mix', { hl: 'bs-wet' })}
      ${rw('Color Dynamics', { hl: 'bs-color' })}
      ${rw('Dynamics', { hl: 'bs-dyn' })}
      ${rw('Apple Pencil', { hl: 'bs-pencil' })}
      ${rw('Properties', { hl: 'bs-props' })}
      ${rw('Materials', { hl: 'bs-materials' })}
      ${rw('About this brush', { hl: 'bs-about' })}
    </div>
    ${rw('Dual Brush', { hl: 'bs-dual', meta: 'Properties 안' })}`),

  color: () => {
    const tabs = '<div class="tabs" data-hl="color-tabs">' +
      '<span class="on">Disc</span><span>Classic</span><span>Harmony</span><span>Value</span><span>Palettes</span></div>';
    return pnl('Colors', 'right:5%;top:8%;width:34%', `${tabs}
      <div class="row sel" data-hl="color-active"><span class="thumb" style="background:#e86a8a"></span><span class="nm">Active color</span><span class="meta">#E86A8A</span></div>
      <div data-hl="color-ring" style="padding:4px 2px"><div style="height:56px;border-radius:8px;background:conic-gradient(#ff5d5d,#ffd35d,#7dff8a,#5dd8ff,#8a6cff,#ff5dd0,#ff5d5d);opacity:.85"></div></div>
      <div data-hl="color-sliders" style="padding:2px 4px">
        ${sl('H', 62)}${sl('S', 55)}${sl('B', 91)}
      </div>
      <div data-hl="color-harmony" class="grid2" style="padding:2px 2px">
        <div class="row"><span class="thumb" style="background:#e86a8a"></span><span class="nm">Complementary</span></div>
        <div class="row"><span class="thumb" style="background:#6ad8e8"></span><span class="nm">Analogous</span></div>
      </div>
      <div data-hl="color-value" style="padding:4px 2px"><div style="height:52px;border-radius:8px;background:linear-gradient(90deg,#000,#fff)"></div></div>
      <div class="swatches" data-hl="color-swatches" style="padding:4px 2px">
        ${['#e86a8a', '#f0a45d', '#f0d264', '#7ad890', '#5ad1c8', '#6c8cff', '#b18cff', '#e0e4f0', '#8a8fa3', '#3b3f52', '#1d1f2b', '#0d0d12']
          .map(c => `<i style="background:${c}"></i>`).join('')}
      </div>`);
  },

  gallery: () => pnl('Gallery', 'left:6%;top:8%;right:6%;bottom:8%;', `
    <div class="grid2">
      ${['Canvas 01', 'Canvas 02', 'Canvas 03', 'Canvas 04'].map(t =>
        `<div class="row"><span class="thumb" style="background:linear-gradient(135deg,#8fb0ff,#e8b0c9)"></span><span class="nm">${t}</span></div>`).join('')}
      <div class="row sel" data-hl="gallery-plus"><span class="thumb" style="background:#6c8cff"></span><span class="nm">+ New Canvas</span></div>
    </div>`),

  guides: () => pnl('Drawing Guide', 'right:5%;top:8%;width:33%', `
    <div data-hl="guide-types">
      ${rw('2D Grid', { hl: 'guide-type-2d', sel: true })}
      ${rw('Isometric', { hl: 'guide-type-iso' })}
      ${rw('Perspective', { hl: 'guide-type-persp' })}
      ${rw('Symmetry', { hl: 'guide-type-sym' })}
    </div>
    ${sl('Opacity', 38, 'guide-opacity')}
    ${sl('Size', 22, 'guide-size')}
    ${rw('Drawing Assist', { hl: 'guide-assist', meta: 'ON' })}`),

  layeropt: () => pnl('Layer Options', 'right:5%;top:6%;width:36%', `
    <div data-hl="opt-list">
      ${mi('Rename')}${mi('Select')}${mi('Fill')}${mi('Clear')}
      ${mi('Alpha Lock', 'opt-alpha')}
      ${mi('Clipping Mask', 'opt-clip')}
      ${mi('Mask', 'opt-mask')}
      ${mi('Reference', 'opt-ref')}
      ${mi('Merge Down', 'opt-merge')}
      ${mi('Combine Down', 'opt-combine')}
      ${mi('Delete')}
    </div>`),

  layers: () => pnl('Layers', 'right:5%;top:6%;width:38%', `
    ${rw('Multiply', { hl: 'row row-2 blend-letter', sel: true, thumb: '#8a6cff', meta: 'N' })}
    ${rw('Layer 2', { hl: 'row row-vis', thumb: '#5ad1c8', meta: '👁' })}
    ${rw('Background', { hl: 'row', thumb: '#e8dfcc', meta: '🔒' })}
    <div class="row" data-hl="row-swipe"><span class="thumb">↔</span><span class="nm">쓸기: 삭제 / 잠금</span></div>
    <div class="row" data-hl="plus"><span class="thumb" style="background:#6c8cff">+</span><span class="nm">New Layer</span></div>`),

  prefs: () => pnl('Preferences', 'left:9%;top:8%;width:50%', `
    ${rw('Interface', { hl: 'prefs-interface', meta: 'Dark ▸' })}
    ${rw('Brush Cursor', { hl: 'prefs-cursor', meta: 'ON ▸' })}
    ${rw('Pressure & Smoothing', { hl: 'prefs-pressure', meta: '›' })}
    ${rw('Gesture Controls', { hl: 'prefs-gesture', meta: '›' })}
    ${rw('Project Canvas', { hl: 'prefs-project', meta: 'OFF' })}
    ${rw('Snapping', { meta: '›' })}
    ${sl('Rapid Undo Delay', 30)}`),

  quickmenu: () => pnl('QuickMenu', 'left:26%;top:14%;width:48%', `
    <div class="grid2">
      ${['New Layer', 'Flip Horizontally', 'Copy', 'Merge Down', 'Clear Layer', 'Flip Vertically']
        .map((t, i) => `<div class="menu-item${i === 0 ? ' sel' : ''}" data-hl="qm-${i + 1}">${t}</div>`).join('')}
    </div>`),

  select: () => pnl('Selections', 'left:8%;top:6%;width:52%', `
    <div class="tabs" data-hl="sel-modes">
      <span data-hl="sel-auto">Automatic</span>
      <span data-hl="sel-free">Freehand</span>
      <span class="on" data-hl="sel-shape">Rectangle</span>
      <span>Ellipse</span>
    </div>
    <div class="grid2">
      ${mi('Add', 'sel-add')}${mi('Remove', 'sel-remove')}
      ${mi('Invert', 'sel-invert')}${mi('Clear', 'sel-clear')}
    </div>
    ${sl('Feather', 18, 'sel-feather')}
    ${rw('Save & Load', { hl: 'sel-save', meta: '›' })}
    ${rw('Color Fill', { hl: 'sel-colorfill' })}
    ${rw('Copy & Paste', { hl: 'sel-copypaste' })}`),

  transform: () => pnl('Transform', 'left:7%;top:6%;width:48%', `
    <div class="tabs" data-hl="tr-modes">
      <span class="on" data-hl="tr-freeform">Freeform</span>
      <span data-hl="tr-uniform">Uniform</span>
      <span data-hl="tr-distort">Distort</span>
      <span data-hl="tr-warp">Warp</span>
    </div>
    ${rw('Bounding box · 노랑 손잡이', { hl: 'tr-bbox', meta: '↔' })}
    ${rw('Snapping', { hl: 'tr-snap', meta: 'ON' })}
    ${rw('Interpolation', { hl: 'tr-interp', meta: 'Bilinear' })}
    <div class="grid2">${mi('Flip Horizontal')}${mi('Flip Vertical')}</div>`)
};

/* ------------------------------------------------------------ 설명 도해 */
export function gestureSVG(g) {
  const fingers = Math.max(1, Math.min(3, g.fingers || 1));
  const dot = (x, y, r = 13, op = 1) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd67a" fill-opacity="${op * .9}" stroke="#7a5a10" stroke-width="2"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * .45}" fill="#fff8e2" opacity=".65"/>`;
  const arrow = (d, both = false) =>
    `<path d="${d}" fill="none" stroke="#7aa7ff" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)"${both ? ' marker-start="url(#ah2)"' : ''}/>`;
  let marks = '';

  switch (g.kind) {
    case 'pinch':
    case 'pinch-fast':
      marks = dot(140, 150) + dot(262, 150) + arrow('M158 150 L124 150') + arrow('M244 150 L278 150');
      break;
    case 'twist':
      marks = dot(140, 150) + dot(262, 150) +
        `<path d="M200 88 A62 62 0 0 1 244 104" fill="none" stroke="#7aa7ff" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)"/>`;
      break;
    case 'scrub':
    case 'drag':
      marks = dot(150, 150) + dot(200, 150) + dot(250, 150) + arrow('M120 150 L96 150', true);
      break;
    case 'swipe-right':
      marks = dot(150, 150) + (fingers > 1 ? dot(150, 192) : '') + arrow('M110 150 L330 150');
      break;
    case 'swipe-down':
      marks = dot(170, 96) + dot(200, 96) + dot(230, 96) + arrow('M200 132 L200 250');
      break;
    case 'hold':
      marks = dot(200, 150, 16) +
        `<circle cx="200" cy="150" r="40" fill="none" stroke="#7aa7ff" stroke-width="3" stroke-dasharray="6 7"/>` +
        `<text x="250" y="150" fill="#9fb4e8" font-size="15">잠시 유지</text>`;
      break;
    default:
      marks = Array.from({ length: fingers }, (_, i) => dot(160 + i * 42, 150)) +
        `<circle cx="${160 + (fingers - 1) * 21}" cy="150" r="34" fill="none" stroke="#7aa7ff" stroke-width="2.5"/>`;
  }

  return `<svg viewBox="0 0 400 300" role="img" aria-label="${g.ko} 도해">
    <defs>
      <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#7aa7ff"/></marker>
      <marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#7aa7ff"/></marker>
    </defs>
    <rect x="16" y="16" width="368" height="268" rx="14" fill="#f3efe6" stroke="#c9c0ad" stroke-width="2"/>
    <text x="32" y="46" font-size="14" fill="#7d7565">캔버스</text>
    ${marks}
  </svg>`;
}

/* ------------------------------------------------------- 기본 화면 골격 */
function baseScreen() {
  return `
  <div class="canvas" data-hl="canvas">
    <div class="art">
      <i class="stroke" style="left:12%;top:34%;width:58%"></i>
      <i class="stroke" style="left:24%;top:58%;width:42%;opacity:.55"></i>
    </div>
  </div>
  <div class="topleft">
    <span class="tbtn" data-hl="topleft gallery-plus">🖼</span>
    <span class="tbtn" data-hl="actions">🔧</span>
    <span class="tbtn" data-hl="adjust">✨</span>
    <span class="tbtn" data-hl="select">⬚</span>
    <span class="tbtn" data-hl="transform">⤢</span>
  </div>
  <div class="topright">
    <span class="tbtn" data-hl="topright paint">🖌</span>
    <span class="tbtn" data-hl="smudge">👆</span>
    <span class="tbtn" data-hl="erase">⌫</span>
    <span class="tbtn" data-hl="layers layer-icon">🗂</span>
    <span class="tbtn" data-hl="color">🎨</span>
  </div>
  <div class="sidebar" data-hl="sidebar">
    <span class="sq" data-hl="brush-icon modify" style="background:#6c8cff;border-color:#8ea6ff"></span>
    <span class="railbar" data-hl="size" style="height:34px;top:34%"></span>
    <span class="railbar" data-hl="opacity" style="height:34px;top:52%"></span>
    <span class="sq" data-hl="eyedropper" style="font-size:8px;display:grid;place-items:center">✎</span>
    <span class="sq" data-hl="undo" style="font-size:8px;display:grid;place-items:center">↶</span>
    <span class="sq" data-hl="redo" style="font-size:8px;display:grid;place-items:center">↷</span>
  </div>`;
}

/** 기능 1건의 화면(재현 화면 또는 도해) HTML */
export function screenHTML(feature) {
  const s = feature.screen || {};
  if (s.gesture) {
    const g = GESTURES_BY_ID[s.gesture] || { ko: feature.ko, en: feature.en, fingers: 2, kind: 'tap' };
    return `<div class="screen" data-kind="diagram">
      <span class="screen-kind">설명 도해</span>
      <div class="diagram">${gestureSVG(g)}</div>
      <span class="gesture-caption">${feature.ko}</span>
      <span class="watermark">설명 도해 · 실제 화면 아님</span>
    </div>`;
  }
  const panelFn = s.panel && PANELS[s.panel];
  return `<div class="screen" data-kind="repro">
    <span class="screen-kind">안내용 재현 화면</span>
    ${baseScreen()}
    ${panelFn ? panelFn() : ''}
    <span class="watermark">안내용 재현 화면 · 실제 Procreate 화면 아님</span>
  </div>`;
}

/** gesture 전용 기능(제스처 카드)용 도해 */
export function gestureScreenHTML(g) {
  return `<div class="screen" data-kind="diagram">
    <span class="screen-kind">설명 도해</span>
    <div class="diagram">${gestureSVG(g)}</div>
    <span class="gesture-caption">${g.ko} · ${g.en}</span>
    <span class="watermark">설명 도해 · 실제 화면 아님</span>
  </div>`;
}

export const MEDIA_OF = { repro: 'repro', diagram: 'diagram', shot: 'shot' };
export const MEDIA_LABEL = { repro: '안내용 재현 화면', diagram: '설명 도해', shot: '실제 화면' };

/** 기능의 시각 자료 유형 판정 */
export function mediaKind(feature) {
  const s = feature.screen || {};
  if (s.gesture) return 'diagram';
  if (s.panel) return 'repro';
  return 'repro';
}

/* ------------------------------------------------------- 강조 표시 부착 */
export function applyHighlights(screenEl, hl = [], notes = {}) {
  if (!screenEl) return;
  const box = screenEl.getBoundingClientRect();
  if (!box.width) return;

  const tip = document.createElement('div');
  tip.className = 'hl-tip';
  tip.hidden = true;
  screenEl.appendChild(tip);

  const showTip = (t, note) => {
    tip.textContent = t;
    tip.hidden = false;
  };

  hl.forEach((id, i) => {
    const target = screenEl.querySelector(`[data-hl~="${id}"]`);
    if (!target) return;                       // 데이터에만 있고 재현 화면에 없는 키는 조용히 건너뜀
    target.classList.add('hi');
    const r = target.getBoundingClientRect();
    // 비율(%) 좌표로 계산해 창 크기가 바뀌어도 강조 위치가 유지된다
    const l = ((r.left - box.left) / box.width) * 100;
    const t = ((r.top - box.top) / box.height) * 100;
    const w = (r.width / box.width) * 100;
    const h = (r.height / box.height) * 100;
    const b = document.createElement('div');
    b.className = 'hl-box';
    b.style.cssText = `left:${l - 0.6}%;top:${t - 0.6}%;width:${w + 1.2}%;height:${h + 1.2}%`;
    screenEl.appendChild(b);

    const note = notes ? notes[id] : '';
    if (!note) return;
    const pin = document.createElement('button');
    pin.className = 'pin';
    pin.type = 'button';
    pin.textContent = String(i + 1);
    pin.title = note;
    pin.setAttribute('aria-label', `${i + 1}. ${note}`);
    pin.style.cssText = `left:${Math.min(97, l + w)}%;top:${Math.max(3, t)}%`;
    pin.addEventListener('click', ev => {
      ev.stopPropagation();
      const same = !tip.hidden && tip.dataset.id === id;
      tip.hidden = same;
      if (!same) {
        tip.dataset.id = id;
        showTip(`${i + 1}. ${note}`, note);
        tip.style.left = `${Math.min(72, Math.max(22, l + w / 2))}%`;
        tip.style.top = `${Math.max(4, t)}%`;
      }
    });
    screenEl.appendChild(pin);
  });

  screenEl.addEventListener('click', () => { tip.hidden = true; });
}
