/* 항목별 "단계 장면" — 단계(steps)와 1:1로 대응한다. */
import { BY_ID, TB, ROW } from './content.js';

const F = (id, i = 0) => BY_ID[id].figs[i];
const ctr = ([x, y, w, h]) => ({ x: x + w / 2, y: y + h / 2 });
const rp = b => ({ t: 'ripple', ...ctr(b) });
const rpm = (f, i) => rp(f.marks[i].box);
/* 스크린샷 장면: m = 보여 줄 표시 번호들, ex = 덧그림, hands = 손 */
const sc = (f, o = {}) => ({ ...f, marks: (o.m || []).map(i => typeof i === 'number' ? f.marks[i] : i), extras: o.ex || [], hands: o.hands, cap: o.cap, img2: o.img2 });
const G = (g, stage, o = {}) => ({ kind: 'gesture', g, stage, ...o });
const DG = d => ({ kind: 'diagram', d });

const lp = F('l-panel'), ln = F('l-new'), ls = F('l-select'), lo = F('l-options'), lm = F('l-merge');
const al0 = F('a-lock', 0), al1 = F('a-lock', 1), c0 = F('c-clip', 0), c1 = F('c-clip', 1);
const bl = F('b-library'), bs = F('b-sliders'), bt = F('b-tools'), kp = F('k-panel');
const ke0 = F('k-eyedropper', 0), ke1 = F('k-eyedropper', 1), kd = F('k-colordrop'), kf = F('k-fill');

const mergeA = [{ x: 1990, y: 330, a: -6 }, { x: 1850, y: 610, a: 30 }];
const mergeB = [{ x: 1950, y: 440, a: -6 }, { x: 1905, y: 505, a: 30 }];
const swipeA = [{ x: 1720, y: 450, a: -5 }, { x: 1810, y: 450, a: 5 }];
const swipeB = swipeA.map(t => ({ ...t, x: t.x + 420 }));
const eyeA = [{ x: 1210, y: 896, a: -8 }], eyeB = [{ x: 1520, y: 690, a: -8 }], eyeC = [{ x: 1520, y: 880, a: -8 }];

