/* 콘텐츠 — 핵심 23개. 모든 항목에 공식 핸드북 출처(source)를 단다.
   근거가 없는 문장은 넣지 않는다. 화면 문구는 사용자가 촬영한 한국어 UI 기준. */
const HB = 'https://help.procreate.com/procreate/handbook';
const SRC = {
  gestures: { label: '핸드북 — Gestures', url: `${HB}/interface-gestures/gestures` },
  prefs: { label: '핸드북 — Preferences', url: `${HB}/actions/actions-preferences` },
  layersUI: { label: '핸드북 — Layers Interface', url: `${HB}/layers/layers-interface` },
  organize: { label: '핸드북 — Layers Organize', url: `${HB}/layers/layers-organize` },
  options: { label: '핸드북 — Layer Options', url: `${HB}/layers/layers-options` },
  mask: { label: '핸드북 — Layer Mask / Alpha Lock / Clipping Mask', url: `${HB}/layers/layers-mask` },
  lib: { label: '핸드북 — Brush Library', url: `${HB}/brushes/brush-library` },
  ui: { label: '핸드북 — Interface', url: `${HB}/interface-gestures/interface` },
  tools: { label: '핸드북 — Paint, Smudge, and Erase', url: `${HB}/brushes/paint-smudge-erase` },
  qs: { label: '핸드북 — QuickShape', url: `${HB}/guides/quickshape` },
  colors: { label: '핸드북 — Colors Interface', url: `${HB}/colors/colors-interface` },
  drop: { label: '도움말 — ColorDrop으로 영역 채우기', url: 'https://help.procreate.com/articles/zmlayd-fill-an-area-using-colordrop' }
};

const IMG = d => `./assets/shots/${d}.webp`;
export const TB = { brush: [1672, 10, 64, 68], smudge: [1812, 10, 64, 68], erase: [1950, 10, 64, 68], layers: [2088, 8, 68, 72], color: [2228, 10, 70, 70] };
export const ROW = { r3: [1514, 236, 730, 146], r2: [1514, 376, 730, 146], r1: [1514, 516, 730, 146] };
const CROP_PANEL = [740, 0, 1648, 830];
const CROP_SIDE = [1800, 250, 588, 1150];
const CROP_TOOLS = [1560, 0, 828, 150];

export const GROUPS = [
  { id: 'gesture', name: '제스처', desc: '손가락으로 하는 기본 동작' },
  { id: 'layer', name: '레이어', desc: '그림을 여러 겹으로 나눠 다루기' },
  { id: 'alpha', name: '알파 채널 잠금', desc: '그려진 부분 안에서만 칠하기' },
  { id: 'clip', name: '클리핑 마스크', desc: '아래 레이어 모양 안에서만 보이게 하기' },
  { id: 'brush', name: '기본 브러시', desc: '브러시 고르기와 크기·불투명도' },
  { id: 'color', name: '색과 채우기', desc: '색 고르기, 스포이드, 채우기' }
];

