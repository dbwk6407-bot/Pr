/* 기능 데이터 — 선택 · 변형
   출처: Procreate for iPad 공식 핸드북 5.4 Selections / Transform */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  {
    id: 'sel-interface', cat: 'selection', ko: 'Selections 툴바와 인터페이스', en: 'Selections Interface',
    path: ['왼쪽 위', '리본 아이콘'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 리본 아이콘, 기본 모드 Freehand, 네 가지 선택 방식, 점선 경계, 도구를 탭해 확정과 취소하는 흐름을 확인했다.',
    purpose: '그림 일부만 골라 편집할 준비를 한다.',
    easy: '왼쪽 위 리본 아이콘을 탭하면 화면 아래에 선택 툴바가 나온다. 네 가지 방법 중 하나를 고르고 영역을 만든다.',
    entry: ['왼쪽 위 리본 아이콘을 탭한다.'],
    steps: ['리본 아이콘을 탭한다.', '화면 아래 툴바에서 Automatic·Freehand·Rectangle·Ellipse 중 하나를 고른다.', '영역을 만든다.', '다른 도구를 탭해 선택을 확정한다.', '선택을 끝내려면 리본 아이콘을 다시 탭한다.'],
    settings: [
      { n: '네 가지 선택 방식', d: 'Automatic, Freehand, Rectangle, Ellipse.' },
      { n: '선택 경계', d: '만드는 동안에는 점선, 확정하면 바깥이 대각선 무늬로 어두워진다.' },
      { n: '확정과 취소', d: '다른 도구를 탭하면 확정, 리본을 다시 탭하면 취소.' }
    ],
    cautions: ['선택을 만드는 도중에도 두 손가락 탭으로 직전 동작을 취소할 수 있다.'],
    related: ['sel-auto', 'sel-freehand', 'sel-shape'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-modes'], notes: { 'sel-modes': 'Automatic · Freehand · Rectangle · Ellipse' } }
  },
  {
    id: 'sel-auto', cat: 'selection', ko: 'Automatic — 탭해서 영역 고르기', en: 'Automatic Selection',
    path: ['Selections', 'Automatic'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Automatic이 한 번 탭으로 영역을 고르고, 드래그로 임계값을 바꾸며 Add 버튼이 비활성화됨을 확인했다.',
    purpose: '비슷한 색이 이어진 영역을 한 번의 탭으로 선택한다.',
    easy: 'Automatic을 고르고 영역을 탭하면 그 영역이 선택된다. 탭한 채 드래그하면 경계를 얼마나 넓게 잡을지 바꾼다.',
    entry: ['Selections → Automatic을 탭한다.'],
    steps: ['Automatic을 고른다.', '선택할 영역을 탭한다.', '탭한 채 드래그해 선택 범위(임계값)를 조절한다.', '다른 영역을 탭하면 같은 선택에 추가된다.'],
    settings: [{ n: '임계값', d: '드래그로 조절. 값이 클수록 비슷한 색을 더 넓게 포함.' }, { n: 'Add', d: 'Automatic에서는 탭이 항상 추가이므로 Add 버튼이 꺼져 있다.' }],
    cautions: ['안티앨리어싱이 있는 경계는 일부 남거나 빠질 수 있다.'],
    related: ['sel-addremove', 'colors-colordrop'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-auto'], notes: { 'sel-auto': 'Automatic' } }
  },
  {
    id: 'sel-freehand', cat: 'selection', ko: 'Freehand — 손으로 그려 선택', en: 'Freehand Selection',
    path: ['Selections', 'Freehand'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Freehand가 자유 곡선과 탭으로 만드는 다각형을 모두 지원하고 두 방식을 섞어 쓸 수 있다고 확인했다.',
    purpose: '원하는 모양을 손으로 그려 선택한다.',
    easy: 'Freehand로 손가락을 끌면 그린 모양대로 선택된다. 한 점씩 탭하면 다각형이 된다.',
    entry: ['Selections → Freehand를 탭한다.'],
    steps: ['Freehand를 고른다.', '손가락으로 경로를 그린다.', '탭을 이어 다각형을 만들 수도 있다.', '두 방식을 섞어 써도 된다.'],
    settings: [{ n: '자유 곡선', d: '손으로 그린 경로를 따라 선택.' }, { n: '다각형', d: '점을 하나씩 탭해 만들고 원형 노드를 탭해 닫는다.' }],
    cautions: ['Color Fill이 켜져 있으면 선택을 닫는 순간 현재 색으로 채워진다.'],
    related: ['sel-colorfill', 'sel-interface'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-free'], notes: { 'sel-free': 'Freehand' } }
  },
  {
    id: 'sel-shape', cat: 'selection', ko: 'Rectangle · Ellipse — 도형 선택', en: 'Rectangle & Ellipse Selection',
    path: ['Selections', 'Rectangle / Ellipse'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Rectangle과 Ellipse가 드래그로 모양을 그려 선택한다고 확인했다.',
    purpose: '반듯한 사각형·타원 영역을 빠르게 선택한다.',
    easy: 'Rectangle이나 Ellipse를 고르고 캔버스를 드래그하면 그 모양대로 선택된다.',
    entry: ['Selections → Rectangle 또는 Ellipse를 탭한다.'],
    steps: ['Rectangle 또는 Ellipse를 고른다.', '캔버스에서 드래그해 원하는 크기의 영역을 만든다.', 'Add·Remove로 영역을 더하거나 뺀다.'],
    settings: [{ n: 'Rectangle', d: '드래그한 사각형 영역.' }, { n: 'Ellipse', d: '드래그한 타원 영역.' }],
    cautions: ['도형 자체를 그리는 기능이 아니라 선택 영역만 만든다. 도형 도구는 이 안내서의 제외 범위다.'],
    related: ['sel-addremove', 'sel-feather'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-shape'], notes: { 'sel-shape': 'Rectangle · Ellipse' } }
  },
  {
    id: 'sel-addremove', cat: 'selection', ko: 'Add · Remove · Invert · Clear', en: 'Add, Remove, Invert, Clear',
    path: ['Selections 툴바'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Add·Remove·Invert·Clear의 동작을 확인했다.',
    purpose: '선택 영역을 더하고 빼거나 반대로 뒤집는다.',
    easy: 'Add는 더하기, Remove는 빼기, Invert는 안팎을 뒤집기, Clear는 선택을 없애기다.',
    entry: ['Selections 툴바에서 원하는 버튼을 탭한다.'],
    steps: ['이미 선택한 상태에서 Add를 탭하고 영역을 더 그린다.', 'Remove를 탭하고 지울 영역을 그린다.', 'Invert를 탭하면 선택 안팎이 뒤바뀐다.', 'Clear를 탭하면 선택이 사라진다.'],
    settings: [
      { n: 'Add', d: '기존 선택에 영역을 더한다. Automatic에서는 탭이 곧 추가.' },
      { n: 'Remove', d: '기존 선택에서 영역을 뺀다.' },
      { n: 'Invert', d: '선택 안과 밖을 뒤집는다. 다시 탭하면 되돌아온다.' },
      { n: 'Clear', d: '선택을 지운다. 두 손가락 탭으로 되돌릴 수 있다.' }
    ],
    cautions: ['Clear를 실수로 눌렀다면 두 손가락 탭으로 되돌린다.'],
    related: ['sel-interface', 'sel-auto'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-add', 'sel-remove', 'sel-invert', 'sel-clear'], notes: { 'sel-add': 'Add', 'sel-remove': 'Remove', 'sel-invert': 'Invert', 'sel-clear': 'Clear' } }
  },
  {
    id: 'sel-feather', cat: 'selection', ko: 'Feather — 선택 경계 부드럽게', en: 'Feather',
    path: ['Selections 툴바', 'Feather'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Feather가 0%에서 날카롭고 올리면 부드러워지는 슬라이더라고 확인했다.',
    purpose: '선택 경계를 부드럽게 만들어 자연스러운 합성을 만든다.',
    easy: 'Feather를 탭하고 슬라이더를 올리면 선택 경계가 흐려진다.',
    entry: ['선택을 만든 뒤 Feather를 탭한다.'],
    steps: ['선택을 만든다.', 'Feather를 탭한다.', '슬라이더를 올려 경계를 부드럽게 한다.'],
    settings: [{ n: 'Feather 슬라이더', d: '0%는 칼같은 경계, 올릴수록 부드러워진다.' }],
    cautions: ['Feather를 너무 올리면 선택 안쪽까지 흐려져 가장자리 색이 빠질 수 있다.'],
    related: ['sel-interface', 'adj-blur'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-feather'], notes: { 'sel-feather': 'Feather 슬라이더' } }
  },
  {
    id: 'sel-saveload', cat: 'selection', ko: 'Save & Load — 선택 영역 저장', en: 'Save & Load Selections',
    path: ['Selections 툴바', 'Save & Load'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Save & Load 팝업과 + 버튼으로 저장·목록에서 불러오기를 확인했다.',
    purpose: '자주 쓰는 선택 모양을 저장해 다시 쓴다.',
    easy: 'Save & Load를 탭하고 오른쪽 위 + 를 누르면 현재 선택이 저장된다. 목록에서 탭하면 다시 불러온다.',
    entry: ['Selections → Save & Load.'],
    steps: ['선택을 만든다.', 'Save & Load를 탭한다.', '팝업 오른쪽 위 + 를 탭해 저장한다.', '나중에 목록에서 탭해 불러온다.'],
    settings: [{ n: '+', d: '현재 선택을 저장.' }, { n: '목록', d: '탭해 저장한 선택을 불러온다.' }],
    cautions: ['저장한 선택은 캔버스 기준 위치 그대로 다시 적용된다. 그림을 옮겼다면 위치가 어긋날 수 있다.'],
    related: ['sel-interface', 'sel-copypaste'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-save'], notes: { 'sel-save': 'Save & Load' } }
  },
  {
    id: 'sel-colorfill', cat: 'selection', ko: 'Color Fill — 선택하고 바로 채우기', en: 'Color Fill',
    path: ['Selections 툴바', 'Color Fill'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Color Fill이 켜지면 선택할 때마다 현재 색으로 채워지고, 색을 바꾸면 이미 채운 영역도 바뀐다고 확인했다.',
    purpose: '영역을 고르는 즉시 현재 색으로 채운다.',
    easy: 'Color Fill을 켜면 선택할 때마다 자동으로 색이 채워진다.',
    entry: ['Selections → Color Fill을 탭한다.'],
    steps: ['Color Fill을 탭해 켠다(파란색).', '선택 모드를 골라 영역을 만든다.', '자동으로 현재 색으로 채워진다.', '다시 Color Fill을 탭해 끈다.'],
    settings: [{ n: 'Color Fill', d: '켜져 있으면 선택이 곧 채우기.' }, { n: '색 바꾸기', d: '채운 뒤 색을 바꾸면 이미 채운 영역 색도 바뀐다.' }],
    cautions: ['Freehand에서는 원형 노드를 탭해 선택을 닫아야 채워진다.'],
    related: ['sel-freehand', 'colors-colordrop'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-colorfill'], notes: { 'sel-colorfill': 'Color Fill' } }
  },
  {
    id: 'sel-copypaste', cat: 'selection', ko: '선택 영역을 새 레이어로 복사', en: 'Copy & Paste Selection',
    path: ['Selections 툴바', 'Copy & Paste'], status: 'verified',
    verifyNote: '5.4 Selections Interface 페이지에서 Copy & Paste가 선택 내용을 "From selection" 레이어로붙인다고 확인했다.',
    purpose: '선택한 부분만 떼어 새 레이어로 만든다.',
    easy: '선택을 만든 뒤 Copy & Paste를 탭하면 From selection이라는 새 레이어가 생긴다.',
    entry: ['선택을 만든 뒤 Copy & Paste를 탭한다.'],
    steps: ['선택을 만든다.', 'Copy & Paste를 탭한다.', '새 레이어에서 Transform 등으로 옮기거나 꾸민다.'],
    settings: [{ n: 'From selection', d: '복사된 선택 영역이 들어간 새 레이어의 이름.' }],
    cautions: ['원본은 그대로 남는다. 원본도 지우려면 선택 후 Clear나 지우개를 쓴다.'],
    related: ['sel-interface', 'layers-panel'],
    sources: [{ label: 'Handbook — Selections Interface', url: `${HB}/selections/selections-interface` }],
    screen: { panel: 'select', hl: ['sel-copypaste'], notes: { 'sel-copypaste': 'Copy & Paste' } }
  },
  {
    id: 'sel-layer-select', cat: 'selection', ko: '레이어 내용 선택', en: 'Select Layer Contents',
    path: ['레이어 패널', '두 손가락 길게 누르기'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지의 Select 항목과 Gestures 페이지의 Two-finger Hold to Select Layer Contents를 확인했다.',
    purpose: '레이어에 그려진 부분 전체를 선택 영역으로 만든다.',
    easy: '레이어 패널에서 레이어를 두 손가락으로 길게 누르면 그 레이어에 그린 부분이 선택된다.',
    entry: ['레이어를 두 손가락으로 길게 누른다.'],
    steps: ['레이어 패널을 연다.', '레이어를 두 손가락으로 길게 누른다.', '그려진 부분이 선택된다.', '선택한 상태에서 다른 레이어에 칠하면 이전 레이어의 모양 안쪽에만 칠해진다.'],
    settings: [{ n: '선택 기준', d: '레이어의 알파(불투명도) 값. 불투명할수록 더 많이 선택된다.' }],
    cautions: ['레이어 내용 전체를 옮기려면 이 기능보다 Transform을 쓰는 편이 안전하다.'],
    related: ['masks-alpha', 'transform-intro', 'g-layer-gestures'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layers', hl: ['row'], notes: { row: '두 손가락 길게 누르기 → 내용 선택' } }
  },

  /* ---------------- 변형 ---------------- */
  {
    id: 'transform-intro', cat: 'transform', ko: 'Transform 인터페이스와 노드', en: 'Transform Interface',
    path: ['왼쪽 위', '화살표 아이콘'], status: 'verified',
    verifyNote: '5.4 Transform Interface & Gestures 페이지에서 자동 선택, 경계 상자, 파란 변형 노드, 초록 회전 노드, 노란 Bounding Box Adjust 노드, Reset, 커밋 방식을 확인했다.',
    purpose: '레이어 내용의 크기·위치·회전·기울기를 조절한다.',
    easy: '왼쪽 위 화살표 아이콘을 탭하면 현재 레이어 내용이 경계 상자로 둘러싸인다. 상자 모서리를 끌면 크기가, 초록 노드를 끌면 회전이 된다.',
    entry: ['왼쪽 위 Transform 아이콘을 탭한다.'],
    steps: ['Transform 아이콘을 탭한다.', '경계 상자 안팎을 드래그해 위치를 옮긴다.', '파란 노드로 크기·기울기를 바꾼다.', '초록 노드로 회전한다.', '노란 노드로 경계 상자 자체를 기울인다.', '다시 Transform 아이콘을 탭해 확정한다.'],
    settings: [
      { n: '파란 노드', d: '모서리·변 중간의 변형 노드. 변 중간은 한 축으로 늘이고 줄인다.' },
      { n: '초록 노드', d: 'Rotation 노드. 각도를 숫자로 입력할 수도 있다.' },
      { n: '노란 노드', d: 'Bounding Box Adjust. 상자를 회전해 내용에 맞춘다.' },
      { n: 'Reset', d: 'Transform 중의 변경을 모두 되돌린다.' },
      { n: '확정', d: 'Transform 아이콘을 다시 탭하면 확정되고 나간다.' }
    ],
    cautions: ['Transform을 나가면 여러 단계가 하나의 Undo로 묶인다. 설정에서 Simplified Undos를 끄면 단계별로 되돌릴 수 있다.'],
    related: ['transform-freeform', 'transform-snapping', 'transform-numeric'],
    sources: [{ label: 'Handbook — Transform', url: `${HB}/transform/transform-interface-gestures` }],
    screen: { panel: 'transform', hl: ['tr-modes', 'tr-bbox'], notes: { 'tr-modes': 'Freeform · Uniform · Distort · Warp', 'tr-bbox': '경계 상자와 노드' } }
  },
  {
    id: 'transform-freeform', cat: 'transform', ko: 'Freeform — 자유 변형', en: 'Freeform',
    path: ['Transform', 'Freeform'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지와 Transform 문서의 Freeform 항목에서 비율 유지 없이 변형한다고 확인했다.',
    purpose: '비율을 유지하지 않고 가로·세로를 따로 늘이고 줄인다.',
    easy: 'Freeform은 기본 모드다. 상자 변을 끌면 그 방향만 늘어난다.',
    entry: ['Transform을 열면 기본이 Freeform이다.'],
    steps: ['Transform을 연다.', '상자의 변 중간 노드를 끌어 한 축만 늘이거나 줄인다.'],
    settings: [{ n: 'Freeform', d: '비율을 유지하지 않고 자유롭게 변형.' }],
    cautions: ['비율을 유지해야 할 때는 Uniform을 쓴다.'],
    related: ['transform-uniform', 'transform-intro'],
    sources: [{ label: 'Handbook — Transform Freeform', url: `${HB}/transform/transform-freeform` }],
    screen: { panel: 'transform', hl: ['tr-freeform'], notes: { 'tr-freeform': 'Freeform' } }
  },
  {
    id: 'transform-uniform', cat: 'transform', ko: 'Uniform — 비율 유지 변형', en: 'Uniform',
    path: ['Transform', 'Uniform'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지에서 Uniform이 원래 비율을 유지한다고 확인했다.',
    purpose: '가로·세로 비율을 유지한 채 크기만 바꾼다.',
    easy: 'Uniform을 탭하고 모서리를 끌면 비율이 그대로 유지된다.',
    entry: ['Transform → Uniform을 탭한다.'],
    steps: ['Uniform을 탭한다.', '모서리 노드를 끌어 크기를 바꾼다.', '비율이 유지되는지 확인한다.'],
    settings: [{ n: 'Uniform', d: '원래 가로·세로 비율을 유지하며 확대·축소.' }],
    cautions: ['숫자 입력으로 정확히 크기를 정할 때 Link 아이콘을 끄면 Freeform이 된다.'],
    related: ['transform-numeric', 'transform-freeform'],
    sources: [{ label: 'Handbook — Transform Uniform', url: `${HB}/transform/transform-uniform` }],
    screen: { panel: 'transform', hl: ['tr-uniform'], notes: { 'tr-uniform': 'Uniform' } }
  },
  {
    id: 'transform-distort', cat: 'transform', ko: 'Distort — 원근과 기울이기', en: 'Distort',
    path: ['Transform', 'Distort'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지에서 Distort가 모서리로 원근을 만들고 변 중간 노드로 기울인다고 확인했다.',
    purpose: '그림에 원근감을 주거나 비스듬히 기울인다.',
    easy: 'Distort에서 모서리 하나를 끌면 그 부분만 커지거나 작아져 원근이 생긴다.',
    entry: ['Transform → Distort를 탭한다.'],
    steps: ['Distort를 탭한다.', '모서리 노드를 끌어 원근을 만든다.', '변 중간 노드를 끌어 기울인다.'],
    settings: [{ n: '모서리 노드', d: '원근 변형.' }, { n: '변 중간 노드', d: '기울이기(Shear).' }],
    cautions: ['한 번 확정하면 되돌리기를 쓰지 않는 한 원상태로 복귀하기 어렵다.'],
    related: ['transform-warp', 'guides-perspective'],
    sources: [{ label: 'Handbook — Transform Distort', url: `${HB}/transform/transform-distort` }],
    screen: { panel: 'transform', hl: ['tr-distort'], notes: { 'tr-distort': 'Distort' } }
  },
  {
    id: 'transform-warp', cat: 'transform', ko: 'Warp — 메시로 자유롭게 휘기', en: 'Warp',
    path: ['Transform', 'Warp'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지에서 Warp가 메시를 적용해 바깥·안쪽 노드를 옮겨 입체감이나 접힘 표현을 만든다고 확인했다.',
    purpose: '격자(메시)를 끌어 내용을 자유롭게 휘게 한다.',
    easy: 'Warp를 탭하면 격자가 생기고, 격자 노드를 끌어 내용을 휘게 한다.',
    entry: ['Transform → Warp를 탭한다.'],
    steps: ['Warp를 탭한다.', '격자 노드를 끌어 형태를 만든다.', '격자 크기를 바꿔 더 세밀하게 조절한다.', 'Transform 아이콘을 탭해 확정한다.'],
    settings: [{ n: '메시', d: '바깥쪽과 안쪽 노드를 움직여 입체감을 만든다.' }, { n: '접기', d: '일부를 뒤로 접는 표현도 가능.' }],
    cautions: ['노드가 많을수록 계산이 무거워질 수 있다.'],
    related: ['transform-distort', 'adjust-liquify'],
    sources: [{ label: 'Handbook — Transform Warp', url: `${HB}/transform/transform-warp` }],
    screen: { panel: 'transform', hl: ['tr-warp'], notes: { 'tr-warp': 'Warp' } }
  },
  {
    id: 'transform-snapping', cat: 'transform', ko: 'Snapping · Magnetics · Fit · Flip · Rotate 45°', en: 'Snapping, Magnetics, Fit to Screen',
    path: ['Transform 툴바'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지에서 Snapping 토글, 파랑·노랑 안내선, Magnetics, Flip, Fit to Screen의 두 가지 동작, Rotate 45°를 확인했다.',
    purpose: '변형 중 위치를 잘 맞추고 방향을 빠르게 바꾼다.',
    easy: 'Snapping을 켜면 파란 선(다른 레이어)·노란 선(캔버스 축)에 달라붙는다. Magnetics를 켜면 축에 고정된다.',
    entry: ['Transform 툴바에서 Snapping을 탭한다.'],
    steps: ['Snapping을 켠다.', 'Magnetics를 켜 원하는 축에 고정한다.', 'Fit to Screen·Flip·Rotate 45° 버튼을 필요에 따라 탭한다.'],
    settings: [
      { n: 'Snapping', d: '파란 선은 다른 내용, 노란 선은 캔버스 축·중심 기준.' },
      { n: 'Magnetics', d: '변형을 특정 축에 고정.' },
      { n: 'Fit to Screen', d: 'Magnetics 켜짐: 최대한 크게 채움(넘치는 부분은 잘림). 꺼짐: 잘리지 않게 최대 크기.' },
      { n: 'Flip / Rotate 45°', d: '좌우·상하 반전과 45도 회전.' }
    ],
    cautions: ['빈 캔버스에서는 파란 선이 없어 Snapping이 거의 보이지 않는다.'],
    related: ['transform-intro', 'canvas-flip'],
    sources: [{ label: 'Handbook — Transform Snapping', url: `${HB}/transform/snapping` }],
    screen: { panel: 'transform', hl: ['tr-snap'], notes: { 'tr-snap': 'Snapping 토글' } }
  },
  {
    id: 'transform-interp', cat: 'transform', ko: 'Interpolation — 픽셀 보간 방식', en: 'Interpolation',
    path: ['Transform 툴바', '보간 아이콘'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지에서 Nearest Neighbor·Bilinear·Bicubic 세 가지와 기본값 Nearest를 확인했다.',
    purpose: '확대·회전할 때 픽셀을 어떻게 계산할지 정한다.',
    easy: 'Nearest는 각지지만 선명, Bilinear는 중간, Bicubic은 가장 부드럽다.',
    entry: ['Transform 툴바의 원형 보간 아이콘을 탭한다.'],
    steps: ['Transform 중 보간 아이콘을 탭한다.', 'Nearest Neighbor·Bilinear·Bicubic 중 하나를 고른다.', '결과를 보고 다시 바꾼다.'],
    settings: [
      { n: 'Nearest Neighbor', d: '가장 가까운 픽셀 사용. 선명하지만 계단 현상.' },
      { n: 'Bilinear', d: '2×2 영역 사용. 부드럽지만 다소 흐려진다.' },
      { n: 'Bicubic', d: '4×4 영역 사용. 가장 부드럽고, 가장 흐릿할 수 있다.' }
    ],
    cautions: ['선화처럼 각진 결과가 필요하면 Nearest가 좋다.'],
    related: ['transform-intro'],
    sources: [{ label: 'Handbook — Transform Interpolation', url: `${HB}/transform/transform-interpolate` }],
    screen: { panel: 'transform', hl: ['tr-interp'], notes: { 'tr-interp': '보간 아이콘(Nearest/Bilinear/Bicubic)' } }
  },
  {
    id: 'transform-numeric', cat: 'transform', ko: '숫자 입력으로 정확한 변형', en: 'Numeric Input',
    path: ['Transform', '노드 탭'], status: 'verified',
    verifyNote: '5.4 Transform Interface 페이지의 Numeric input 절에서 크기 입력(정수만, Link 아이콘으로 비율 고정), 회전 입력(소수 가능)을 확인했다.',
    purpose: '픽셀과 각도를 숫자로 입력해 정확하게 변형한다.',
    easy: '파란 노드를 탭하면 픽셀을 입력하는 키패드가 나오고, 초록 회전 노드를 탭하면 각도를 입력한다.',
    entry: ['Transform 상태에서 노드를 탭한다.'],
    steps: ['상자의 파란 노드를 탭한다.', '가로·세로 픽셀 값을 입력한다.', 'Uniform으로 하려면 Link 아이콘을 켜 둔 채 한쪽만 입력한다.', '회전은 초록 노드를 탭해 각도를 입력한다.'],
    settings: [
      { n: 'Link 아이콘', d: '켜면 비율을 유지해 Uniform, 끄면 Freeform.' },
      { n: '픽셀 입력', d: '정수만 입력한다.' },
      { n: '회전 입력', d: '왼쪽은 양수, 오른쪽은 음수. 소수 입력 가능.' }
    ],
    cautions: ['픽셀 입력에는 소수점을 넣을 수 없다.'],
    related: ['transform-uniform', 'transform-intro'],
    sources: [{ label: 'Handbook — Transform', url: `${HB}/transform/transform-interface-gestures` }],
    screen: { panel: 'transform', hl: ['tr-bbox'], notes: { 'tr-bbox': '노드를 탭하면 숫자 키패드' } }
  }
];