export const SCENES = {
  'g-undo': [G('tap', 0, { n: 2 }), G('tap', 1, { n: 2 }), G('tap', 2, { n: 2, res: 'undo' })],
  'g-redo': [G('tap', 0, { n: 3 }), G('tap', 1, { n: 3 }), G('tap', 2, { n: 3, res: 'redo' })],
  'g-pinch': [G('pinch', 0), G('pinch', 1), G('pinch', 2)],
  'g-rotate': [G('twist', 0), G('twist', 1), G('twist', 2)],
  'g-fit': [G('fit', 0), G('fit', 1), G('fit', 2)],
  'g-clear': [G('scrub', 0), G('scrub', 1), G('scrub', 2)],
  'g-copy': [G('swipeDown', 0), G('swipeDown', 1), G('swipeDown', 2)],
  'g-full': [G('tap', 0, { n: 4 }), G('tap', 1, { n: 4 }), G('tap', 2, { n: 4, res: 'full' })],

  'l-panel': [sc(lp, { m: [0], ex: [rpm(lp, 0)] }), sc(lp, { m: [2, 3, 4] }), sc(lp, { m: [4], ex: [rpm(lp, 4)] })],
  'l-new': [sc(ln, { m: [0], ex: [rpm(ln, 0)] }), sc(ln, { m: [1], ex: [rpm(ln, 1)] }),
    sc(ln, { m: [{ box: ROW.r3, txt: '레이어 한 줄', desc: '새 레이어는 이렇게 한 줄로 목록에 나타납니다.' }] })],
  'l-select': [sc(ls, { m: [0], ex: [{ t: 'ripple', x: 1640, y: 449 }] }),
    sc(ls, { m: [1], ex: [{ t: 'arrow', from: [1650, 590], to: [2090, 590] }] }),
    sc(ls, { ex: [{ t: 'ripple', x: 1640, y: 449 }, { t: 'arrow', from: [1640, 449], to: [1640, 300] }, { t: 'pill', x: 1760, y: 330, text: '길게 눌러 위아래로 끌기' }] })],
  'l-options': [sc(lo, { m: [1], ex: [rpm(lo, 1)] }), sc(lo, { m: [0, 1], ex: [rpm(lo, 1)] }), sc(lo, { m: [0] })],
  'l-merge': [sc(lm, { m: [0, 1], hands: [{ tips: mergeA, s: 1.7 }] }),
    sc(lm, { hands: [{ frames: [mergeA, mergeB, mergeB, mergeA], still: 2, s: 1.7 }], ex: [{ t: 'arrow', from: [1990, 226], to: [1990, 300] }, { t: 'arrow', from: [1735, 735], to: [1790, 660] }] }),
    DG('merge')],

  'a-lock': [sc(al0, { m: [{ box: [1122, 228, 400, 720], txt: '옵션 메뉴', desc: '레이어를 탭해 고른 뒤 한 번 더 탭하면 나타납니다.' }] }),
    sc(al0, { m: [0], ex: [rpm(al0, 0)] }),
    sc(al1, { m: [0], hands: [{ frames: [swipeA, swipeB, swipeB, swipeA], still: 1, s: 1.7 }], ex: [{ t: 'arrow', from: [1880, 450], to: [2200, 450] }] }),
    DG('alpha')],

  'c-clip': [sc(c0, { m: [0, 1] }),
    sc(c0, { ex: [{ t: 'ripple', x: 1879, y: 309 }, { t: 'pill', x: 880, y: 290, text: '다시 탭 → 옵션 메뉴' }] }),
    sc(c1, { m: [0, 1], img2: c1.img }) ].map((s, i) => i === 2 ? { ...s, img: c0.img } : s),

  'b-library': [sc(bl, { m: [0], ex: [rpm(bl, 0)] }), sc(bl, { m: [1], ex: [{ t: 'ripple', x: 1434, y: 400 }] }), sc(bl, { m: [2, 3], ex: [rpm(bl, 3)] })],
  'b-sliders': [sc(bs, { m: [0], ex: [{ t: 'arrow', from: [2339, 600], to: [2339, 340] }] }),
    sc(bs, { m: [1], ex: [{ t: 'arrow', from: [2339, 1090], to: [2339, 830] }] }),
    sc(bs, { m: [0, 1], ex: [{ t: 'arrow', from: [2330, 700], to: [2060, 700] }, { t: 'pill', x: 1840, y: 740, text: '누른 채 옆으로 밀기' }] })],
  'b-tools': [sc(bt, { m: [0, 1, 2] }), sc(bt, { m: [0], ex: [rpm(bt, 0)] }), sc(bl, { m: [2] })],
  'b-quickshape': [G('qs', 0), G('qs', 1), G('qs', 2), G('qs', 3)],

  'k-panel': [sc(kp, { m: [0], ex: [rpm(kp, 0)] }), sc(kp, { m: [1, 2] }), sc(kp, { m: [3, 4] })],
  'k-eyedropper': [sc(ke0, { hands: [{ tips: eyeA, s: 2.0 }], ex: [{ t: 'ripple', x: 1210, y: 896 }, { t: 'pill', x: 1380, y: 640, text: '길게 누르기' }] }),
    sc(ke0, { hands: [{ frames: [eyeA, eyeB, eyeB, eyeA], still: 1, s: 2.0 }], ex: [{ t: 'arrow', from: [1260, 850], to: [1470, 720] }, { t: 'pill', x: 1380, y: 540, text: '끌어서 이동' }] }),
    sc(ke0, { hands: [{ frames: [eyeB, eyeB, eyeC, eyeC], still: 0, s: 2.0 }], ex: [{ t: 'pill', x: 1100, y: 540, text: '손을 떼면 그 색 선택' }] }),
    sc(ke1, { m: [0], ex: [rpm(ke1, 0)] })],
  'k-colordrop': [sc(kd, { m: [0], ex: [rpm(kd, 0)] }),
    sc(kd, { m: [2], ex: [{ t: 'dot', from: [1927, 393], to: [1210, 896] }, { t: 'arrow', from: [1880, 440], to: [1500, 790] }] }),
    sc(kd, { ex: [{ t: 'bar', x: 900, y: 300, w: 700 }, { t: 'pill', x: 900, y: 340, text: '파란 막대를 좌우로 끌기 (그림 예시)' }] })],
  'k-fill': [sc(kf, { m: [{ box: TB.color, txt: '현재 색', desc: '색상 패널에서 채울 색을 먼저 고릅니다.' }] }),
    sc(kf, { m: [{ box: [1122, 228, 400, 720], txt: '옵션 메뉴', desc: '채울 레이어를 탭해 고른 뒤 한 번 더 탭하면 나타납니다.' }] }),
    sc(kf, { m: [0], ex: [rpm(kf, 0)] })]
};
