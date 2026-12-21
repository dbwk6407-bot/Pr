/* 기능 데이터 — 기본 인터페이스 / 제스처 / 캔버스 / 드로잉 가이드
   출처: Procreate for iPad 공식 핸드북 5.4 (help.procreate.com/procreate/handbook)
   status: verified=공식 문서에서 직접 확인 / partial=일부만 확인 / unverified=미확인
   screen: 표시할 안내용 재현 화면의 패널과 강조 영역, notes로 영역별 설명을 지정한다.
   이 파일의 모든 화면은 '안내용 재현 화면'(repro)이며 실제 스크린샷이 아니다. */

const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  /* ---------------------------------------------------------------- 기본 인터페이스 */
  {
    id: 'ui-layout', cat: 'basics', ko: '화면 3분할 구조', en: 'Interface Layout',
    path: ['캔버스 화면'], status: 'verified',
    verifyNote: '5.4 Interface 페이지의 Interface Layout 절에서 세 영역(왼쪽 위 편집 도구, 오른쪽 위 그리기 도구, 왼쪽 사이드바) 구성을 확인했다.',
    purpose: 'Procreate 화면은 그림에 집중할 수 있도록 왼쪽 위 편집 도구, 오른쪽 위 그리기 도구, 왼쪽 사이드바 세 부분으로 나뉜다.',
    easy: '그림이 보이는 가운데 영역을 제외하면 조작부는 딱 세 곳이다. 왼쪽 위는 무언가를 <b>바꾸는</b> 도구, 오른쪽 위는 <b>그리는</b> 도구, 왼쪽 세로 막대는 크기·불투명도와 Undo·Redo이다.',
    entry: ['캔버스를 열면 화면 네 곳에 아이콘 묶음이 보인다.', '각 위치의 역할만 외우면 대부분의 기능을 찾을 수 있다.'],
    steps: ['왼쪽 위에서 갤러리·Actions·Adjustments·Selections·Transform을 찾는다.', '오른쪽 위에서 Paint·Smudge·Erase·Layers·Color를 찾는다.', '왼쪽 세로 막대에서 브러시 크기·불투명도·Undo·Redo·Modify를 조작한다.'],
    settings: [
      { n: '왼쪽 위 편집 도구', d: '성격이 다른 다섯 아이콘(갤러리, 렌치, 마술봉, 리본, 화살표).' },
      { n: '오른쪽 위 그리기 도구', d: '브러시, 스머지, 지우개, 레이어, 색상 아이콘.' },
      { n: '왼쪽 사이드바', d: '위쪽 슬라이더=브러시 크기, 아래쪽 슬라이더=브러시 불투명도, 그 사이 사각형=Modify, 위아래 화살표=Undo·Redo.' }
    ],
    cautions: ['인터페이스는 Actions → Prefs에서 다크/라이트 전환과 왼손/오른손 배치를 바꿀 수 있다.'],
    mistakes: ['Adjustments(마술봉)와 Actions(렌치)를 헷갈린다. 렌치는 캔버스·환경 설정, 마술봉은 색·필터 보정이다.'],
    related: ['ui-topleft', 'ui-topright', 'ui-sidebar'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: null, hl: ['topleft', 'topright', 'sidebar'], notes: { topleft: '편집 도구 (갤러리·Actions·Adjustments·Selections·Transform)', topright: '그리기 도구 (Paint·Smudge·Erase·Layers·Color)', sidebar: '브러시 크기·불투명도·Undo·Redo·Modify' } }
  },
  {
    id: 'ui-topleft', cat: 'basics', ko: '왼쪽 위 편집 도구', en: 'Editing Tools (top left)',
    path: ['캔버스 화면', '왼쪽 위'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Editing Tools 절에서 다섯 아이콘의 이름과 역할을 확인했다.',
    purpose: '그림에 복잡한 조정을 하는 도구들이 왼쪽 위에 모여 있다.',
    easy: '왼쪽 위 아이콘은 왼쪽부터 갤러리, Actions(렌치), Adjustments(마술봉), Selections(리본), Transform(화살표) 순이다.',
    entry: ['캔버스 화면 왼쪽 위를 본다.'],
    steps: ['갤러리 아이콘 = 작품 목록으로 나가기.', '렌치 = Actions 메뉴(캔버스·공유·환경 설정 등).', '마술봉 = Adjustments 메뉴(색 보정·블러·액체화 등).', '리본 = Selections 툴바.', '화살표 = Transform 툴바.'],
    settings: [
      { n: 'Gallery', d: '작품 관리 화면으로 이동.' },
      { n: 'Actions', d: '렌치 모양. 캔버스 설정과 앱 환경 설정.' },
      { n: 'Adjustments', d: '마술봉 모양. 색 보정 4종과 필터 11종.' },
      { n: 'Selections', d: '리본 모양. 선택 모드 4종과 보조 기능.' },
      { n: 'Transform', d: '화살표 모양. 변형 모드 4종.' }
    ],
    cautions: ['Actions 메뉴의 Add·Share·Video 등 이 안내서의 제외 범위 항목은 다루지 않는다.'],
    related: ['ui-topright', 'actions-menu', 'adjustments-color'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: null, hl: ['topleft'], notes: { topleft: '갤러리 · Actions · Adjustments · Selections · Transform' } }
  },
  {
    id: 'ui-topright', cat: 'basics', ko: '오른쪽 위 그리기 도구', en: 'Painting Tools (top right)',
    path: ['캔버스 화면', '오른쪽 위'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Painting Tools 절에서 브러시·스머지·지우개·레이어·색상 아이콘을 확인했다.',
    purpose: '그리는 데 바로 필요한 다섯 도구가 오른쪽 위에 있다.',
    easy: '오른쪽 위 아이콘은 브러시, 스머지, 지우개, 레이어(겹친 사각형), 색상(원) 순이다.',
    entry: ['캔버스 화면 오른쪽 위를 본다.'],
    steps: ['Paint 아이콘을 탭해 브러시 라이브러리를 연다.', 'Smudge·Erase 아이콘을 탭하면 해당 도구로 전환된다.', '겹친 사각형 아이콘으로 레이어 패널, 색 원 아이콘으로 색상 패널을 연다.'],
    settings: [
      { n: 'Paint', d: '브러시 라이브러리 열기·페인트 도구 전환.' },
      { n: 'Smudge', d: '문지르기 도구로 전환하고 스머지 브러시를 고른다.' },
      { n: 'Erase', d: '지우개 도구로 전환하고 지우개 브러시를 고른다.' },
      { n: 'Layers', d: '겹친 두 사각형. 레이어 패널.' },
      { n: 'Color', d: '색상 원. 색상 패널.' }
    ],
    related: ['br-library', 'layers-panel', 'colors-panel'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: null, hl: ['topright'], notes: { topright: 'Paint · Smudge · Erase · Layers · Color' } }
  },
  {
    id: 'ui-sidebar', cat: 'basics', ko: '왼쪽 사이드바와 슬라이더', en: 'Sidebar (size, opacity, Undo/Redo, Modify)',
    path: ['캔버스 화면', '왼쪽 세로 바'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Sidebar 절에서 위=브러시 크기, 아래=브러시 불투명도, 그 사이 Modify 사각형, 위아래 화살표=Undo/Redo를 확인했다.',
    purpose: '브러시 크기·불투명도와 실행 취소를 한 손으로 다루는 세로 막대다.',
    easy: '위 슬라이더를 올리면 브러시가 굵어지고, 아래 슬라이더를 올리면 불투명도가 올라간다. 두 슬라이더 사이 사각형이 Modify 버튼이다.',
    entry: ['화면 왼쪽 가장자리의 세로 막대를 본다.'],
    steps: ['위 슬라이더를 위아래로 드래그해 브러시 크기를 바꾼다.', '슬라이더를 탭하면 그 지점으로 바로 이동한다.', '아래 슬라이더로 불투명도를 바꾼다.', '위·아래 화살표로 Undo와 Redo를 실행한다.'],
    settings: [
      { n: '브러시 크기 슬라이더(위)', d: '위로 = 굵게, 아래로 = 얇게. 슬라이더를 탭하면 해당 지점으로 점프.' },
      { n: '브러시 불투명도 슬라이더(아래)', d: '투명에서 불투명까지 조절.' },
      { n: 'Modify 버튼(가운데 사각형)', d: '탭하면 Eyedropper, 다른 도구로 다시 지정할 수 있다.' },
      { n: 'Undo/Redo 화살표', d: '탭으로 한 단계씩, 길게 눌러 연속 실행.' }
    ],
    cautions: ['슬라이더를 잡은 채 손가락을 옆으로 뗀 뒤 상하로 움직이면 훨씬 세밀하게 조절된다.'],
    related: ['ui-modify', 'g-slider', 'prefs-interface'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: null, hl: ['size', 'opacity', 'modify', 'undo', 'redo'], notes: { size: '브러시 크기', opacity: '브러시 불투명도', modify: 'Modify 버튼', undo: 'Undo', redo: 'Redo' } }
  },
  {
    id: 'ui-modify', cat: 'basics', ko: 'Modify 버튼과 Eyedropper', en: 'Modify Button & Eyedropper',
    path: ['캔버스 화면', '사이드바', '가운데 사각형'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Sidebar 절과 5.4 Colors Interface 페이지 Eyedropper 절에서 세 가지 호출 방법을 확인했다.',
    purpose: '사이드바 가운데 사각형을 눌러 스포이드(Eyedropper)를 부르거나 다른 도구를 지정한다.',
    easy: '사이드바 가운데 사각형을 탭하면 스포이드가 떠 있고, 그 상태에서 다른 곳을 누르면 그 색이 현재 색이 된다.',
    entry: ['사이드바 가운데 사각형(Modify)을 찾는다.'],
    steps: ['Modify를 탭하면 떠 있는 Eyedropper가 나타난다.', '떠 있는 스포이드를 원하는 색 위로 드래그하면 현재 색이 된다.', 'Modify를 길게 누른 채 캔버스를 탭해도 스포이드가 뜬다.', 'Actions → Prefs → Gesture Controls에서 다른 도구로 바꿀 수 있다.'],
    settings: [
      { n: '탭해서 호출', d: '떠 있는 스포이드가 남아 원하는 색으로 끌어다 놓으면 선택된다.' },
      { n: '길게 눌러 호출', d: 'Modify를 누른 채 다른 곳을 탭해 스포이드를 부른다.' },
      { n: '긴 누르기로 재지정', d: 'Modify에 다른 도구를 지정해 나만의 단축 버튼으로 쓸 수 있다.' }
    ],
    cautions: ['스포이드가 떠 있는 동안에는 그리기가 되지 않을 수 있다. 다시 그리려면 다른 도구를 누른다.'],
    related: ['ui-sidebar', 'colors-eyedropper'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }, { label: 'Handbook — Colors Interface', url: `${HB}/colors/colors-interface` }],
    screen: { panel: null, hl: ['modify', 'eyedropper'], notes: { modify: 'Modify 버튼', eyedropper: '떠 있는 Eyedropper(안내용 재현)' } }
  },
  {
    id: 'ui-undo', cat: 'basics', ko: 'Undo · Redo 와 250단계', en: 'Undo / Redo',
    path: ['캔버스 화면', '사이드바 화살표'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Sidebar 절과 Gestures 페이지에서 최대 250단계, 캔버스 상단 알림, 갤러리 복귀 시 Undo 해제를 확인했다.',
    purpose: '실수를 되돌리고 되돌린 것을 다시 실행한다.',
    easy: '사이드바의 위 화살표가 Undo, 아래 화살표가 Redo다. 두 손가락 탭으로도 Undo, 세 손가락 탭으로 Redo가 된다.',
    entry: ['사이드바 화살표 또는 캔버스 위 제스처를 사용한다.'],
    steps: ['위 화살표를 탭해 한 단계 취소한다.', '길게 누르면 연속으로 취소된다.', '아래 화살표로 취소한 동작을 되살린다.', '두 손가락 탭으로도 같은 동작을 할 수 있다.'],
    settings: [
      { n: 'Undo 한계', d: '최대 250단계까지 되돌릴 수 있다.' },
      { n: '상단 알림', d: '어떤 동작이 취소/재실행되었는지 화면 위에 알려 준다.' },
      { n: 'Rapid Undo Delay', d: '길게 눌러 연속 실행 취소가 시작되기까지의 지연(무지연~1.5초).' }
    ],
    cautions: ['갤러리로 돌아가거나 앱을 종료하면 Undo 상태가 모두 지워진다. 이는 저장과 같은 의미이므로 되돌릴 수 없게 된다.'],
    mistakes: ['작업 도중 갤러리로 나갔다가 돌아와서는 Undo를 기대하기 어렵다.'],
    related: ['g-2tap', 'g-3tap', 'prefs-gestures'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, hl: ['undo', 'redo'], notes: { undo: 'Undo', redo: 'Redo' } }
  },
  {
    id: 'ui-fullscreen', cat: 'gestures', ko: '전체 화면 모드', en: 'Full Screen Mode',
    path: ['캔버스 화면', '네 손가락 탭'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Hide Interface 절과 Gestures 페이지의 Four-finger Tap 항목을 확인했다.',
    purpose: '인터페이스를 숨겨 캔버스만 크게 본다.',
    easy: '네 손가락으로 화면을 한 번 탭하면 모든 아이콘이 사라지고, 다시 네 손가락으로 탭하면 돌아온다.',
    entry: ['캔버스에서 네 손가락을 화면에 대고 탭한다.'],
    steps: ['네 손가락으로 화면을 탭한다.', '인터페이스가 사라진 화면을 확인한다.', '돌아오려면 다시 네 손가락으로 탭하거나 왼쪽 위 전체 화면 표시를 탭한다.'],
    settings: [
      { n: 'Four-finger Tap', d: '전체 화면 모드 켜기/끄기.' },
      { n: 'Automatic Full Screen', d: 'Prefs → Gesture Controls에서 지연 시간을 두고 자동 진입하게 설정.' },
      { n: '전체 화면 표시', d: '왼쪽 위에 나타나는 표시를 탭해도 복귀.' }
    ],
    cautions: ['인터페이스가 숨겨진 상태에서도 제스처로 자주 쓰는 도구를 부를 수 있다.'],
    related: ['ui-layout', 'prefs-gestures'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: null, gesture: 'g4tap', hl: ['canvas'], notes: { canvas: '네 손가락 탭 → 인터페이스 숨김' } }
  },
  {
    id: 'ui-copypaste', cat: 'gestures', ko: '복사·붙여넣기 메뉴', en: 'Copy & Paste Menu',
    path: ['캔버스 화면', '세 손가락 아래로 쓸기'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Three-finger Swipe 항목에서 메뉴 버튼(Cut, Copy, Copy All, Duplicate, Cut & Paste, Paste)을 확인했다.',
    purpose: '잘라내기·복사·붙여넣기를 한 화면에서 처리한다.',
    easy: '화면을 세 손가락으로 아래로 쓸면 여섯 개 버튼이 담긴 작은 메뉴가 뜬다.',
    entry: ['캔버스를 세 손가락으로 아래로 쓸어 내린다.'],
    steps: ['세 손가락으로 아래로 스와이프한다.', '원하는 버튼(Cut, Copy, Copy All, Duplicate, Cut & Paste, Paste)을 탭한다.', 'Paste로 붙이면 새 레이어에 들어간다.'],
    settings: [
      { n: 'Cut', d: '레이어나 선택 영역을 잘라 클립보드로 보낸다.' },
      { n: 'Copy', d: '잘라내지 않고 복사한다.' },
      { n: 'Copy All', d: '보이는 모든 레이어를 합쳐 복사한다.' },
      { n: 'Duplicate', d: '레이어나 선택 영역을 바로 위 레이어로 복제한다.' },
      { n: 'Cut & Paste / Paste', d: '잘라서 바로 붙이거나 클립보드 내용을 붙인다.' }
    ],
    cautions: ['Copy와 Cut는 한 레이어에만 적용된다. 전체를 복사하려면 Copy All을 쓴다.'],
    related: ['layers-panel', 'prefs-gestures'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'g3swipe', hl: ['canvas'], notes: { canvas: '세 손가락 아래로 스와이프' } }
  },
  {
    id: 'ui-keyboard', cat: 'basics', ko: '키보드 단축키', en: 'Keyboard Shortcuts',
    path: ['외부 키보드'], status: 'verified',
    verifyNote: '5.4 Keyboard Shortcuts 페이지의 Procreate·Edit·Tools·View 탭 목록에서 자주 쓰는 항목만 옮겼다. Window 탭 항목은 제외했다.',
    purpose: '하드웨어 키보드를 연결했을 때 마우스·키보드로도 주요 작업을 실행한다.',
    easy: '⌘Z는 Undo, ⌘C·⌘V는 복사·붙여넣기, [ ]는 브러시 크기, S는 선택 도구, V는 변형 도구다.',
    entry: ['iPad에 키보드를 연결한 상태에서 사용한다.'],
    steps: ['⌘Z / ⇧⌘Z로 Undo와 Redo를 실행한다.', '[ 와 ] 로 브러시 크기를 5%씩 바꾼다.', 'S로 선택, V로 변형 도구를 연다.', 'B와 E로 Paint와 Erase 도구를 전환한다.'],
    settings: [
      { n: '⌘Z / ⇧⌘Z', d: 'Undo / Redo.' },
      { n: '⌘C · ⌘V · ⌘X · ⌘J', d: '복사·붙여넣기·잘라내기·레이어 복제.' },
      { n: '⌘D', d: '선택 해제.' },
      { n: '[ · ] · ⌘[ · ⌘] · ⇧[ · ⇧]', d: '브러시 크기 5% / 1% / 10% 조절.' },
      { n: 'B · E · S · V', d: 'Paint · Erase · Selections · Transform.' },
      { n: '⌘U · ⌘B', d: 'Hue/Saturation/Brightness · Color Balance 조정 진입.' },
      { n: 'L · C · Spacebar', d: 'Layers · Colors · QuickMenu 호출.' },
      { n: '⌘K', d: 'Actions 메뉴 열기.' },
      { n: '방향키', d: 'Transform 상태에서 1픽셀씩 이동.' }
    ],
    cautions: ['iPadOS 26 미만에서는 ⌘ 키를 누르고 있으면 단축키 목록이 표시된다.', 'Window 탭의 창 정렬 단축키는 Procreate 기능이 아닌 iPadOS 창 관리용이다.'],
    related: ['ui-topleft', 'g-quickmenu'],
    sources: [{ label: 'Handbook — Keyboard Shortcuts', url: `${HB}/interface-gestures/keyboard` }],
    screen: { panel: null, extra: 'keyboard', hl: [], notes: {} }
  },
  {
    id: 'ui-gallery-new', cat: 'canvas', ko: '갤러리에서 새 캔버스 만들기', en: 'Gallery — Create Canvas',
    path: ['갤러리', '새 캔버스'], status: 'partial',
    verifyNote: '갤러리 생성 화면의 세부 옵션(크기·DPI·색상 프로파일) 구성은 개별 문서 페이지를 확인하지 않아 일부만 확인 상태로 표시한다. Gallery → Create 페이지가 공식 근거다.',
    purpose: '그림을 시작할 캔버스를 만든다.',
    easy: '갤러리 오른쪽 위 <b>+</b>를 탭하면 새 캔버스가 만들어지고, 캔버스 크기·DPI·색상 프로파일을 지정할 수 있다.',
    entry: ['갤러리(작품 목록) 화면으로 이동한다.', '오른쪽 위 + 버튼을 탭한다.'],
    steps: ['+ 버튼을 탭해 새 캔버스를 만든다.', '필요하면 크기·DPI·색상 프로파일을 조정한다.', '화면 크기에 맞춘 기본 캔버스로 바로 시작할 수도 있다.'],
    settings: [
      { n: 'Canvas Size', d: '가로·세로 픽셀 크기.' },
      { n: 'DPI', d: '인쇄 해상도 기준값.' },
      { n: 'Color Profile', d: 'sRGB, Display P3 등 캔버스 색 공간.' }
    ],
    cautions: ['캔버스 크기와 색상 프로파일은 만든 뒤에도 일부 조정할 수 있지만, 처음에 고르는 것이 안전하다.', '파일 가져오기·내보내기는 이 안내서의 제외 범위다.'],
    related: ['canvas-crop', 'canvas-info'],
    sources: [{ label: 'Handbook — Gallery', url: `${HB}/gallery` }],
    screen: { panel: 'gallery', hl: ['gallery-plus'], notes: { 'gallery-plus': '새 캔버스 만들기' } }
  },
  {
    id: 'actions-menu', cat: 'basics', ko: 'Actions 메뉴 구조', en: 'Actions Menu',
    path: ['왼쪽 위', 'Actions (렌치)'], status: 'partial',
    verifyNote: 'Actions 메뉴 전체 탭 구성(Add·Canvas·Share·3D·Video·Prefs·Help)은 5.4 Actions 문서 기준으로 확인했다. 이 안내서는 제외 범위 항목을 안내하지 않는다.',
    purpose: '캔버스 설정, 환경 설정, 도움말 등 앱 전체 기능이 모인 메뉴다.',
    easy: '렌치 아이콘을 탭하면 탭이 가로로 나열된 메뉴가 열린다. 이 안내서에서는 <b>Canvas</b>와 <b>Prefs</b>를 주로 사용한다.',
    entry: ['왼쪽 위 렌치 아이콘을 탭한다.'],
    steps: ['Actions(렌치) 아이콘을 탭한다.', 'Canvas 탭에서 캔버스 관련 설정을 찾는다.', 'Prefs 탭에서 인터페이스와 제스처 설정을 찾는다.'],
    settings: [
      { n: 'Canvas', d: 'Crop and Resize, Canvas information, Flip, Drawing Guide 등.' },
      { n: 'Prefs', d: '인터페이스 모양, 커서, 압력과 손떨림 보정, Gesture Controls.' },
      { n: 'Help', d: 'Procreate 공식 도움말로 이동.' },
      { n: 'Add · Share · Video · 3D', d: '이 안내서의 제외 범위(이미지 삽입, 파일 내보내기, 애니메이션)에 해당해 다루지 않는다.' }
    ],
    cautions: ['Add 탭의 Insert 기능과 Share 탭의 내보내기 항목은 요청서 제외 범위이므로 이 안내서에서 설명하지 않는다.'],
    related: ['prefs-interface', 'canvas-crop', 'canvas-info'],
    sources: [{ label: 'Handbook — Actions', url: `${HB}/actions` }],
    screen: { panel: 'actions', hl: ['actions-canvas', 'actions-prefs'], notes: { 'actions-canvas': 'Canvas 탭', 'actions-prefs': 'Prefs 탭' } }
  },
  {
    id: 'ui-accessibility', cat: 'basics', ko: '단일 터치 제스처(손 기능 보조)', en: 'Accessibility — Single Touch Gestures',
    path: ['iPadOS 설정', 'Procreate'], status: 'partial',
    verifyNote: '5.4 Gestures 페이지의 Accessibility Gestures 절에서 동반 창의 버튼(Undo·Redo·Zoom·Move·Fit Canvas)과 활성화 경로를 확인했다. 실기기 화면은 확인하지 않았다.',
    purpose: '손 움직임이 제한된 사용자를 위해 두 손가락·세 손가락 제스처를 한 손가락 조작으로 바꾼다.',
    easy: 'iPad 설정에서 단일 터치 제스처 동반 창을 켜면 캔버스 위에 Undo·Redo·Zoom·Move·Fit Canvas 버튼이 항상 떠 있다.',
    entry: ['iPadOS 설정 → Procreate → Single Touch Gestures Companion을 켠다.'],
    steps: ['iPad 설정에서 동반 창을 켠다.', '캔버스 위에 뜬 창의 Undo·Redo 버튼을 한 손가락으로 탭한다.', 'Zoom 또는 Move를 탭해 그 기능을 활성화한 뒤 한 손가락으로 드래그한다.', 'Fit Canvas로 화면에 맞춘다.'],
    settings: [
      { n: 'Undo / Redo', d: '두 손가락·세 손가락 탭을 한 손가락 탭으로 대체.' },
      { n: 'Zoom', d: '켜면 파란 선이 생기고 한 손가락으로 확대·회전.' },
      { n: 'Move', d: '켜면 한 손가락 드래그로 캔버스 이동.' },
      { n: 'Fit Canvas', d: '한 손가락 탭으로 화면 맞춤.' }
    ],
    cautions: ['Zoom이나 Move를 켜면 손가락으로 그리기(Paint/Smudge/Erase)가 막힌다. 다시 쓰려면 버튼을 꺼야 한다.'],
    related: ['g-2tap', 'g-3tap', 'g-pinch'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, extra: 'accessibility', hl: [], notes: {} }
  },

  /* ---------------------------------------------------------------- 제스처 */
  {
    id: 'g-2tap', cat: 'gestures', ko: '두 손가락 탭 — 실행 취소', en: 'Two-finger Tap to Undo',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Two-finger Tap to Undo 절에서 탭·길게 누르기 동작과 250단계 한계를 확인했다.',
    purpose: '그리다 실수한 동작을 바로 되돌린다.',
    easy: '두 손가락을 화면에 살짝 댔다 떼면 한 단계 되돌아간다. 붙여서 해도 벌려서 해도 된다.',
    entry: ['캔버스 위에서 손가락 두 개로 탭한다.'],
    steps: ['두 손가락을 캔버스에 댔다가 뗀다.', '화면 위 알림으로 무엇이 취소되었는지 확인한다.', '여러 단계를 취소하려면 두 손가락을 길게 누른다.', '멈추려면 손을 뗀다.'],
    settings: [
      { n: '연속 취소', d: '두 손가락을 길게 누르면 rapid undo가 시작된다.' },
      { n: 'Rapid Undo Delay', d: 'Actions → Prefs에서 시작 지연을 조절.' }
    ],
    cautions: ['갤러리로 나가거나 앱을 종료하면 Undo 상태가 모두 지워진다.'],
    mistakes: ['선택 영역을 그리는 도중에도 같은 제스처로 선택 동작을 취소할 수 있다.'],
    related: ['g-3tap', 'ui-undo'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'g2tap', hl: ['canvas'], notes: { canvas: '두 손가락 탭 → Undo' } }
  },
  {
    id: 'g-3tap', cat: 'gestures', ko: '세 손가락 탭 — 다시 실행', en: 'Three-finger Tap to Redo',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Three-finger Tap to Redo 절을 확인했다.',
    purpose: '취소한 동작을 다시 살린다.',
    easy: '세 손가락으로 탭하면 방금 취소한 동작이 되살아난다.',
    entry: ['캔버스 위에서 손가락 세 개로 탭한다.'],
    steps: ['세 손가락을 댔다가 뗀다.', '여러 단계를 되살리려면 세 손가락을 길게 누른다.'],
    settings: [{ n: '연속 재실행', d: '세 손가락을 길게 누르면 빠르게 다시 실행된다.' }],
    cautions: ['Prefs → Gesture Controls의 Gesture Options에서 두 손가락 Undo와 세 손가락 Redo를 끌 수 있다.'],
    related: ['g-2tap', 'ui-undo'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'g3tap', hl: ['canvas'], notes: { canvas: '세 손가락 탭 → Redo' } }
  },
  {
    id: 'g-scrub-clear', cat: 'gestures', ko: '세 손가락 문지르기 — 레이어 지우기', en: 'Three-finger Scrub to Clear',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Three-finger Scrub to Clear 절을 확인했다.',
    purpose: '현재 레이어의 내용을 한 번에 지운다.',
    easy: '세 손가락을 좌우로 문지르듯 움직이면 레이어 내용이 지워진다.',
    entry: ['캔버스에서 세 손가락을 좌우로 문지른다.'],
    steps: ['세 손가락을 캔버스에 대고 좌우로 문지른다.', '레이어가 비워지는지 확인한다.', '실수했다면 두 손가락 탭으로 되돌린다.'],
    settings: [{ n: 'Clear Layer 제스처 설정', d: 'Actions → Prefs → Gesture Controls → Clear Layer에서 켜고 끄거나 지연을 조절.' }],
    cautions: ['레이어 이름·블렌드 모드·불투명도는 그대로 남는다.'],
    related: ['g-2tap', 'layers-panel'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'g3scrub', hl: ['canvas'], notes: { canvas: '세 손가락 좌우 문지르기 → Clear Layer' } }
  },
  {
    id: 'g-pinch', cat: 'gestures', ko: '핀치로 확대·축소, 비틀어 회전', en: 'Pinch to Zoom / Pinch-Twist to Rotate',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지의 Pinch to Zoom, Pinch-Twist to Rotate, Quick Pinch to Fit to Screen 절을 확인했다.',
    purpose: '세밀한 부분을 확대하거나 캔버스를 돌려 그리기 편한 각도로 맞춘다.',
    easy: '두 손가락을 벌리면 확대, 오므리면 축소. 핀치한 상태로 비틀면 캔버스가 회전한다. 빠르게 핀치하면 화면에 맞춰진다.',
    entry: ['캔버스에 손가락 두 개를 대고 움직인다.'],
    steps: ['두 손가락을 벌려 확대한다.', '핀치 상태에서 두 손가락을 비틀어 회전한다.', '빠르게 핀치했다 떼면 화면에 맞춰진다.', '이전 화면으로 돌리려면 빠른 핀치를 반대 방향으로 한다.'],
    settings: [
      { n: 'Quick Pinch', d: '빠른 핀치로 화면 맞춤. 손을 떼며 끝내야 잘 동작한다.' },
      { n: '회전 허용', d: 'Prefs → Gesture Controls의 Gesture Options에서 핀치 회전을 끌 수 있다.' }
    ],
    cautions: ['Transform 모드에서는 상자 밖을 핀치하면 캔버스가 확대·회전되고, 상자 안을 핀치하면 내용이 변형된다.'],
    related: ['g-quickpinch', 'transform-intro'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'gpinch', hl: ['canvas'], notes: { canvas: '두 손가락 벌리기/오므리기 → 확대/축소' } }
  },
  {
    id: 'g-quickpinch', cat: 'gestures', ko: '빠른 핀치 — 화면에 맞추기', en: 'Quick Pinch to Fit to Screen',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Quick Pinch to Fit to Screen 절을 확인했다.',
    purpose: '확대·회전된 캔버스를 한 번에 화면 크기로 맞춘다.',
    easy: '두 손가락을 빠르게 오므렸다 떼면 캔버스가 화면에 꽉 맞는다.',
    entry: ['캔버스에서 빠르게 핀치한다.'],
    steps: ['두 손가락을 빠르게 오므린다.', '손을 떼며 동작을 마무리한다.', '원래 보기를 되찾으려면 같은 동작을 반대 방향으로 한다.'],
    settings: [{ n: '되돌리기', d: '빠른 핀치를 반대 방향으로 하면 이전 보기로 돌아간다.' }],
    cautions: ['너무 느리면 일반 핀치로 처리되어 화면 맞춤이 되지 않는다.'],
    related: ['g-pinch'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'gpinch', hl: ['canvas'], notes: { canvas: '빠른 핀치 → 화면 맞춤' } }
  },
  {
    id: 'g-quickmenu', cat: 'gestures', ko: 'QuickMenu', en: 'QuickMenu',
    path: ['Actions', 'Prefs', 'Gesture Controls', 'QuickMenu'], status: 'verified',
    verifyNote: '5.4 QuickMenu 페이지에서 6개 방사형 버튼, 기본 6개 동작, Set Action 59개 목록, 프로필 무제한 생성을 확인했다.',
    purpose: '자주 쓰는 기능을 방사형 메뉴로 불러 빠르게 실행한다.',
    easy: 'Apple Pencil을 쓰면 한 손가락 탭으로 QuickMenu를 띄울 수 있다. 버튼 6개를 원하는 기능으로 바꿔 둔다.',
    entry: ['Actions → Prefs → Gesture Controls → QuickMenu에서 단축을 켠다.'],
    steps: ['Gesture Controls에서 QuickMenu 단축을 켠다.', '캔버스에서 지정한 손가락 탭(또는 터치-드래그)으로 메뉴를 부른다.', '버튼을 길게 눌러 Set Action 목록에서 원하는 동작을 고른다.', '프로필을 만들어 메뉴 구성을 여러 벌 쓸 수 있다.'],
    settings: [
      { n: '기본 버튼 6개', d: 'New Layer, Flip Horizontally, Copy, Merge Down, Clear Layer, Flip Vertically.' },
      { n: '호출 방식', d: '탭하면 메뉴가 열린 채로 남고, 터치-드래그하면 손을 떼며 바로 선택한다.' },
      { n: 'Set Action', d: 'Update·Type·Undo·Reference·Solo Visibility 등 59개 동작 중에서 지정.' },
      { n: '프로필', d: '무제한으로 만들어 이름을 두 번 탭해 바꿀 수 있다.' }
    ],
    cautions: ['같은 단축을 두 기능에 동시에 지정할 수 없다.', 'Apple Pencil Pro의 squeeze로 호출할 수도 있다.'],
    related: ['prefs-gestures', 'ui-topleft'],
    sources: [{ label: 'Handbook — QuickMenu', url: `${HB}/interface-gestures/quickmenu` }],
    screen: { panel: 'quickmenu', hl: ['qm-1', 'qm-2', 'qm-3'], notes: { 'qm-1': 'New Layer', 'qm-2': 'Flip Horizontally', 'qm-3': 'Copy' } }
  },
  {
    id: 'prefs-gestures', cat: 'gestures', ko: 'Gesture Controls — 제스처 설정', en: 'Gesture Controls',
    path: ['Actions', 'Prefs', 'Gesture Controls'], status: 'verified',
    verifyNote: '5.4 Preferences 페이지 Gesture Controls 절에서 8개 하위 묶음과 Gesture Options 항목을 확인했다.',
    purpose: '제스처와 손가락 단축을 켜고 끄거나 다른 조합으로 바꾼다.',
    easy: 'Actions → Prefs → Gesture Controls를 열면 기능별로 켜고 끄는 스위치가 있고, 길게 누르는 단축은 지연 시간 슬라이더가 함께 나온다.',
    entry: ['Actions(렌치) → Prefs → Gesture Controls를 탭한다.'],
    steps: ['Gesture Controls를 연다.', '필요 없는 단축은 끄고, 원하는 기능에 단축을 지정한다.', '탭-홀드 단축은 지연 슬라이더로 조절한다.'],
    settings: [
      { n: 'Painting Gestures', d: 'Smudge, Erase, Drawing Assist 등의 단축.' },
      { n: 'Advanced Feature Gestures', d: 'Eyedropper, QuickShape, QuickMenu 단축.' },
      { n: 'Full-Screen Gestures', d: '전체 화면 토글과 자동 진입 지연.' },
      { n: 'Layer Content Gestures', d: 'Clear Layer, Copy Paste menu, Layer Select.' },
      { n: 'Hover', d: 'Apple Pencil 호버 추가 제스처.' },
      { n: 'Gesture Options', d: '두 손가락 Undo·세 손가락 Redo 끄기, 핀치 회전 허용, 3D에 손가락 그리기, Liquify 바퀴 굴리기 등.' }
    ],
    cautions: ['같은 단축을 두 기능에 지정하면 충돌 표시가 나타나고, 한쪽만 실행된다.'],
    related: ['g-quickmenu', 'prefs-interface'],
    sources: [{ label: 'Handbook — Preferences', url: `${HB}/actions/actions-preferences` }],
    screen: { panel: 'prefs', hl: ['prefs-gesture'], notes: { 'prefs-gesture': 'Gesture Controls' } }
  },
  {
    id: 'g-hover', cat: 'gestures', ko: '호버 제스처(Apple Pencil)', en: 'Hover Gestures',
    path: ['Actions', 'Gesture Controls', 'Hover'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Hover Gestures 절에서 호버 핀치·슬라이드와 필요 기기 조건을 확인했다.',
    purpose: 'Apple Pencil을 화면에 대지 않고 띄운 상태에서 브러시 크기·불투명도를 바꾼다.',
    easy: '펜을 띄운 채 핀치하면 브러시 크기가, 좌우로 슬라이드하면 불투명도가 바뀐다.',
    entry: ['Actions → Gesture Controls → Hover를 켠다.'],
    steps: ['Hover 제스처를 켠다.', 'Apple Pencil을 화면 위에 띄운다.', '핀치로 크기를, 좌우 슬라이드로 불투명도를 조절한다.'],
    settings: [
      { n: '핀치', d: '오므리면 브러시가 작아지고 벌리면 커진다.' },
      { n: '슬라이드', d: '왼쪽·오른쪽 또는 아래·위로 움직여 불투명도를 바꾼다.' }
    ],
    cautions: ['iPadOS 16.1 이상, iPad Pro 12.9(6세대) 또는 11(4세대), Apple Pencil 2세대가 필요하다.'],
    related: ['ui-sidebar', 'gslider-id'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'ghoverpinch', hl: ['canvas'], notes: { canvas: '펜을 띄운 채 핀치 → 브러시 크기' } }
  },
  {
    id: 'g-layer-gestures', cat: 'gestures', ko: '레이어 패널 제스처 모음', en: 'Layer Gestures',
    path: ['레이어 패널'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Layer Gestures 절의 6개 항목을 확인했다.',
    purpose: '레이어 패널에서 탭·스와이프·핀치로 빠르게 레이어를 다룬다.',
    easy: '탭은 선택, 오른쪽 스와이프는 보조 선택, 두 손가락 오른쪽 스와이프는 Alpha Lock, 두 손가락 길게 누르기는 내용 선택, 두 손가락 탭은 불투명도, 핀치는 병합이다.',
    entry: ['레이어 패널을 연다.'],
    steps: ['레이어를 탭해 주 레이어로 선택한다.', '한 손가락으로 오른쪽 스와이프하면 보조 레이어로 추가된다.', '두 손가락으로 오른쪽 스와이프하면 Alpha Lock이 켜진다.', '두 손가락으로 길게 누르면 레이어 내용이 선택된다.', '두 손가락 탭으로 불투명도 조절 바를 띄운다.', '두 레이어를 핀치하면 병합된다.'],
    settings: [{ n: 'Primary / Secondary', d: '주 레이어는 한 번에 하나(크게 그려지는 레이어), 보조 레이어는 여러 개 선택 가능.' }],
    cautions: ['보조 레이어에 그려지지는 않는다. 그리기는 항상 주 레이어에만 된다.', '핀치 병합은 사이에 있는 레이어도 함께 합쳐진다.'],
    related: ['layers-panel', 'masks-alpha', 'layers-select'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: 'layers', hl: ['row', 'row-vis'], notes: { row: '탭=주 레이어 / 오른쪽 스와이프=보조 레이어', 'row-vis': '길게 누르기=Solo visibility' } }
  },

  /* ---------------------------------------------------------------- 캔버스 */
  {
    id: 'canvas-crop', cat: 'canvas', ko: 'Crop and Resize — 캔버스 자르기와 크기 조정', en: 'Crop and Resize',
    path: ['Actions', 'Canvas', 'Crop and Resize'], status: 'partial',
    verifyNote: 'Actions → Canvas에 Crop and Resize 항목이 있는 것은 공식 Actions 문서에서 확인했고, 내부 옵션 명칭은 세부 페이지를 확인하지 않아 일부 확인으로 표시한다.',
    purpose: '캔버스의 잘라낼 영역과 최종 크기를 정한다.',
    easy: 'Actions → Canvas → Crop and Resize를 열면 테두리 상자가 생기고, 모서리를 끌어 자를 영역을 정한 뒤 Done을 탭한다.',
    entry: ['Actions(렌치) → Canvas → Crop and Resize를 탭한다.'],
    steps: ['Crop and Resize를 연다.', '파란 테두리 상자의 모서리·변을 드래그해 영역을 정한다.', 'Rotate·Flip 등 방향 버튼으로 방향을 맞춘다.', 'Done을 탭해 적용한다.'],
    settings: [
      { n: 'Crop', d: '테두리 밖을 잘라낸다.' },
      { n: 'Canvas Size', d: '캔버스 자체의 크기를 바꾼다.' },
      { n: 'Straighten / Rotate', d: '기울어진 캔버스를 바로 세우거나 90도씩 회전.' }
    ],
    cautions: ['잘라낸 부분은 되돌리기(Undo) 외에는 복구하기 어렵다. 필요하면 먼저 복제 레이어를 만들어 둔다.'],
    related: ['canvas-info', 'canvas-flip'],
    sources: [{ label: 'Handbook — Actions', url: `${HB}/actions` }],
    screen: { panel: 'actions', hl: ['actions-canvas', 'canvas-crop'], notes: { 'actions-canvas': 'Canvas 탭', 'canvas-crop': 'Crop and Resize' } }
  },
  {
    id: 'canvas-info', cat: 'canvas', ko: 'Canvas information — 캔버스 정보', en: 'Canvas Information',
    path: ['Actions', 'Canvas', 'Canvas information'], status: 'partial',
    verifyNote: 'Actions → Canvas의 Canvas information 항목 존재는 확인했고, 표시되는 세부 지표 구성은 개별 페이지를 확인하지 않아 일부 확인으로 표시한다.',
    purpose: '캔버스 크기와 사용 중인 레이어 수 등 현재 작업 상태를 확인한다.',
    easy: 'Actions → Canvas → Canvas information에서 캔버스 크기, 레이어 수, 메모리 사용량 등을 볼 수 있다.',
    entry: ['Actions → Canvas → Canvas information을 탭한다.'],
    steps: ['Canvas information을 연다.', '캔버스 크기와 레이어 수 등 지표를 확인한다.', 'Tap to dismiss로 닫는다.'],
    settings: [{ n: 'Canvas 정보', d: '크기·해상도 등 캔버스 기본 정보.' }, { n: 'Layer 정보', d: '현재 사용 중인 레이어 수.' }],
    cautions: ['레이어 수가 한계에 가까우면 병합을 고려한다.'],
    related: ['canvas-crop', 'layers-create'],
    sources: [{ label: 'Handbook — Actions', url: `${HB}/actions` }],
    screen: { panel: 'actions', hl: ['actions-canvas', 'canvas-info'], notes: { 'actions-canvas': 'Canvas 탭', 'canvas-info': 'Canvas information' } }
  },
  {
    id: 'canvas-flip', cat: 'canvas', ko: '캔버스 좌우·상하 반전', en: 'Flip Canvas',
    path: ['Actions', 'Canvas', 'Flip Canvas'], status: 'partial',
    verifyNote: 'Flip Canvas 항목은 Actions 문서 계열에서 확인했으나 개별 페이지 문구를 대조하지 않아 일부 확인으로 표시한다.',
    purpose: '그림 전체를 좌우 또는 상하로 뒤집어 균형을 점검한다.',
    easy: 'Actions → Canvas에서 Flip Canvas horizontally를 실행하면 그림 전체가 좌우 반전된다.',
    entry: ['Actions → Canvas → Flip Canvas를 탭한다.'],
    steps: ['Flip horizontally를 실행해 좌우를 뒤집는다.', '뒤집힌 화면으로 형태의 어색한 부분을 점검한다.', '다시 실행하면 원래대로 돌아온다.'],
    settings: [{ n: 'Flip horizontally', d: '캔버스 전체를 좌우 반전.' }, { n: 'Flip vertically', d: '캔버스 전체를 상하 반전.' }],
    cautions: ['QuickMenu에 Flip Horizontally·Vertically를 버튼으로 지정해 두면 빠르다.'],
    related: ['g-quickmenu', 'transform-flip'],
    sources: [{ label: 'Handbook — Actions', url: `${HB}/actions` }],
    screen: { panel: 'actions', hl: ['actions-canvas', 'canvas-flip'], notes: { 'actions-canvas': 'Canvas 탭', 'canvas-flip': 'Flip Canvas' } }
  },

  /* ---------------------------------------------------------------- 드로잉 가이드 */
  {
    id: 'guides-create', cat: 'guides', ko: '드로잉 가이드 화면', en: 'Drawing Guides — Edit Drawing Guide',
    path: ['Actions', 'Canvas', 'Edit Drawing Guide'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지에서 Actions → Canvas → Edit Drawing Guide 경로와 색·불투명도·두께·크기 슬라이더, Drawing Assist 토글을 확인했다.',
    purpose: '가이드의 종류와 선의 색·굵기·밀도를 정한다.',
    easy: 'Actions → Canvas에서 Drawing Guide 스위치를 켜면 가이드가 생기고, Edit Drawing Guide를 탭하면 가이드 화면이 열린다. 아래 버튼으로 종류를 고르고 위 슬라이더로 모양을 바꾼다.',
    entry: ['Actions → Canvas → Drawing Guide 스위치를 켠다.', 'Edit Drawing Guide를 탭한다.'],
    steps: ['Drawing Guide 스위치를 켠다.', 'Edit Drawing Guide를 열어 화면 아래에서 2D Grid·Isometric·Perspective·Symmetry 중 하나를 고른다.', '선의 색·불투명도·두께와 격자 크기를 슬라이더로 조절한다.', 'Done을 탭해 적용한다.'],
    settings: [
      { n: 'Guide 종류', d: '2D Grid, Isometric, Perspective, Symmetry 네 가지.' },
      { n: '색', d: '가이드 선의 색.' },
      { n: 'Opacity', d: '가이드 선의 불투명도.' },
      { n: 'Thickness', d: '가이드 선의 두께.' },
      { n: 'Grid Size', d: '2D·Isometric 격자 크기. 숫자를 탭해 정확한 값을 입력할 수 있다.' },
      { n: 'Drawing Assist', d: '가이드 화면에서도 켜고 끌 수 있다.' }
    ],
    cautions: ['처음 쓰는 캔버스는 2D Grid가 기본으로 켜진다. 이전에 쓴 캔버스는 그때 설정을 기억한다.'],
    related: ['guides-2d', 'guides-isometric', 'guides-perspective', 'guides-symmetry'],
    sources: [{ label: 'Handbook — Drawing Guides', url: `${HB}/guides/guide-create` }],
    screen: { panel: 'guides', hl: ['guide-types', 'guide-opacity', 'guide-size', 'guide-assist'], notes: { 'guide-types': '가이드 종류 4종', 'guide-opacity': 'Opacity', 'guide-size': 'Grid Size', 'guide-assist': 'Drawing Assist' } }
  },
  {
    id: 'guides-2d', cat: 'guides', ko: '2D Grid', en: '2D Grid Guide',
    path: ['Drawing Guides', '2D Grid'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지와 5.4 Guides 2D 페이지를 통해 격자 방식 가이드임을 확인했다.',
    purpose: '정사각형 격자 위에서 평면 도형과 비율을 잡는다.',
    easy: '모눈종이처럼 사각 격자가 깔린다. 격자 크기만 바꿔 쓰면 된다.',
    entry: ['Actions → Canvas → Edit Drawing Guide → 2D Grid를 탭한다.'],
    steps: ['2D Grid를 고른다.', 'Grid Size 슬라이더나 숫자 입력으로 격자 크기를 정한다.', 'Thickness와 Opacity로 보기 편하게 조정한다.', 'Drawing Assist를 켜면 선이 가이드에 붙는다.'],
    settings: [{ n: 'Grid Size', d: '격자 한 칸의 크기.' }, { n: 'Thickness / Opacity', d: '선의 두께와 진하기.' }],
    cautions: ['Drawing Assist를 켜면 자유로운 곡선이 격자 방향으로 붙어 그려진다.'],
    related: ['guides-create', 'guides-assist'],
    sources: [{ label: 'Handbook — Drawing Guides', url: `${HB}/guides/guide-create` }],
    screen: { panel: 'guides', hl: ['guide-type-2d', 'guide-size'], notes: { 'guide-type-2d': '2D Grid', 'guide-size': 'Grid Size' } }
  },
  {
    id: 'guides-isometric', cat: 'guides', ko: 'Isometric', en: 'Isometric Guide',
    path: ['Drawing Guides', 'Isometric'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지에서 Isometric이 삼각 격자 기반 3D 도형용 가이드임을 확인했다.',
    purpose: '원근 왜곡 없이 입체 도형을 그리기 위한 삼각 격자 가이드를 만든다.',
    easy: '삼각형 격자가 깔리고, Drawing Assist를 켜면 선이 격자 방향으로 붙어 입체 도형이 반듯해진다.',
    entry: ['Edit Drawing Guide → Isometric을 탭한다.'],
    steps: ['Isometric을 고른다.', 'Grid Size로 격자 크기를 정한다.', 'Drawing Assist를 켠다.', '격자 방향으로 선을 그어 입체 상자를 만든다.'],
    settings: [{ n: 'Grid Size', d: '삼각 격자 크기.' }, { n: 'Drawing Assist', d: '선을 격자 방향으로 스냅.' }],
    cautions: ['아이소메트릭은 기술 일러스트에 적합하지만, 원근감이 있는 배경에는 Perspective를 쓴다.'],
    related: ['guides-perspective', 'guides-assist'],
    sources: [{ label: 'Handbook — Drawing Guides', url: `${HB}/guides/guide-create` }],
    screen: { panel: 'guides', hl: ['guide-type-iso'], notes: { 'guide-type-iso': 'Isometric' } }
  },
  {
    id: 'guides-perspective', cat: 'guides', ko: 'Perspective — 1·2·3점 투시', en: 'Perspective Guide',
    path: ['Drawing Guides', 'Perspective'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지에서 Perspective가 소실점 기반 1·2·3점 투시 가이드임을 확인했다.',
    purpose: '소실점을 기준으로 원근이 있는 배경과 건물을 그린다.',
    easy: '화면에 소실점이 생기고, 그 점으로 선이 모이도록 그려진다. 소실점 개수를 조절해 1점·2점·3점 투시를 만든다.',
    entry: ['Edit Drawing Guide → Perspective를 탭한다.'],
    steps: ['Perspective를 고른다.', '소실점 개수와 위치를 조절한다.', 'Drawing Assist를 켜고 소실점 방향으로 선을 긋는다.'],
    settings: [{ n: '소실점', d: '1점·2점·3점 투시. 드래그해 위치를 옮긴다.' }, { n: 'Drawing Assist', d: '선을 소실점 방향으로 스냅.' }],
    cautions: ['소실점을 화면 밖으로 옮기면 선이 완만해진다.'],
    related: ['guides-assist', 'transform-distort'],
    sources: [{ label: 'Handbook — Drawing Guides', url: `${HB}/guides/guide-create` }],
    screen: { panel: 'guides', hl: ['guide-type-persp'], notes: { 'guide-type-persp': 'Perspective' } }
  },
  {
    id: 'guides-symmetry', cat: 'guides', ko: 'Symmetry — 대칭 가이드', en: 'Symmetry Guide',
    path: ['Drawing Guides', 'Symmetry'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지에서 Symmetry가 가로·세로·사분면·방사형 대칭을 지원하고 Drawing Assist와 함께 동작한다고 확인했다.',
    purpose: '한쪽을 그리면 반대쪽이 함께 그려지게 해 좌우 대칭·타일·만화경 패턴을 만든다.',
    easy: '대칭 가이드를 켜고 Drawing Assist를 켜면, 한쪽에 그린 선이 반대쪽에도 나타난다.',
    entry: ['Edit Drawing Guide → Symmetry를 탭한다.'],
    steps: ['Symmetry를 고른다.', '가로·세로·사분면·방사형 중 방식을 고른다.', '방사형은 대칭 축 개수를 정한다.', 'Drawing Assist를 켜고 한쪽을 그린다.'],
    settings: [{ n: '대칭 방식', d: '가로, 세로, 사분면, 방사형.' }, { n: '방사형 개수', d: '축이 몇 개로 나뉠지 정한다.' }],
    cautions: ['대칭은 Drawing Assist가 켜져 있어야 실제로 반영된다. 가이드만 켜면 선만 보인다.'],
    related: ['guides-assist', 'guides-rotational'],
    sources: [{ label: 'Handbook — Drawing Guides', url: `${HB}/guides/guide-create` }],
    screen: { panel: 'guides', hl: ['guide-type-sym'], notes: { 'guide-type-sym': 'Symmetry' } }
  },
  {
    id: 'guides-assist', cat: 'guides', ko: 'Drawing Assist — 그리기 보조', en: 'Drawing Assist',
    path: ['Drawing Guides', 'Drawing Assist'], status: 'verified',
    verifyNote: '5.4 Drawing Guides Create 페이지와 Layers Options 문서의 Drawing Assist 항목에서 켜는 위치 두 곳을 확인했다.',
    purpose: '가이드에 맞춰 선을 자동으로 정렬하거나 대칭으로 반사한다.',
    easy: 'Drawing Assist를 켜면 선이 가이드를 따라가거나 반대쪽에 함께 그려진다. Layers 패널의 레이어 옵션에서도 켤 수 있다.',
    entry: ['Drawing Guide 화면의 Drawing Assist 버튼 또는 레이어 옵션의 Drawing Assist.'],
    steps: ['Drawing Guide를 켠다.', 'Drawing Assist를 켠다.', '가이드를 따라 선을 긋는다.', '끄려면 같은 버튼을 다시 탭한다.'],
    settings: [{ n: 'Drawing Assist', d: '가이드에 스냅·대칭 반영을 하는 레이어 단위 토글.' }],
    cautions: ['Drawing Assist는 레이어별로 켜진다. 다른 레이어에서는 꺼져 있을 수 있다.'],
    related: ['guides-create', 'layers-options'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'guides', hl: ['guide-assist'], notes: { 'guide-assist': 'Drawing Assist 토글' } }
  },
  {
    id: 'guides-quickshape', cat: 'guides', ko: 'QuickShape — 그린 도형을 정확하게', en: 'QuickShape',
    path: ['드로잉 보조', '그리고 손가락 유지'], status: 'status-fix', 
    purpose: '손으로 그린 선이나 도형을 정확한 형태로 스냅한다.',
    easy: '선이나 도형을 그린 뒤 손을 떼지 않고 잠깐 멈추면 정확한 직선·원·다각형으로 바뀐다.',
    entry: ['캔버스에서 선을 그리고 손을 떼지 않은 채 멈춘다.'],
    steps: ['직선이나 도형을 그린다.', '손을 떼지 않고 잠시 멈춘다.', '형태가 스냅되면, 계속 유지한 채 다른 손가락으로 한 번 탭하면 완벽한 형태가 된다.', '손을 떼면 그 형태로 확정된다.'],
    settings: [{ n: '스냅 유지', d: '손을 떼기 전까지 미리보기로 보인다.' }, { n: 'QuickMenu', d: 'QuickShape와 QuickShape stroke를 QuickMenu 버튼으로 지정할 수 있다.' }],
    cautions: ['Prefs → Gesture Controls에서 QuickShape 단축을 켜고 끌 수 있다.'],
    related: ['g-drawhold', 'guides-create'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'gdrawhold', hl: ['canvas'], notes: { canvas: '그리고 멈추기 → 도형 스냅' } }
  }
];
