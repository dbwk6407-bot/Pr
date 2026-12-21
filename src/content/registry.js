/* 카테고리 · 버전 · 공통 상수 */

export const APP_META = {
  name: 'Procreate 5.4.11 기능 안내',
  appVersion: '4.0.0',
  contentVersion: '2026.12.21-1',
  baseVersion: '5.4.11',
  handbook: 'https://help.procreate.com/procreate/handbook/introduction'
};

/* 기능 분류 — 실제 Procreate 메뉴 구조(Actions / Adjustments / Layers / Brushes / Colors / Canvas)와
   기능 종류별 탐색을 함께 지원한다. 요청서 §1 명시적 제외 범위(애니메이션, 파일 관리·내보내기·가져오기,
   이미지 삽입, 텍스트 도구, 도형 도구)는 이 안내서의 목차에 포함하지 않는다. */
export const CATEGORIES = [
  { id: 'basics', ko: '기본 인터페이스와 화면 조작', en: 'Interface', icon: '🧭', color: '#5ad1c8',
    desc: '3분할 화면 구조, 상단·사이드바, 갤러리, Actions 메뉴 구조, 단축키' },
  { id: 'gestures', ko: '제스처와 터치 조작', en: 'Gestures', icon: '🖐️', color: '#7c9cff',
    desc: '두 손가락 Undo, 세 손가락 Redo, 핀치, QuickMenu, Gesture Controls' },
  { id: 'canvas', ko: '캔버스 및 그림 작업 설정', en: 'Canvas', icon: '🖼️', color: '#e3b455',
    desc: '새 캔버스, Crop and Resize, 캔버스 정보, 캔버스 반전' },
  { id: 'guides', ko: '드로잉 가이드와 그리기 보조', en: 'Guides & Assistance', icon: '📐', color: '#f0d264',
    desc: '2D Grid, Isometric, Perspective, Symmetry, Drawing Assist, QuickShape' },
  { id: 'brushes', ko: '브러시와 브러시 라이브러리', en: 'Brushes', icon: '🖌️', color: '#9b8cff',
    desc: '브러시 라이브러리, 검색, 세트 관리, 크기·불투명도, Dual Brush' },
  { id: 'brushstudio', ko: 'Brush Studio', en: 'Brush Studio', icon: '🎛️', color: '#b18cff',
    desc: '브러시 14개 속성 — Stroke Path, Taper, Shape, Grain, Rendering, Wet Mix 등' },
  { id: 'colors', ko: '색상, 색상 패널, 팔레트', en: 'Colors', icon: '🎨', color: '#ff7aa8',
    desc: 'Disc·Classic·Harmony·Value 패널, Palettes, ColorDrop, Eyedropper' },
  { id: 'layers', ko: '레이어와 그룹', en: 'Layers', icon: '🗂️', color: '#45d190',
    desc: '레이어 패널, 만들기, 정리, Layer Options, 그룹, 병합, Solo visibility' },
  { id: 'masks', ko: '알파 잠금·클리핑 마스크·레이어 마스크', en: 'Masks', icon: '🎭', color: '#3fc0a8',
    desc: 'Alpha Lock, Clipping Mask, Layer Mask, Reference 레이어' },
  { id: 'blend', ko: '혼합 모드', en: 'Blend Modes', icon: '🌗', color: '#8fb8d8',
    desc: 'Multiply·Screen·Overlay 등 26개 혼합 모드의 분류와 차이' },
  { id: 'selection', ko: '선택', en: 'Selections', icon: '⬚', color: '#63a8ff',
    desc: 'Automatic·Freehand·Rectangle·Ellipse, Add·Remove·Invert·Feather, Save & Load' },
  { id: 'transform', ko: '변형', en: 'Transform', icon: '🔄', color: '#c78cff',
    desc: 'Freeform·Uniform·Distort·Warp, Snapping, Interpolation, 숫자 입력' },
  { id: 'adjustments', ko: '색상 및 이미지 조정', en: 'Adjustments', icon: '✨', color: '#ff9060',
    desc: 'HSB·Color Balance·Curves·Gradient Map, Blur, Sharpen, Noise, Bloom, Liquify 등' },
  { id: 'erase', ko: '지우개', en: 'Erase', icon: '⌫', color: '#e4708a',
    desc: '지우개 도구와 지우개용 브러시 선택' },
  { id: 'smudge', ko: '스머지', en: 'Smudge', icon: '🧽', color: '#f0a45d',
    desc: '문지르기 도구와 Smudge Pull 설정' },
  { id: 'prefs', ko: 'Actions · Prefs 설정', en: 'Preferences', icon: '⚙️', color: '#8ab4f8',
    desc: '인터페이스, 커서, 압력과 손떨림 보정, 압력 곡선, Gesture Controls' }
];

export const STATUS = {
  verified: { ko: '확인 완료', cls: 'ok', desc: '공식 핸드북 5.4 문서에서 해당 내용을 직접 확인' },
  partial: { ko: '일부 확인', cls: 'partial', desc: '일부 항목만 확인했거나 5.4.11 적용 여부가 불분명' },
  unverified: { ko: '미확인', cls: 'unverified', desc: '존재 여부·작동 방식·설정값을 확인하지 못함' }
};

/* 시각 자료 유형 — 요청서 §2 '이미지 진위 표시' */
export const MEDIA_KIND = {
  shot: { ko: '실제 화면', desc: 'Procreate 실제 앱 화면임을 확인한 자료' },
  repro: { ko: '안내용 재현 화면', desc: '설명 목적으로 새로 그린 재현 화면(실제 앱 화면이 아님)' },
  diagram: { ko: '설명 도해', desc: '메뉴 구조·손가락 움직임·작동 결과를 설명하는 도식' }
};

/* 버전 레지스트리 — 요청서 §9
   5.4.11만 공식 문서로 검증했다. 다른 버전은 검증되지 않은 버전으로 표시하며,
   버전을 바꿔도 즐겨찾기·설정은 그대로 유지된다. */
export const VERSIONS = [
  { id: '5.4.11', label: 'Procreate 5.4.11 (iPad)', verified: true,
    note: '기본 기준 버전. Procreate for iPad 공식 핸드북 5.4 문서로 내용을 대조했다.',
    diff: null },
  { id: '5.4', label: 'Procreate 5.4 (iPad)', verified: false,
    note: '공식 핸드북 5.4 문서와 같은 계열이나 5.4.11 대비 포인트 릴리스 차이는 별도 검증하지 않았다.',
    diff: '5.4.11 기준 설명을 그대로 표시합니다. 포인트 릴리스에서 메뉴 위치가 바뀌었을 수 있습니다.' },
  { id: '5.3', label: 'Procreate 5.3 (iPad)', verified: false,
    note: '5.3 핸드북 링크가 일부 페이지에 남아 있으나, 5.3 전용 내용은 별도로 검증하지 않았다.',
    diff: '5.4에서 추가된 것으로 알려진 항목(예: Shade 혼합 모드, Brush Studio 신규 속성)은 5.3에 없을 수 있습니다. 확인 전에는 5.4.11 기준으로만 사용하세요.' }
];
