/* 기능 데이터 — 브러시 · Brush Studio · 지우개 · 스머지
   출처: Procreate for iPad 공식 핸드북 5.4 */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  /* ---------------- 브러시 라이브러리 ---------------- */
  {
    id: 'br-library', cat: 'brushes', ko: '브러시 라이브러리 열기', en: 'Brush Library',
    path: ['오른쪽 위', 'Paint 아이콘'], status: 'verified',
    verifyNote: '5.4 Brushes 문서와 Brush Library 페이지의 진입 방식·툴바 구성을 확인했다.',
    purpose: '브러시 세트를 펼쳐 보고 원하는 브러시를 고른다.',
    easy: '오른쪽 위 브러시 아이콘을 탭하면 브러시 세트가 가로 목록으로 펼쳐지고, 세트를 탭하면 그 안의 브러시 목록이 나온다.',
    entry: ['오른쪽 위 Paint 아이콘을 탭한다.', '원하는 세트를 탭한다.'],
    steps: ['Paint 아이콘을 탭한다.', '세트를 골라 브러시 목록을 연다.', '브러시를 탭해 선택한다.', '다른 도구(스머지·지우개)가 선택된 상태에서 같은 아이콘을 탭하면 그 도구용 브러시 목록이 열린다.'],
    settings: [{ n: 'Recent', d: '최근에 사용한 브러시가 모인 세트. 여기서 핀·찾기·비우기를 할 수 있다.' }, { n: '검색', d: '목록 맨 위에서 아래로 쓸어 내리면 검색 필드가 열린다.' }],
    cautions: ['Paint가 이미 선택된 상태에서 아이콘을 탭하면 브러시 목록이 열린다. 도구 전환과 목록 열기가 같은 아이콘에 겹쳐 있다.'],
    related: ['br-select', 'br-search', 'br-sets'],
    sources: [{ label: 'Handbook — Brush Library', url: `${HB}/brushes/brush-library` }],
    screen: { panel: 'brushes', hl: ['brush-icon', 'brush-set', 'brush-item'], notes: { 'brush-icon': 'Paint 아이콘', 'brush-set': '브러시 세트 목록', 'brush-item': '브러시' } }
  },
  {
    id: 'br-select', cat: 'brushes', ko: '브러시 선택과 크기·불투명도', en: 'Select Brush, Size & Opacity',
    path: ['브러시 라이브러리', '브러시'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Sidebar 절과 Brush Library 문서를 확인했다.',
    purpose: '브러시를 고른 뒤 크기와 불투명도를 조절해 획을 만든다.',
    easy: '브러시를 탭해 고르고, 왼쪽 세로 막대의 위 슬라이더로 굵기, 아래 슬라이더로 진하기를 조절한다.',
    entry: ['브러시 라이브러리에서 브러시를 탭한다.'],
    steps: ['브러시를 탭한다.', '사이드바 위 슬라이더로 크기를 바꾼다.', '아래 슬라이더로 불투명도를 바꾼다.', '캔버스에 그려 확인한다.'],
    settings: [{ n: 'Size', d: '브러시 지름. 슬라이더를 탭하면 그 위치로 바로 이동.' }, { n: 'Opacity', d: '브러시 불투명도. 브러시 속성의 최대·최소값이 함께 적용된다.' }],
    cautions: ['브러시 불투명도는 레이어 불투명도와 별개다.'],
    related: ['ui-sidebar', 'bs-properties'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: 'brushes', hl: ['brush-item', 'size', 'opacity'], notes: { 'brush-item': '브러시 선택', size: 'Size', opacity: 'Opacity' } }
  },
  {
    id: 'br-pse', cat: 'brushes', ko: 'Paint · Smudge · Erase 전환', en: 'Paint, Smudge, and Erase',
    path: ['오른쪽 위', 'Paint / Smudge / Erase'], status: 'verified',
    verifyNote: '5.4 Brushes 문서의 Paint, Smudge, and Erase 페이지 제목과 Interface 페이지의 세 도구 아이콘을 확인했다.',
    purpose: '그리기·문지르기·지우개 사이를 오가며 각 도구에 맞는 브러시를 쓴다.',
    easy: '오른쪽 위 세 아이콘 중 하나를 탭하면 그 도구로 바뀐다. 도구마다 따로 브러시를 기억한다.',
    entry: ['오른쪽 위의 브러시·스머지·지우개 아이콘을 탭한다.'],
    steps: ['Paint 아이콘을 탭해 그리기 도구로 전환한다.', 'Smudge 아이콘을 탭해 스머지 도구로 전환한다.', 'Erase 아이콘을 탭해 지우개로 전환한다.', '각 아이콘을 다시 탭하면 그 도구의 브러시 목록이 열린다.'],
    settings: [{ n: '도구별 브러시', d: '세 도구가 각각 다른 브러시를 기억한다.' }],
    cautions: ['스머지·지우개도 브러시 라이브러리에서 고른다.'],
    related: ['br-smudge', 'br-erase', 'br-library'],
    sources: [{ label: 'Handbook — Brushes', url: `${HB}/brushes` }],
    screen: { panel: null, hl: ['topright', 'paint', 'smudge', 'erase'], notes: { topright: '오른쪽 위 도구', paint: 'Paint', smudge: 'Smudge', erase: 'Erase' } }
  },
  {
    id: 'br-search', cat: 'brushes', ko: '브러시 검색', en: 'Brush Search',
    path: ['브러시 라이브러리', '아래로 쓸기'], status: 'verified',
    verifyNote: '5.4 Brush Library 페이지에서 이름 기반 검색만 확인했다. 유형·작가별 필터는 문서에 없다.',
    purpose: '브러시 이름으로 빠르게 찾는다.',
    easy: '브러시 목록 어디에서든 위에서 아래로 쓸어 내리면 검색 칸이 나온다. 이름을 입력하면 일치하는 브러시만 보인다.',
    entry: ['브러시 라이브러리를 연다.', '목록 맨 위에서 아래로 쓸어 내린다.'],
    steps: ['목록 위에서 아래로 스와이프한다.', '브러시 이름 일부를 입력한다.', '결과를 탭해 선택한다.'],
    settings: [{ n: '검색 기준', d: '브러시 이름.' }],
    cautions: ['공식 문서에는 유형·작가별 필터가 안내되어 있지 않다. 이름 검색만 사용한다.'],
    related: ['br-library', 'br-recent'],
    sources: [{ label: 'Handbook — Brush Library', url: `${HB}/brushes/brush-library` }],
    screen: { panel: 'brushes', hl: ['brush-search'], notes: { 'brush-search': '검색 필드(아래로 쓸기)' } }
  },
  {
    id: 'br-sets', cat: 'brushes', ko: '브러시 세트 만들기·복제·이름 변경·삭제', en: 'Brush Set Management',
    path: ['브러시 라이브러리', '+ 버튼'], status: 'verified',
    verifyNote: '5.4 Brush Library 페이지에서 + 메뉴(Create new set, Create new brush, Import from Files)와 세트 두 번 탭 메뉴(Rename, Duplicate, Share, Delete, Customize icon)를 확인했다.',
    purpose: '브러시 세트를 만들고 정리한다.',
    easy: '오른쪽 위 <b>+</b>를 탭하면 새 세트 만들기·새 브러시 만들기·파일에서 가져오기가 나온다. 세트를 두 번 탭하면 이름 변경·복제·삭제 메뉴가 열린다.',
    entry: ['브러시 라이브러리 오른쪽 위 + 버튼을 탭한다.', '또는 세트를 두 번 탭한다.'],
    steps: ['+ 버튼을 탭한다.', 'Create new set으로 새 세트를 만든다.', '세트를 두 번 탭해 Rename·Duplicate·Delete를 실행한다.', '세트를 길게 눌러 Customize icon으로 아이콘을 바꾼다.'],
    settings: [
      { n: 'Create new set', d: '현재 라이브러리 맨 위에 새 세트를 만든다.' },
      { n: 'Create new brush', d: '새 브러시를 만들고 Brush Studio를 연다.' },
      { n: 'Customize icon', d: '세트 아이콘을 내장 아이콘 중에서 고른다.' },
      { n: 'Duplicate / Rename / Delete', d: '세트를 복제·이름 변경·삭제. 삭제는 되돌리기 어렵다.' }
    ],
    cautions: ['세트를 삭제하면 Procreate와 파일 앱 양쪽에서 지워진다. 필요한 세트는 먼저 복제한다.', '브러시 파일을 직접 가져오기·내보내기하는 방법은 이 안내서의 필수 범위에서 제외해 자세히 다루지 않는다.'],
    related: ['br-library', 'br-recent'],
    sources: [{ label: 'Handbook — Brush Library', url: `${HB}/brushes/brush-library` }],
    screen: { panel: 'brushes', hl: ['brush-plus', 'brush-set'], notes: { 'brush-plus': '+ 메뉴', 'brush-set': '세트 두 번 탭 → 세트 메뉴' } }
  },
  {
    id: 'br-recent', cat: 'brushes', ko: 'Recent · 핀 · 찾기 · 비우기', en: 'Recent, Pin, Find, Clear',
    path: ['브러시 라이브러리', 'Recent 세트'], status: 'verified',
    verifyNote: '5.4 Brush Library 페이지에서 Recent 세트의 Pin/Unpin/Find/Clear 동작을 확인했다.',
    purpose: '최근에 쓴 브러시를 빠르게 다시 찾는다.',
    easy: '브러시 왼쪽으로 스와이프하면 Duplicate·Pin·Share·Delete 버튼이 나온다. Recent의 브러시는 Find로 원래 세트를 찾을 수 있다.',
    entry: ['브러시 라이브러리에서 브러시를 왼쪽으로 스와이프한다.'],
    steps: ['브러시를 왼쪽으로 스와이프한다.', 'Duplicate·Share·Delete 중 하나를 탭한다.', 'Recent 세트에서는 Pin·Find·Clear를 쓴다.'],
    settings: [
      { n: 'Pin', d: 'Recent 세트 맨 위에 고정.' },
      { n: 'Find', d: '브러시가 원래 속한 세트로 이동해 강조 표시.' },
      { n: 'Clear', d: 'Recent에서 지운다(원래 세트에는 남는다).' }
    ],
    cautions: ['Pin·Find·Clear는 Recent 세트에서만 보인다.'],
    related: ['br-sets', 'br-search'],
    sources: [{ label: 'Handbook — Brush Library', url: `${HB}/brushes/brush-library` }],
    screen: { panel: 'brushes', hl: ['brush-recent', 'brush-swipe'], notes: { 'brush-recent': 'Recent 세트', 'brush-swipe': '왼쪽 스와이프 → Duplicate/Share/Delete' } }
  },
  {
    id: 'br-dual', cat: 'brushes', ko: 'Dual Brush — 두 브러시 겹치기', en: 'Dual Brush',
    path: ['Brush Studio', 'Dual Brush'], status: 'partial',
    verifyNote: '5.4 Brushes 문서의 Dual Brush 페이지 제목과 Brush Studio 내 위치를 확인했다. 세부 슬라이더 목록은 별도로 대조하지 않았다.',
    purpose: '주 브러시와 보조 브러시를 겹쳐 새로운 질감을 만든다.',
    easy: 'Brush Studio의 Dual Brush에서 두 번째 브러시를 골라 모양을 더한다.',
    entry: ['Brush Studio를 연다.', 'Dual Brush 항목을 탭한다.'],
    steps: ['Brush Studio에서 Dual Brush를 연다.', '보조 브러시를 선택한다.', '겹침 방식을 바꾸며 결과를 확인한다.'],
    settings: [{ n: 'Dual Brush', d: '보조 브러시의 모양과 질감을 겹쳐 결과를 만든다.' }],
    cautions: ['세부 슬라이더 이름은 공식 문서에서 별도로 대조하지 않았으므로 일부 확인 상태로 다룬다.'],
    related: ['bs-shape', 'bs-grain'],
    sources: [{ label: 'Handbook — Dual Brush', url: `${HB}/brushes/dual-brush` }],
    screen: { panel: 'brushstudio', hl: ['bs-dual'], notes: { 'bs-dual': 'Dual Brush' } }
  },
  {
    id: 'br-smudge', cat: 'smudge', ko: '스머지 도구', en: 'Smudge',
    path: ['오른쪽 위', 'Smudge 아이콘'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Painting Tools 절과 Brushes 문서에서 스머지 아이콘·브러시 선택을 확인했다.',
    purpose: '그린 색을 문질러 섞거나 번지게 한다.',
    easy: '오른쪽 위 손가락 모양 아이콘을 탭한 뒤 캔버스를 문지르면 색이 번진다. 스머지 전용 브러시를 따로 고를 수 있다.',
    entry: ['오른쪽 위 Smudge 아이콘을 탭한다.'],
    steps: ['Smudge 아이콘을 탭한다.', '아이콘을 다시 탭해 스머지 브러시를 고른다.', '캔버스를 문질러 색을 섞는다.'],
    settings: [{ n: '스머지 브러시', d: 'Paint 브러시와 별도로 선택한다.' }, { n: 'Smudge Pull', d: 'Brush Studio의 Brush Properties에서 스머지 끌기 세기를 조절한다.' }],
    cautions: ['스머지도 Undo 한 단계로 되돌려진다.'],
    related: ['br-pse', 'bs-properties'],
    sources: [{ label: 'Handbook — Brushes', url: `${HB}/brushes` }],
    screen: { panel: null, hl: ['smudge'], notes: { smudge: 'Smudge 아이콘' } }
  },
  {
    id: 'br-erase', cat: 'erase', ko: '지우개 도구', en: 'Erase',
    path: ['오른쪽 위', 'Erase 아이콘'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Painting Tools 절과 Brushes 문서에서 지우개 아이콘·브러시 선택을 확인했다.',
    purpose: '그린 부분을 지운다.',
    easy: '오른쪽 위 지우개 아이콘을 탭하고 지우개용 브러시를 골라 캔버스를 문지른다.',
    entry: ['오른쪽 위 Erase 아이콘을 탭한다.'],
    steps: ['Erase 아이콘을 탭한다.', '아이콘을 다시 탭해 지우개 브러시를 고른다.', '지우려는 부분을 문지른다.', '투명하게 지우려면 레이어의 Alpha Lock을 먼저 확인한다.'],
    settings: [{ n: '지우개 브러시', d: '브러시 라이브러리에서 고른다.' }, { n: 'Alpha Lock 상태', d: '잠겨 있으면 이미 그린 부분만 지워진다.' }],
    cautions: ['지우개는 픽셀을 지운다. 레이어 전체를 지우려면 세 손가락 문지르기(Clear)를 쓴다.'],
    related: ['br-pse', 'masks-alpha'],
    sources: [{ label: 'Handbook — Brushes', url: `${HB}/brushes` }],
    screen: { panel: null, hl: ['erase'], notes: { erase: 'Erase 아이콘' } }
  },

  /* ---------------- Brush Studio ---------------- */
  {
    id: 'br-studio', cat: 'brushstudio', ko: 'Brush Studio 열기와 14개 속성', en: 'Brush Studio',
    path: ['브러시 라이브러리', '브러시 편집'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지에서 14개 섹션(Stroke Path, Stabilization, Taper, Shape, Grain, Rendering, Wet Mix, Color Dynamics, Dynamics, Apple Pencil, Brush Properties, Materials, Preview, About this Brush)을 확인했다.',
    purpose: '브러시의 획·질감·혼합 방식을 세밀하게 조정한다.',
    easy: '브러시 라이브러리에서 브러시를 탭하면 Brush Studio가 열리고, 왼쪽에 14개 속성 섹션이 나열된다.',
    entry: ['브러시 라이브러리에서 브러시를 엽니다.'],
    steps: ['브러시를 탭해 Brush Studio를 연다.', '왼쪽에서 조정할 속성 섹션을 고른다.', '슬라이더를 조절하며 미리보기로 결과를 확인한다.'],
    settings: [
      { n: 'Stroke Path', d: '획의 간격과 흔들림.' },
      { n: 'Stabilization', d: '손떨림 보정과 모션 필터링.' },
      { n: 'Taper', d: '획 시작·끝의 굵기·투명도 변화.' },
      { n: 'Shape', d: '브러시 모양과 흩어짐.' },
      { n: 'Grain', d: '질감(그레인).' },
      { n: 'Rendering', d: '혼합 방식과 Wet Edges.' },
      { n: 'Wet Mix', d: '물감 섞임.' },
      { n: 'Color Dynamics', d: '색 변화(지터).' },
      { n: 'Dynamics', d: '속도·지터에 따른 변화.' },
      { n: 'Apple Pencil', d: '압력·기울기·바퀴 굴리기 반응.' },
      { n: 'Brush Properties', d: '최대·최소 크기와 불투명도, Smudge Pull.' },
      { n: 'Materials', d: '금속·거칠기 재질 속성.' },
      { n: 'Preview', d: '미리보기 조건.' },
      { n: 'About this Brush', d: '브러시 정보와 초기화.' }
    ],
    cautions: ['5.4부터 Brush Studio 안에서 브러시 이름을 바꿀 수 없다. 브러시를 길게 눌러 Rename을 쓴다.'],
    related: ['bs-strokepath', 'bs-shape', 'bs-rendering'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-list'], notes: { 'bs-list': '14개 속성 섹션 목록' } }
  },
  {
    id: 'bs-strokepath', cat: 'brushstudio', ko: 'Stroke Path — 획 경로', en: 'Stroke Path',
    path: ['Brush Studio', 'Stroke Path'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Stroke Path 절에서 Spacing, Spacing Jitter, Jitter Lateral, Jitter Linear, Fall Off를 확인했다.',
    purpose: '획을 이루는 점의 간격과 흔들림을 정한다.',
    easy: 'Spacing으로 점 사이 거리를 정하고, Jitter로 간격·위치의 불규칙함을 준다.',
    entry: ['Brush Studio → Stroke Path.'],
    steps: ['Stroke Path를 연다.', 'Spacing 값을 조절한다.', 'Spacing Jitter로 간격을 불규칙하게 만든다.', 'Jitter Lateral·Linear로 위치 흔들림을 준다.'],
    settings: [
      { n: 'Spacing', d: '스탬프 간격. 낮을수록 촘촘하다.' },
      { n: 'Spacing Jitter', d: '간격을 불규칙하게 만든다. Spacing이 0%여도 최소 간격 때문에 변화가 보인다.' },
      { n: 'Jitter Lateral / Linear', d: '옆·앞뒤 방향 위치 흔들림. 압력·기울기로 조절할 수 있다.' },
      { n: 'Fall Off', d: '간격 변화의 감쇠.' }
    ],
    cautions: ['Spacing을 낮추면 브러시가 무겁게 느껴질 수 있다.'],
    related: ['bs-shape', 'bs-dynamics'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-stroke'], notes: { 'bs-stroke': 'Stroke Path' } }
  },
  {
    id: 'bs-stabilization', cat: 'brushstudio', ko: 'Stabilization · StreamLine · Motion Filtering', en: 'Stabilization, StreamLine, Motion Filtering',
    path: ['Brush Studio', 'Stabilization'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Stabilization 절에서 StreamLine(Amount, Pressure), Stabilization(Amount), Motion Filtering(Amount, Expression)을 확인했다.',
    purpose: '선을 매끄럽게 만들고 손떨림을 줄인다.',
    easy: 'Stabilization을 올리면 선이 부드러워지고, StreamLine은 빠른 획에서 끝을 따라오게 만든다.',
    entry: ['Brush Studio → Stabilization.'],
    steps: ['Amount를 올려 손떨림 보정을 준다.', 'StreamLine으로 빠른 선의 지연을 조절한다.', 'Motion Filtering Expression은 필터링이 켜져 있을 때만 동작한다.'],
    settings: [
      { n: 'StreamLine Amount', d: '획이 커서를 따라오는 정도.' },
      { n: 'StreamLine Pressure', d: '압력에 따른 StreamLine 변화.' },
      { n: 'Stabilization Amount', d: '손떨림 보정 세기.' },
      { n: 'Motion Filtering', d: '빠른 움직임을 필터링. Amount와 Expression으로 조절.' }
    ],
    cautions: ['Motion Filtering을 높이면 Expression의 효과가 줄어든다.'],
    related: ['prefs-pressure', 'bs-dynamics'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-stab'], notes: { 'bs-stab': 'Stabilization' } }
  },
  {
    id: 'bs-taper', cat: 'brushstudio', ko: 'Taper — 시작과 끝의 모양', en: 'Taper',
    path: ['Brush Studio', 'Taper'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Taper 절에서 Pressure Taper(Size, Opacity, Pressure, Tip, Tip Animation), Touch Taper(Size, Opacity, Tip), Classic Taper를 확인했다.',
    purpose: '획의 시작과 끝을 가늘게 만들어 필기하듯 표현한다.',
    easy: 'Pressure Taper는 압력에, Touch Taper는 손가락 입력에 적용되고, Size·Opacity로 굵기와 진하기를 조절한다.',
    entry: ['Brush Studio → Taper.'],
    steps: ['Pressure Taper 또는 Touch Taper를 연다.', 'Size·Opacity 슬라이더를 조절한다.', 'Link Tip Sizes를 켜면 양 끝을 함께 조절한다.'],
    settings: [
      { n: 'Pressure Taper', d: '압력 기반 시작·끝 조절(Size, Opacity, Pressure, Tip, Tip Animation).' },
      { n: 'Touch Taper', d: '손가락 입력용(Size, Opacity, Tip).' },
      { n: 'Link Tip Sizes', d: '양 끝 크기를 연결해 함께 조절.' },
      { n: 'Classic Taper', d: '이전 방식의 테이퍼.' }
    ],
    cautions: ['손가락으로 그릴 때는 압력이 없으므로 Touch Taper를 쓴다.'],
    related: ['bs-applepencil', 'bs-strokepath'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-taper'], notes: { 'bs-taper': 'Taper' } }
  },
  {
    id: 'bs-shape', cat: 'brushstudio', ko: 'Shape — 브러시 모양', en: 'Shape',
    path: ['Brush Studio', 'Shape'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Shape 절에서 Shape Source·Editor·Behavior, Input style 세 가지, Rotation, Scatter·Count, Roundness 관련 슬라이더, Shape Filtering을 확인했다.',
    purpose: '브러시가 남기는 모양과 흩어짐을 정한다.',
    easy: 'Shape Source가 스탬프 모양이고, Scatter로 흩뿌리고 Count로 개수를 늘린다.',
    entry: ['Brush Studio → Shape.'],
    steps: ['Shape Source에서 모양을 고르거나 편집한다.', 'Scatter와 Count로 흩뿌림을 조절한다.', 'Input style로 회전 기준을 정한다.'],
    settings: [
      { n: 'Shape Source / Editor', d: '스탬프 모양과 편집기.' },
      { n: 'Input style', d: 'Touch only, Azimuth, Azimuth and barrel roll.' },
      { n: 'Rotation', d: '-100%(역방향) ~ 0%(고정) ~ 100%(획 따라가기).' },
      { n: 'Scatter / Count', d: '위치 흩어짐과 한 번에 찍히는 스탬프 수(최대 16).' },
      { n: 'Roundness', d: '압력·기울기·흔들림에 따른 원형도 변화.' },
      { n: 'Shape Filtering', d: 'No / Classic / Improved Filtering.' }
    ],
    cautions: ['Azimuth and barrel roll은 Apple Pencil Pro가 필요하며, 지원하지 않는 펜에서는 Azimuth로 동작한다.'],
    related: ['bs-grain', 'br-dual'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-shape'], notes: { 'bs-shape': 'Shape' } }
  },
  {
    id: 'bs-grain', cat: 'brushstudio', ko: 'Grain — 질감', en: 'Grain',
    path: ['Brush Studio', 'Grain'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Grain 절에서 Grain Behavior(Moving, Texturized), Movement 계열 슬라이더, Blend Mode, Brightness/Contrast, Grain Filtering, Grain Editor를 확인했다.',
    purpose: '브러시에 종이·캔버스 같은 질감을 넣는다.',
    easy: 'Grain Source에서 질감을 고르고, Behavior를 Moving 또는 Texturized로 정한다.',
    entry: ['Brush Studio → Grain.'],
    steps: ['Grain Source에서 질감을 고른다.', 'Grain Behavior를 고른다.', 'Scale·Rotation·Depth로 질감의 크기와 깊이를 조절한다.'],
    settings: [
      { n: 'Grain Source / Editor', d: '질감 이미지와 편집기, 가져오기.' },
      { n: 'Grain Behavior', d: 'Moving(획을 따라 이동) 또는 Texturized(화면에 고정).' },
      { n: 'Movement 계열', d: 'Scale, Zoom, Rotation, Depth, Depth Minimum, Depth Jitter, Offset Jitter.' },
      { n: 'Blend Mode / Brightness·Contrast', d: '질감의 합성 방식과 명암.' },
      { n: 'Auto Repeat', d: 'Grain Scale, Rotate, Border Overlap, Mask Hardness, Mirror Overlap, Pyramid Blending.' }
    ],
    cautions: ['Zoom, Rotation, Depth Minimum, Depth Jitter, Offset Jitter는 Grain이 Moving일 때만 나타난다.'],
    related: ['bs-shape', 'bs-rendering'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-grain'], notes: { 'bs-grain': 'Grain' } }
  },
  {
    id: 'bs-rendering', cat: 'brushstudio', ko: 'Rendering — 혼합과 경계', en: 'Rendering',
    path: ['Brush Studio', 'Rendering'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Rendering 절에서 Rendering Mode 6종과 Blending(Flow, Wet Edges, Burnt Edges, Blend Mode 등)을 확인했다.',
    purpose: '브러시가 캔버스와 섞이는 방식을 정한다.',
    easy: 'Rendering Mode로 섞임의 종류를 고르고, Flow와 Wet Edges로 흐름과 경계를 조절한다.',
    entry: ['Brush Studio → Rendering.'],
    steps: ['Rendering Mode를 고른다.', 'Flow를 조절한다.', 'Wet Edges·Burnt Edges로 경계 표현을 바꾼다.'],
    settings: [
      { n: 'Rendering Mode', d: 'Light Glaze, Uniformed Glaze, Intense Glaze, Heavy Glaze, Uniform Blending, Intense Blending.' },
      { n: 'Flow', d: '스탬프가 쌓이는 속도.' },
      { n: 'Wet Edges / Burnt Edges', d: '물기가 있는 듯한 경계, 번진 듯한 경계.' },
      { n: 'Blend Mode', d: '브러시 획과 캔버스의 혼합 모드.' }
    ],
    cautions: ['Glaze 계열은 겹칠수록 진해지는 성질이 강해 수채화 표현에 자주 쓰인다.'],
    related: ['bs-wetmix', 'bs-grain'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-render'], notes: { 'bs-render': 'Rendering' } }
  },
  {
    id: 'bs-wetmix', cat: 'brushstudio', ko: 'Wet Mix — 물감 섞임', en: 'Wet Mix',
    path: ['Brush Studio', 'Wet Mix'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Wet Mix 절에서 Dilution, Charge, Attack, Pull, Grade, Blur, Blur Jitter, Wetness Jitter를 확인했다.',
    purpose: '브러시가 캔버스의 색을 끌어와 섞이게 한다.',
    easy: 'Wet Mix를 올리면 브러시가 캔버스 색을 끌어와 물감처럼 섞인다. Dilution으로 희석, Pull로 끌림을 조절한다.',
    entry: ['Brush Studio → Wet Mix.'],
    steps: ['Dilution으로 희석 정도를 정한다.', 'Charge·Attack으로 섞임의 시작을 조절한다.', 'Pull로 캔버스 색을 끌어오는 힘을 정한다.'],
    settings: [
      { n: 'Dilution', d: '브러시가 희석되는 정도.' },
      { n: 'Charge / Attack', d: '섞임이 시작되는 정도와 빠르기.' },
      { n: 'Pull', d: '캔버스 색을 끌어오는 힘.' },
      { n: 'Grade / Blur', d: '섞임의 농도와 흐림.' },
      { n: 'Blur Jitter / Wetness Jitter', d: '흐림과 젖음의 불규칙함.' }
    ],
    cautions: ['Wet Mix는 페인트 도구에만 의미가 있고 지우개·스머지에는 적용되지 않는다.'],
    related: ['bs-rendering', 'br-smudge'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-wet'], notes: { 'bs-wet': 'Wet Mix' } }
  },
  {
    id: 'bs-colordyn', cat: 'brushstudio', ko: 'Color Dynamics — 색 변화', en: 'Color Dynamics',
    path: ['Brush Studio', 'Color Dynamics'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Color Dynamics 절에서 Stamp/Stroke Color Jitter, Color Pressure, Color Tilt, Color barrel roll의 하위 Hue·Saturation·Lightness·Darkness·Secondary Color를 확인했다.',
    purpose: '한 번의 획 안에서 색이 조금씩 달라지게 한다.',
    easy: 'Hue·Saturation·Lightness를 올리면 스탬프마다 색이 조금씩 바뀌어 자연스러운 질감이 생긴다.',
    entry: ['Brush Studio → Color Dynamics.'],
    steps: ['Stamp Color Jitter 또는 Stroke Color Jitter를 연다.', 'Hue·Saturation·Lightness 슬라이더를 조절한다.', 'Secondary Color를 켜면 보조 색이 섞인다.'],
    settings: [
      { n: 'Stamp Color Jitter', d: '스탬프마다 색 변화.' },
      { n: 'Stroke Color Jitter', d: '획 전체에 걸친 색 변화.' },
      { n: 'Color Pressure', d: '압력에 따른 색 변화.' },
      { n: 'Color Tilt', d: '기울기에 따른 색 변화.' },
      { n: 'Color barrel roll', d: 'Apple Pencil Pro 굴림에 따른 색 변화.' }
    ],
    cautions: ['Secondary Color를 쓰려면 색상 패널에서 보조 색을 먼저 지정한다.'],
    related: ['colors-panel', 'bs-dynamics'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-color'], notes: { 'bs-color': 'Color Dynamics' } }
  },
  {
    id: 'bs-dynamics', cat: 'brushstudio', ko: 'Dynamics — 속도와 지터', en: 'Dynamics',
    path: ['Brush Studio', 'Dynamics'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Dynamics 절에서 Speed(Size, Opacity, Spacing)와 Jitter(Size, Opacity), -100%~+100% 범위를 확인했다.',
    purpose: '움직임의 빠르기와 무작위성에 따라 획을 바꾼다.',
    easy: 'Speed를 +로 두면 빠르게 그을 때 굵어지고, -로 두면 반대로 된다. Jitter는 매번 조금씩 다르게 만든다.',
    entry: ['Brush Studio → Dynamics.'],
    steps: ['Speed Size·Opacity·Spacing을 조절한다.', 'Jitter Size·Opacity로 무작위 변화를 준다.'],
    settings: [
      { n: 'Speed', d: 'Size, Opacity, Spacing. -100% ~ +100%.' },
      { n: 'Jitter', d: 'Size, Opacity의 무작위 변화.' }
    ],
    cautions: ['Speed 값이 0이면 속도에 따른 변화가 없다.'],
    related: ['bs-strokepath', 'bs-colordyn'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-dyn'], notes: { 'bs-dyn': 'Dynamics' } }
  },
  {
    id: 'bs-applepencil', cat: 'brushstudio', ko: 'Apple Pencil — 압력·기울기·바퀴 굴리기', en: 'Apple Pencil',
    path: ['Brush Studio', 'Apple Pencil'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Apple Pencil 절에서 Pressure Graph, Tilt(0~90도, 30~90도 권장), Barrel roll, Cursor Outline, Hover 관련 항목을 확인했다.',
    purpose: 'Apple Pencil 입력에 브러시가 반응하는 방식을 정한다.',
    easy: '압력 그래프에서 세기를 조절하고, 기울기(Tilt)로 면적을 넓히는 식으로 조절한다.',
    entry: ['Brush Studio → Apple Pencil.'],
    steps: ['Pressure Graph에서 Size·Opacity·Flow·Bleed를 조절한다.', 'Tilt 그래프로 기울기 반응을 정한다.', 'Cursor Outline과 Hover 표시를 설정한다.'],
    settings: [
      { n: 'Pressure Graph', d: '압력에 따른 Size, Opacity, Flow, Bleed.' },
      { n: 'Tilt', d: '0~90도. 0~15도는 펜이 캔버스에 닿지 않아 효과가 없고, 30~90도에서 가장 잘 동작한다.' },
      { n: 'Barrel roll', d: 'Apple Pencil Pro의 굴림. 상대 기준(Relative to stroke) 토글.' },
      { n: 'Cursor Outline', d: 'None, Contrast, Active color. Prefs의 커서 스타일이 Per Brush여야 표시된다.' },
      { n: 'Hover', d: 'Estimated pressure, Hover fill(None/Shape/All).' }
    ],
    cautions: ['Tilt 16~30도 구간은 반응이 부정확할 수 있다.', '커서 외곽선 설정은 Actions → Prefs의 커서 설정을 Per brush로 했을 때만 적용된다.'],
    related: ['prefs-pressure', 'bs-taper'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-pencil'], notes: { 'bs-pencil': 'Apple Pencil' } }
  },
  {
    id: 'bs-properties', cat: 'brushstudio', ko: 'Brush Properties — 크기·불투명도 한계', en: 'Brush Properties',
    path: ['Brush Studio', 'Brush Properties'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Brush Properties 절에서 Use Stamp Preview, Orient to Screen, Preview Size, Smudge Pull, Maximum/Minimum Size·Opacity를 확인했다.',
    purpose: '브러시가 커질 수 있는 최대·최소 한계와 스머지 세기를 정한다.',
    easy: 'Maximum Size와 Minimum Size로 슬라이더가 닿을 수 있는 범위를 정한다.',
    entry: ['Brush Studio → Brush Properties.'],
    steps: ['Maximum·Minimum Size와 Opacity를 정한다.', 'Smudge Pull로 스머지 세기를 조절한다.', 'Orient to Screen을 켜면 스탬프가 화면 기준으로 정렬된다.'],
    settings: [
      { n: 'Maximum / Minimum Size', d: '브러시 크기의 상·하한.' },
      { n: 'Maximum / Minimum Opacity', d: '불투명도의 상·하한.' },
      { n: 'Smudge Pull', d: '스머지로 쓸 때 색이 끌려오는 세기.' },
      { n: 'Use Stamp Preview / Orient to Screen', d: '스탬프 미리보기 사용과 화면 정렬.' }
    ],
    cautions: ['최소 불투명도를 0%로 두면 얇게 그려질 수 있다.'],
    related: ['br-select', 'br-smudge'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-props'], notes: { 'bs-props': 'Brush Properties' } }
  },
  {
    id: 'bs-materials', cat: 'brushstudio', ko: 'Materials — 금속·거칠기', en: 'Materials',
    path: ['Brush Studio', 'Materials'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지 Materials 절에서 Metallic(Amount, Source)과 Roughness(Amount, Source, Scale), 0~100% 범위를 확인했다.',
    purpose: '브러시에 금속 광택과 거친 표면 같은 재질감을 준다.',
    easy: 'Metallic Amount를 올리면 금속처럼 반짝이고, Roughness를 올리면 표면이 거칠어 보인다.',
    entry: ['Brush Studio → Materials.'],
    steps: ['Metallic Amount를 조절한다.', '필요하면 Metallic Source를 바꾼다.', 'Roughness Amount와 Scale을 조절한다.'],
    settings: [
      { n: 'Metallic Amount', d: '0~100%. 금속 재질의 강도.' },
      { n: 'Metallic Source', d: '재질 이미지와 가져오기.' },
      { n: 'Roughness Amount / Scale', d: '표면 거칠기와 무늬 크기.' }
    ],
    cautions: ['재질 이미지를 가져오는 기능은 파일 가져오기의 일부로, 이 안내서에서는 깊이 다루지 않는다.'],
    related: ['bs-grain', 'bs-rendering'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-materials'], notes: { 'bs-materials': 'Materials' } }
  },
  {
    id: 'bs-about', cat: 'brushstudio', ko: 'Preview와 About this Brush', en: 'Preview & About this Brush',
    path: ['Brush Studio', 'Preview / About this Brush'], status: 'verified',
    verifyNote: '5.4 Brush Studio Settings 페이지에서 Preview(Use stamp preview, Size, Pressure Minimum, Pressure Scale, Wet Mix, Tilt Angle)와 About this Brush(Reset 등)을 확인했다.',
    purpose: '미리보기 조건을 바꾸고 브러시 정보를 확인하거나 초기화한다.',
    easy: 'About this Brush에서 Reset brush를 탭하면 브러시가 기본 상태로 돌아간다.',
    entry: ['Brush Studio → Preview 또는 About this Brush.'],
    steps: ['Preview에서 미리보기 조건을 조절한다.', 'About this Brush에서 제작자·생성일을 확인한다.', 'Reset brush로 설정을 되돌린다.'],
    settings: [
      { n: 'Preview Properties', d: 'Use stamp preview, Size, Pressure Minimum, Pressure Scale, Wet Mix, Tilt Angle.' },
      { n: 'Reset brush', d: '브러시 설정을 초기 상태로 되돌린다.' },
      { n: '브러시 이름', d: '5.4부터 Brush Studio에서 편집할 수 없고, 브러시를 길게 눌러 Rename으로 바꾼다.' }
    ],
    cautions: ['Reset brush는 되돌리기 어렵다. 사용자 제작 브러시는 먼저 복제해 둔다.'],
    related: ['br-studio', 'br-sets'],
    sources: [{ label: 'Handbook — Brush Studio Settings', url: `${HB}/brushes/brush-studio-settings` }],
    screen: { panel: 'brushstudio', hl: ['bs-about'], notes: { 'bs-about': 'About this Brush' } }
  }
];