export const ITEMS = [
  /* ============================================================ 제스처 8 */
  {
    id: 'g-undo', group: 'gesture', title: '두 손가락 탭 — 되돌리기',
    summary: '방금 한 동작을 한 단계 취소합니다.',
    figs: [{ kind: 'gesture', g: 'tap', n: 2, alt: '두 손가락으로 캔버스를 탭하는 손 그림' }],
    steps: ['캔버스 위에 손가락 두 개를 올립니다.', '화면을 한 번 가볍게 탭합니다.', '직전 동작이 취소되고, 화면 위쪽 알림에 무엇이 취소됐는지 나옵니다.'],
    tips: ['두 손가락을 누르고 있으면 계속 되돌려지고, 손을 떼면 멈춥니다.', '최대 250개 동작까지 되돌릴 수 있습니다. 갤러리로 나가면 되돌리기 기록이 사라집니다.'],
    sources: [SRC.gestures]
  },
  {
    id: 'g-redo', group: 'gesture', title: '세 손가락 탭 — 다시 실행',
    summary: '취소했던 동작을 다시 실행합니다.',
    figs: [{ kind: 'gesture', g: 'tap', n: 3, alt: '세 손가락으로 캔버스를 탭하는 손 그림' }],
    steps: ['캔버스 위에 손가락 세 개를 올립니다.', '화면을 한 번 가볍게 탭합니다.', '방금 취소한 동작이 다시 나타납니다.'],
    tips: ['세 손가락을 누르고 있으면 계속 다시 실행되고, 손을 떼면 멈춥니다.'],
    sources: [SRC.gestures]
  },
  {
    id: 'g-pinch', group: 'gesture', title: '핀치 — 확대·축소',
    summary: '두 손가락을 벌리면 확대, 모으면 축소됩니다.',
    figs: [
      { kind: 'gesture', g: 'pinchOut', alt: '엄지와 검지를 벌리는 손 그림', cap: '벌리면 확대' },
      { kind: 'gesture', g: 'pinchIn', alt: '엄지와 검지를 모으는 손 그림', cap: '모으면 축소' }
    ],
    steps: ['캔버스 위에 두 손가락을 올립니다.', '손가락을 벌리면 그림이 커집니다.', '손가락을 모으면 그림이 작아집니다.'],
    tips: ['핀치한 채 손가락을 돌리면 캔버스가 회전합니다. 다음 항목을 확인하세요.'],
    sources: [SRC.gestures]
  },
  {
    id: 'g-rotate', group: 'gesture', title: '핀치 후 비틀기 — 캔버스 회전',
    summary: '캔버스를 원하는 각도로 돌립니다.',
    figs: [{ kind: 'gesture', g: 'twist', alt: '두 손가락을 핀치한 채 돌리는 손 그림' }],
    steps: ['캔버스 위에 두 손가락을 올리고 핀치합니다.', '손가락으로 원을 그리듯 비틉니다.', '캔버스가 손가락을 따라 회전합니다.'],
    tips: ['제스처가 불편하면 Actions → Prefs → Gesture Controls에서 끄거나 바꿀 수 있습니다.'],
    sources: [SRC.gestures, SRC.prefs]
  },
  {
    id: 'g-fit', group: 'gesture', title: '빠른 핀치 — 화면에 맞추기',
    summary: '캔버스 전체가 화면에 딱 맞게 보입니다.',
    figs: [{ kind: 'gesture', g: 'fit', alt: '두 손가락을 빠르게 모으는 손 그림' }],
    steps: ['캔버스 위에 두 손가락을 올립니다.', '두 손가락을 빠르게 모읍니다.', '그대로 손가락을 화면에서 뗍니다. 캔버스가 화면 크기에 맞춰집니다.'],
    tips: ['빠르게 모은 뒤 손가락을 떼면 결과가 가장 좋습니다.', '같은 동작을 반대로 하면 이전 보기 상태로 돌아갑니다.'],
    sources: [SRC.gestures]
  },
  {
    id: 'g-clear', group: 'gesture', title: '세 손가락 문지르기 — 레이어 지우기',
    summary: '지금 선택한 레이어의 내용을 한 번에 지웁니다.',
    figs: [{ kind: 'gesture', g: 'scrub', alt: '세 손가락으로 화면을 좌우로 문지르는 손 그림' }],
    steps: ['지울 레이어를 선택합니다.', '캔버스 위에 세 손가락을 올립니다.', '손가락을 좌우로 문지릅니다. 현재 레이어의 내용이 지워집니다.'],
    tips: ['실수로 지웠다면 바로 두 손가락 탭으로 되돌립니다.'],
    sources: [SRC.gestures]
  },
  {
    id: 'g-copy', group: 'gesture', title: '세 손가락 아래로 쓸기 — 복사·붙여넣기',
    summary: '잘라내기·복사·붙여넣기 메뉴를 불러옵니다.',
    figs: [{ kind: 'gesture', g: 'swipeDown', alt: '세 손가락으로 아래로 쓸고 메뉴가 나타나는 그림', cap: '메뉴 문구는 앱 표시와 조금 다를 수 있습니다.' }],
    steps: ['캔버스 위에 세 손가락을 올립니다.', '손가락을 아래로 쓸어내립니다.', '잘라내기, 복사, 전체 복사, 복제, 잘라내고 붙여넣기, 붙여넣기 버튼이 있는 메뉴가 나타납니다.'],
    tips: [],
    sources: [SRC.gestures]
  },
  {
    id: 'g-full', group: 'gesture', title: '네 손가락 탭 — 전체 화면',
    summary: '메뉴를 숨기고 캔버스만 크게 봅니다.',
    figs: [{ kind: 'gesture', g: 'tap', n: 4, alt: '네 손가락으로 캔버스를 탭하는 손 그림' }],
    steps: ['캔버스 위에 손가락 네 개를 올립니다.', '화면을 한 번 탭합니다.', '메뉴가 사라지고 캔버스만 보입니다. 다시 네 손가락으로 탭하면 돌아옵니다.'],
    tips: ['왼쪽 위의 전체 화면 표시를 탭해도 메뉴가 돌아옵니다.'],
    sources: [SRC.gestures]
  },

  /* ============================================================ 레이어 5 */
  {
    id: 'l-panel', group: 'layer', title: '레이어 패널 열기',
    summary: '레이어 목록을 열고 각 부분의 이름을 알아봅니다.',
    figs: [{
      kind: 'shot', img: IMG('layers'), crop: CROP_PANEL, fs: 34, alt: '레이어 패널이 열린 화면',
      marks: [
        { box: TB.layers, txt: '레이어 버튼', desc: '겹친 사각형 모양. 탭하면 패널이 열립니다.' },
        { box: [2140, 132, 90, 90], txt: '+ 버튼', desc: '새 레이어를 만듭니다.' },
        { box: [1524, 244, 178, 132], txt: '썸네일', desc: '레이어 내용의 작은 미리보기입니다.' },
        { box: [2078, 280, 62, 58], txt: '블렌드 모드 글자', desc: '탭하면 블렌드 모드 옵션이 열립니다. 기본은 N입니다.' },
        { box: [2148, 280, 60, 58], txt: '체크박스', desc: '레이어를 숨기거나 다시 보이게 합니다.' },
        { box: [1518, 682, 722, 98], txt: '배경 색상', desc: '모든 작품에 기본으로 있는 레이어입니다.' }
      ]
    }],
    steps: ['오른쪽 위의 레이어 버튼(겹친 사각형)을 탭합니다.', '목록에서 한 줄이 레이어 하나입니다. 썸네일, 이름, 블렌드 모드 글자, 체크박스가 있습니다.', '체크박스를 탭하면 그 레이어가 숨겨지거나 다시 보입니다.'],
    tips: ['체크박스를 길게 누르면 그 레이어만 보입니다(Solo visibility). 다시 길게 누르면 모든 레이어가 보입니다.', '배경 색상의 체크를 끄면 투명 배경이 됩니다.'],
    sources: [SRC.layersUI]
  },
  {
    id: 'l-new', group: 'layer', title: '새 레이어 만들기',
    summary: '+ 버튼으로 빈 레이어를 추가합니다.',
    figs: [{
      kind: 'shot', img: IMG('layers'), crop: CROP_PANEL, fs: 34, alt: '레이어 패널의 + 버튼',
      marks: [
        { box: TB.layers, txt: '레이어 버튼', desc: '먼저 패널을 엽니다.' },
        { box: [2140, 132, 90, 90], txt: '+ 버튼', desc: '탭하면 새 레이어가 생깁니다.' }
      ]
    }],
    steps: ['레이어 버튼을 탭해 패널을 엽니다.', '패널 오른쪽 위의 + 버튼을 탭합니다.', '목록에 새 레이어가 한 줄 늘어납니다.'],
    tips: ['배경 색상은 새로 만드는 레이어가 아니라 작품에 기본으로 들어 있는 레이어입니다.'],
    sources: [SRC.layersUI]
  },
  {
    id: 'l-select', group: 'layer', title: '레이어 고르기와 순서 바꾸기',
    summary: '주 레이어와 보조 레이어의 차이를 알아봅니다.',
    figs: [{
      kind: 'shot', img: IMG('layers'), crop: [1440, 0, 948, 830], fs: 30, alt: '주 레이어와 보조 레이어가 선택된 레이어 패널',
      extras: [{ t: 'ripple', x: 1640, y: 449 }, { t: 'arrow', from: [1650, 590], to: [2090, 590] }],
      marks: [
        { box: ROW.r2, txt: '주 레이어', desc: '탭해서 고른 레이어입니다. 밝은 파랑으로 표시되고, 그리기는 이 레이어에 적용됩니다.' },
        { box: ROW.r1, txt: '보조 레이어', desc: '오른쪽으로 밀어서 추가한 레이어입니다. 진한 파랑으로 표시됩니다.' }
      ]
    }],
    steps: ['레이어를 탭하면 주 레이어가 됩니다. 한 번에 하나만 가질 수 있습니다.', '다른 레이어를 오른쪽으로 밀면 보조 레이어로 추가됩니다. 여러 개를 고를 수 있습니다.', '순서를 바꾸려면 레이어를 길게 눌러 집은 뒤 위아래로 끌고, 원하는 위치에서 손을 뗍니다.'],
    tips: ['그리기는 주 레이어에만 적용됩니다.', '주 레이어를 옮기면 선택해 둔 보조 레이어도 함께 움직입니다.'],
    sources: [SRC.organize]
  },
  {
    id: 'l-options', group: 'layer', title: '레이어 옵션 메뉴',
    summary: '레이어를 한 번 더 탭하면 나오는 메뉴입니다.',
    figs: [{
      kind: 'shot', img: IMG('menu'), crop: [700, 0, 1688, 1000], fs: 34, alt: '레이어 옵션 메뉴가 열린 화면',
      marks: [
        { box: [1122, 228, 400, 720], txt: '레이어 옵션 메뉴', desc: '레이어를 탭해 고른 뒤 한 번 더 탭하면 나타납니다.' },
        { box: ROW.r1, txt: '선택한 레이어', desc: '이 화면은 맨 아래 레이어에서 연 메뉴입니다.' }
      ]
    }],
    terms: [
      ['이름변경', '레이어에 이름을 붙입니다. 입력 후 Return을 누릅니다.'],
      ['선택', '레이어에 그려진 내용을 선택 영역으로 만듭니다.'],
      ['복사하기', '레이어를 복사합니다. 다른 레이어나 다른 앱에 붙여넣을 수 있습니다.'],
      ['레이어 채우기', '레이어 전체를 현재 선택한 색으로 채웁니다.'],
      ['지우기', '레이어의 내용을 모두 지웁니다. 이름과 설정은 그대로입니다.'],
      ['알파 채널 잠금', '이미 그려진 부분 안에서만 그려지게 합니다.'],
      ['마스크', '아래 레이어의 보이는 범위를 흑백 값으로 조절하는 마스크를 만듭니다.'],
      ['반전', '색을 보색으로 바꿉니다. 다시 실행하면 원래 색으로 돌아옵니다.'],
      ['레퍼런스', '선화 레이어를 기준으로 다른 레이어에 색을 채우게 합니다.']
    ],
    steps: ['레이어를 한 번 탭해 고릅니다.', '같은 레이어를 한 번 더 탭하면 옵션 메뉴가 열립니다.', '원하는 항목을 탭합니다.'],
    tips: ['맨 아래 레이어에서는 클리핑 마스크 항목이 나타나지 않습니다.'],
    sources: [SRC.options]
  },
  {
    id: 'l-merge', group: 'layer', title: '레이어 합치기 — 핀치',
    summary: '두 레이어를 모으듯 핀치하면 하나로 합쳐집니다.',
    figs: [{
      kind: 'shot', img: IMG('layers'), crop: CROP_PANEL, fs: 34, alt: '레이어 패널에서 두 손가락을 모으는 손 그림',
      hands: [{ tips: [{ x: 1990, y: 330, a: -6 }, { x: 1850, y: 610, a: 30 }], s: 1.7 }],
      extras: [{ t: 'arrow', from: [1990, 226], to: [1990, 300] }, { t: 'arrow', from: [1735, 735], to: [1790, 660] }],
      marks: [
        { box: ROW.r3, txt: '위 레이어', desc: '손가락 하나를 올립니다.' },
        { box: ROW.r1, txt: '아래 레이어', desc: '손가락 하나를 올리고 두 손가락을 모읍니다.' }
      ]
    }],
    steps: ['합치려는 위쪽 레이어와 아래쪽 레이어에 손가락을 하나씩 올립니다.', '두 손가락을 서로 모읍니다.', '두 레이어와 그 사이에 있는 레이어가 하나로 합쳐집니다.'],
    tips: ['합친 레이어는 따로 편집할 수 없습니다. 바로 두 손가락 탭으로 되돌릴 수 있습니다.', '합친 레이어의 이름은 맨 아래 레이어의 이름을 따릅니다.', '옵션 메뉴의 Merge Down(아래와 병합)으로도 합칠 수 있습니다.'],
    sources: [SRC.gestures, SRC.options]
  },

  /* ============================================================ 알파 잠금 1 */
  {
    id: 'a-lock', group: 'alpha', title: '알파 채널 잠금',
    summary: '이미 그려진 부분 안에서만 칠해지고, 바깥으로는 번지지 않게 합니다.',
    figs: [
      {
        kind: 'shot', img: IMG('menu'), crop: [700, 0, 1688, 1000], fs: 34, alt: '옵션 메뉴의 알파 채널 잠금 항목', cap: '방법 1. 옵션 메뉴에서 켜기',
        marks: [{ box: [1128, 630, 392, 66], txt: '알파 채널 잠금', desc: '탭하면 켜지고, 다시 탭하면 꺼집니다.' }]
      },
      {
        kind: 'shot', img: IMG('layers'), crop: CROP_PANEL, fs: 34, alt: '레이어를 두 손가락으로 오른쪽으로 쓰는 손 그림', cap: '방법 2. 두 손가락으로 쓸기',
        hands: [{ tips: [{ x: 1720, y: 450, a: -5 }, { x: 1810, y: 450, a: 5 }], s: 1.7 }],
        extras: [{ t: 'arrow', from: [1880, 450], to: [2200, 450] }],
        marks: [{ box: ROW.r2, txt: '레이어 줄', desc: '레이어를 두 손가락으로 왼쪽에서 오른쪽으로 씁니다.' }]
      }
    ],
    steps: ['잠글 레이어를 탭해 고른 뒤, 한 번 더 탭해 옵션 메뉴를 엽니다.', '메뉴에서 알파 채널 잠금을 탭합니다.', '더 빠른 방법: 레이어를 두 손가락으로 왼쪽에서 오른쪽으로 쓸어도 켜집니다.', '이제 이미 그려진 부분만 수정되고, 새로운 부분은 만들어지지 않습니다.'],
    tips: ['켜져 있으면 레이어 썸네일에 체크무늬가 보입니다.', '가장자리를 고치려면 알파 채널 잠금을 끄고 수정한 뒤 다시 켭니다.'],
    sources: [SRC.mask, SRC.options]
  },

  /* ============================================================ 클리핑 마스크 1 */
  {
    id: 'c-clip', group: 'clip', title: '클리핑 마스크',
    summary: '위 레이어의 그림이 바로 아래 레이어의 모양 안에서만 보이게 합니다.',
    figs: [
      {
        kind: 'shot', img: IMG('clipA'), crop: [800, 0, 1588, 1300], fs: 36, alt: '클리핑 마스크를 켜기 전 화면', cap: '클리핑 마스크를 켜기 전',
        marks: [
          { box: ROW.r3, txt: '위 레이어', desc: '이 레이어에 칠한 그림이 거친 모양 그대로 보입니다.' },
          { box: [1526, 386, 174, 128], txt: '아래 레이어', desc: '둥근 원 모양이 들어 있습니다.' }
        ]
      },
      {
        kind: 'shot', img: IMG('clipB'), crop: [800, 0, 1588, 1300], fs: 36, alt: '클리핑 마스크를 켠 뒤 화면', cap: '클리핑 마스크를 켠 뒤',
        marks: [
          { box: [1514, 280, 40, 56], txt: '클리핑 표시', desc: '이 화면에서는 레이어 앞에 작은 화살표가 붙습니다.' },
          { c: [1210, 896, 340], txt: '캔버스', desc: '그림이 아래 레이어의 원 모양에 맞춰 보입니다.' }
        ]
      }
    ],
    steps: ['아래 레이어에 모양을 그리고, 그 위 레이어에 칠합니다.', '위 레이어를 탭해 고른 뒤 한 번 더 탭하고, 옵션 메뉴에서 클리핑 마스크를 탭합니다.', '위 레이어의 그림이 아래 레이어의 모양 안에서만 보입니다.'],
    tips: ['맨 아래 레이어에서는 쓸 수 없습니다.', '같은 메뉴에서 클리핑 마스크를 다시 탭하면 꺼집니다.', '알파 채널 잠금과 비슷하지만 레이어가 나뉘어 있어 옮기거나 여러 개를 쌓을 수 있습니다.'],
    sources: [SRC.mask, SRC.options]
  },

  /* ============================================================ 기본 브러시 4 */
  {
    id: 'b-library', group: 'brush', title: '브러시 고르기',
    summary: '브러시 라이브러리에서 쓸 브러시를 고릅니다.',
    figs: [{
      kind: 'shot', img: IMG('brushlib'), crop: [1200, 0, 1188, 1668], fs: 34, alt: '브러시 라이브러리가 열린 화면',
      marks: [
        { box: TB.brush, txt: '브러시 아이콘', desc: '선택된 상태에서 한 번 더 탭하면 라이브러리가 열립니다.' },
        { box: [1286, 250, 296, 1345], txt: '브러시 세트 목록', desc: '세트를 탭하면 오른쪽에 그 세트의 브러시가 나옵니다.' },
        { box: [1612, 226, 520, 1390], txt: '브러시 목록', desc: '이름과 획 미리보기가 함께 나옵니다.' },
        { box: [1624, 1082, 500, 160], txt: '선택한 브러시', desc: '탭하면 이 브러시로 바뀝니다.' }
      ]
    }],
    steps: ['오른쪽 위의 브러시 아이콘을 탭합니다. 이미 선택돼 있으면 한 번 더 탭합니다.', '왼쪽에서 브러시 세트를 탭하면 오른쪽에 그 세트의 브러시가 나옵니다.', '브러시를 탭해 고른 뒤 캔버스를 탭하면 그릴 수 있습니다.'],
    tips: ['스머지와 지우개도 같은 브러시 라이브러리에서 브러시를 고릅니다.'],
    sources: [SRC.lib, SRC.tools]
  },
  {
    id: 'b-sliders', group: 'brush', title: '브러시 크기·불투명도',
    summary: '사이드바의 슬라이더 두 개로 굵기와 진하기를 조절합니다.',
    figs: [{
      kind: 'shot', img: IMG('side'), crop: CROP_SIDE, fs: 30, alt: '크기와 불투명도 슬라이더가 있는 사이드바',
      marks: [
        { box: [2290, 296, 98, 350], txt: '위 슬라이더 — 크기', desc: '올리면 굵어지고, 내리면 가늘어집니다.' },
        { box: [2290, 782, 98, 348], txt: '아래 슬라이더 — 불투명도', desc: '투명에서 불투명까지 조절합니다.' },
        { box: [2300, 676, 72, 72], txt: '수정 버튼', desc: '탭하면 스포이드가 열립니다.' },
        { box: [2300, 1150, 72, 160], txt: '되돌리기 · 다시 실행', desc: '위 화살표는 되돌리기, 아래 화살표는 다시 실행입니다.' }
      ]
    }],
    steps: ['위쪽 슬라이더를 위아래로 끌어 브러시 크기를 정합니다.', '아래쪽 슬라이더를 위아래로 끌어 불투명도를 정합니다.', '더 섬세하게 조절하려면 슬라이더를 누른 채 손가락을 옆으로 밀고, 그 상태에서 위아래로 움직입니다.'],
    tips: ['사이드바는 기본적으로 왼쪽에 있습니다. Actions → Prefs → Right-hand interface를 켜면 반대쪽으로 옮겨집니다. 이 화면은 오른쪽에 놓은 모습입니다.'],
    sources: [SRC.ui, SRC.prefs]
  },
  {
    id: 'b-tools', group: 'brush', title: '그리기·문지르기·지우기 전환',
    summary: '오른쪽 위 아이콘으로 쓰는 도구를 바꿉니다.',
    figs: [{
      kind: 'shot', img: IMG('side'), crop: CROP_TOOLS, fs: 28, alt: '오른쪽 위의 브러시, 스머지, 지우개 아이콘',
      marks: [
        { box: TB.brush, txt: '그리기(브러시)', desc: '그림을 그립니다.' },
        { box: TB.smudge, txt: '문지르기(스머지)', desc: '그려진 색을 문질러 번지게 합니다.' },
        { box: TB.erase, txt: '지우기(지우개)', desc: '그려진 부분을 지웁니다.' }
      ]
    }],
    steps: ['오른쪽 위에서 쓰려는 도구의 아이콘을 탭합니다.', '선택된 도구를 한 번 더 탭하면 브러시 라이브러리가 열립니다.', '라이브러리에서 그 도구에 쓸 브러시를 고릅니다.'],
    tips: ['선택되지 않은 도구 아이콘을 길게 누르면, 지금 쓰던 브러시 설정이 그 도구로 옮겨집니다.'],
    sources: [SRC.tools]
  },
  {
    id: 'b-quickshape', group: 'brush', title: '그린 뒤 유지 — 도형 바로잡기',
    summary: '삐뚤게 그린 선이나 원을 반듯하게 바꿉니다. (QuickShape)',
    figs: [
      { kind: 'gesture', g: 'qs1', alt: '원을 그린 뒤 손가락을 떼지 않고 누르고 있는 손 그림', cap: '1. 그린 뒤 손을 떼지 않고 유지' },
      { kind: 'gesture', g: 'qs2', alt: '삐뚤던 원이 반듯한 원으로 바뀐 모습', cap: '2. 반듯한 도형으로 바뀜' }
    ],
    steps: ['선이나 도형을 그립니다.', '손가락을 캔버스에서 떼지 않고 잠시 누르고 있으면 직선, 호, 다각선, 타원, 삼각형, 사각형 중 하나로 바뀝니다.', '누른 채 다른 손가락으로 캔버스를 탭하면 원, 정사각형, 정삼각형처럼 더 반듯하게 보정됩니다.', '손을 떼면 위쪽에 Edit Shape 버튼이 나타납니다. 탭하면 모양을 더 고칠 수 있습니다.'],
    tips: ['도형이 바뀐 뒤 손을 떼지 않고 끌면 크기와 회전을 조절할 수 있습니다.'],
    sources: [SRC.qs]
  },

  /* ============================================================ 색 4 */
  {
    id: 'k-panel', group: 'color', title: '색상 패널',
    summary: '색을 고르는 패널과 각 부분의 역할입니다.',
    figs: [{
      kind: 'shot', img: IMG('color'), crop: [1440, 0, 948, 1668], fs: 32, alt: '색상 패널이 열린 화면',
      marks: [
        { box: TB.color, txt: '현재 색 버튼', desc: '오른쪽 위 원입니다. 탭하면 색상 패널이 열립니다.' },
        { c: [1885, 606, 374], txt: '색조 고리', desc: '바깥 고리에서 색조를 고릅니다.' },
        { c: [1885, 606, 250], txt: '안쪽 원', desc: '채도를 고릅니다.' },
        { box: [1470, 1018, 780, 140], txt: '사용기록', desc: '최근 쓴 색 10개가 나옵니다. 지우기 버튼으로 비울 수 있습니다.' },
        { box: [1470, 1225, 780, 240], txt: '팔레트', desc: '저장해 둔 색 견본입니다.' },
        { box: [1470, 1485, 780, 100], txt: '하단 탭', desc: '디스크, 클래식, 하모니, 값, 팔레트 방식으로 바꿉니다.' }
      ]
    }],
    steps: ['오른쪽 위의 현재 색 버튼을 탭해 색상 패널을 엽니다.', '디스크 탭에서 바깥 고리로 색조를, 안쪽 원으로 채도를 고릅니다.', '아래 사용기록이나 팔레트에서 색을 탭해도 바로 고를 수 있습니다.'],
    tips: ['클래식은 슬라이더, 하모니는 어울리는 색 추천, 값은 정확한 숫자(HEX) 입력에 쓰입니다.'],
    sources: [SRC.colors]
  },
  {
    id: 'k-eyedropper', group: 'color', title: '스포이드 — 색 따오기',
    summary: '캔버스에 이미 있는 색을 그대로 가져옵니다.',
    figs: [
      {
        kind: 'shot', img: IMG('side'), crop: [700, 300, 1688, 1100], fs: 34, alt: '캔버스를 길게 누르는 손 그림', cap: '방법 1. 캔버스를 길게 누르기',
        hands: [{ tips: [{ x: 1210, y: 896, a: -8 }], s: 2.0 }],
        extras: [{ t: 'ripple', x: 1210, y: 896 }, { t: 'pill', x: 1380, y: 640, text: '길게 누르기' }]
      },
      {
        kind: 'shot', img: IMG('side'), crop: CROP_SIDE, fs: 30, alt: '사이드바의 수정 버튼', cap: '방법 2. 수정 버튼 탭하기',
        marks: [{ box: [2300, 676, 72, 72], txt: '수정 버튼', desc: '탭하면 스포이드가 나타납니다.' }]
      }
    ],
    steps: ['색을 따오고 싶은 곳을 길게 누릅니다.', '스포이드가 나타나면 원하는 색 위로 끌고 갑니다. 확대창의 위쪽은 새 색, 아래쪽은 현재 색입니다.', '원하는 색 위에서 손을 떼면 그 색이 선택됩니다.', '길게 누르는 대신, 사이드바의 수정 버튼(사각형)을 탭해도 스포이드를 쓸 수 있습니다.'],
    tips: [],
    sources: [SRC.colors, SRC.ui]
  },
  {
    id: 'k-colordrop', group: 'color', title: '끌어서 채우기 (ColorDrop)',
    summary: '현재 색을 끌어다 놓아 닫힌 영역을 한 번에 채웁니다.',
    figs: [{
      kind: 'shot', img: IMG('drop'), crop: [700, 0, 1688, 1300], fs: 36, alt: '현재 색 원을 캔버스로 끌어오는 화면',
      extras: [{ t: 'arrow', from: [1880, 440], to: [1500, 790] }],
      marks: [
        { box: TB.color, txt: '현재 색 버튼', desc: '여기에서 색 원을 끌어냅니다.' },
        { c: [1927, 393, 66], txt: '끌고 있는 색 원', desc: '손가락을 따라 움직입니다.' },
        { c: [1210, 896, 340], txt: '채울 영역', desc: '이 위에 놓으면 윤곽선까지 채워집니다.' }
      ]
    }],
    steps: ['오른쪽 위의 현재 색 원을 손가락으로 끌어냅니다.', '채우려는 영역 위에 놓습니다. 윤곽선이 감지될 때까지 영역이 채워집니다.', '놓기 전에 손가락을 멈추고 기다리면 얇은 파란 막대가 나타납니다. 좌우로 끌어 번지는 정도(한계값)를 조절하고 손을 뗍니다.'],
    tips: ['영역이 닫혀 있지 않으면 의도보다 넓게 채워질 수 있습니다.', '마지막으로 쓴 한계값을 기억하므로, 새로 채울 때 다시 확인하세요.'],
    sources: [SRC.drop, SRC.colors]
  },
  {
    id: 'k-fill', group: 'color', title: '레이어 전체 채우기',
    summary: '옵션 메뉴의 레이어 채우기로 레이어 전체를 한 색으로 채웁니다.',
    figs: [{
      kind: 'shot', img: IMG('menu'), crop: [700, 0, 1688, 1000], fs: 34, alt: '옵션 메뉴의 레이어 채우기 항목',
      marks: [{ box: [1128, 478, 392, 66], txt: '레이어 채우기', desc: '탭하면 레이어 전체가 현재 색으로 채워집니다.' }]
    }],
    steps: ['색상 패널에서 채울 색을 고릅니다.', '채울 레이어를 탭해 고른 뒤 한 번 더 탭해 옵션 메뉴를 엽니다.', '레이어 채우기를 탭합니다. 레이어 전체가 현재 색으로 채워집니다.'],
    tips: ['알파 채널 잠금이 켜져 있으면 이미 그려진 부분만 채우고, 투명한 부분은 그대로 둡니다.'],
    sources: [SRC.options]
  }
];

export const BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));
