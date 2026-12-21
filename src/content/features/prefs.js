/* 기능 데이터 — Actions · Prefs (환경 설정) 와 슬라이더 정밀 조작
   출처: Procreate for iPad 공식 핸드북 5.4 Actions / Preferences */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  {
    id: 'prefs-interface', cat: 'prefs', ko: 'Prefs — 인터페이스 모양 설정', en: 'Preferences — Interface',
    path: ['Actions', 'Prefs'], status: 'verified',
    verifyNote: '5.4 Preferences 페이지에서 Dark/Light Mode, Right-hand interface, Brush scaling, Project Canvas, Brush Cursor, Advanced cursor, Brush storage, Rapid Undo delay, Selection mask visibility, 사이트바 표시 토글을 확인했다.',
    purpose: '화면 모양과 조작 편의를 내 사용 방식에 맞게 바꾼다.',
    easy: 'Actions → Prefs에서 어두운/밝은 화면, 사이드바 좌우, 커서 표시, 손떨림 보정 등을 켜고 끄거나 조절한다.',
    entry: ['Actions(렌치) → Prefs를 탭한다.'],
    steps: ['Actions → Prefs를 연다.', '바꿀 항목을 찾아 스위치를 켜거나 슬라이더를 조절한다.', '캔버스로 돌아가 결과를 확인한다.'],
    settings: [
      { n: 'Dark Mode / Light Interface', d: '어두운 화면(기본)과 밝은 환경용 고대비 화면 전환.' },
      { n: 'Right-hand interface', d: '사이드바를 오른쪽으로 옮긴다.' },
      { n: 'Brush scaling', d: '캔버스 기준 또는 화면 기준으로 브러시 크기 확대 방식을 정한다.' },
      { n: 'Brush cursor', d: '터치할 때 브러시 외곽선을 표시.' },
      { n: 'Advanced cursor settings', d: '커서 표시 시점과 외곽선 스타일.' },
      { n: 'Brush storage', d: '브러시를 iCloud Drive에 두거나 기기에 저장(All brushes / New brushes only).' },
      { n: 'Rapid Undo delay', d: '길게 눌러 연속 취소가 시작되기까지의 지연(무지연~1.5초).' },
      { n: 'Selection mask visibility', d: '선택 영역 바깥을 어둡게 보여 주는 정도.' },
      { n: '사이드바 표시', d: '크기·불투명도 사이드바를 숨기거나 다시 보이게 한다.' }
    ],
    cautions: ['브러시 저장 위치를 iCloud로 바꾸면 기기 간 동기화되지만, 오프라인에서는 접근이 제한될 수 있다.'],
    related: ['prefs-cursor', 'prefs-pressure', 'prefs-gestures'],
    sources: [{ label: 'Handbook — Preferences', url: `${HB}/actions/actions-preferences` }],
    screen: { panel: 'prefs', hl: ['prefs-interface'], notes: { 'prefs-interface': 'Interface Appearance 설정' } }
  },
  {
    id: 'prefs-cursor', cat: 'prefs', ko: 'Advanced cursor — 커서 표시와 외곽선', en: 'Advanced Cursor Settings',
    path: ['Actions', 'Prefs', 'Brush cursor'], status: 'verified',
    verifyNote: '5.4 Preferences 페이지의 Advanced cursor settings에서 Brush cursor visibility(Show while hovering / while painting / both)와 Brush outline style(High contrast / Active color / Per brush)을 확인했다.',
    purpose: '브러시 커서가 언제, 어떤 모양으로 보일지 정한다.',
    easy: '커서 표시 시점을 호버 중·그리는 중·둘 다 중에서 고르고, 외곽선 스타일을 고른다.',
    entry: ['Actions → Prefs → Brush cursor → Advanced cursor settings.'],
    steps: ['Prefs에서 Brush cursor를 켠다.', 'Advanced cursor settings를 연다.', '표시 시점과 외곽선 스타일을 고른다.'],
    settings: [
      { n: 'Brush cursor visibility', d: 'Show while hovering, Show while painting, Show both.' },
      { n: 'Brush outline style', d: 'High contrast, Active color, Per brush.' }
    ],
    cautions: ['Per brush를 고르면 Brush Studio의 Cursor Outline 설정이 적용된다. 다른 스타일을 고르면 Brush Studio 설정은 무시된다.'],
    related: ['bs-applepencil', 'prefs-interface'],
    sources: [{ label: 'Handbook — Preferences', url: `${HB}/actions/actions-preferences` }],
    screen: { panel: 'prefs', hl: ['prefs-cursor'], notes: { 'prefs-cursor': 'Advanced cursor settings' } }
  },
  {
    id: 'prefs-pressure', cat: 'prefs', ko: 'Pressure and Smoothing — 압력 곡선과 손떨림 보정', en: 'Pressure and Smoothing',
    path: ['Actions', 'Prefs', 'Pressure and Smoothing'], status: 'verified',
    verifyNote: '5.4 Preferences 페이지 Pressure and Smoothing 절에서 전역 Stabilization·Motion Filtering 설정과 App Pressure Sensitivity 곡선(최대 6개 핸들, Reset / Reset all)을 확인했다.',
    purpose: '펜 압력의 반응 곡선과 선의 매끄러움을 전역으로 조정한다.',
    easy: '압력 곡선 그래프의 점을 끌어 약한 압력에서 더 진하게 나오도록 바꿀 수 있고, 손떨림 보정은 전역으로 켤 수 있다.',
    entry: ['Actions → Prefs → Pressure and Smoothing.'],
    steps: ['Pressure and Smoothing을 연다.', '압력 곡선의 핸들을 끌어 반응을 조절한다.', 'Stabilization·Motion Filtering으로 선을 매끄럽게 한다.', 'Reset 또는 Reset all로 되돌린다.'],
    settings: [
      { n: 'App Pressure Sensitivity', d: '압력 곡선 그래프. 핸들을 최대 6개까지 두고 조절.' },
      { n: 'Stabilization', d: '전역 손떨림 보정.' },
      { n: 'Motion Filtering', d: '움직임을 부드럽게 필터링.' },
      { n: 'Reset / Reset all', d: '곡선을 초기 상태로 되돌린다.' }
    ],
    cautions: ['브러시별 압력 설정은 Brush Studio에 있지만, 전역 설정은 그 위에 다시 적용된다.'],
    related: ['bs-stabilization', 'bs-applepencil'],
    sources: [{ label: 'Handbook — Preferences', url: `${HB}/actions/actions-preferences` }],
    screen: { panel: 'prefs', hl: ['prefs-pressure'], notes: { 'prefs-pressure': 'Pressure and Smoothing' } }
  },
  {
    id: 'prefs-project', cat: 'prefs', ko: 'Project Canvas — 두 번째 화면에 캔버스만 표시', en: 'Project Canvas',
    path: ['Actions', 'Prefs', 'Project Canvas'], status: 'verified',
    verifyNote: '5.4 Interface 페이지 Project Canvas 절과 Preferences 페이지에서 케이블·AirPlay로 두 번째 화면에 캔버스만 표시하는 기능을 확인했다.',
    purpose: '외부 모니터나 두 번째 화면에 그림만 크게 보여 준다.',
    easy: 'Actions → Prefs → Project Canvas를 켜면 연결된 두 번째 화면에 인터페이스 없이 캔버스만 나온다.',
    entry: ['두 번째 화면을 케이블이나 AirPlay로 연결한다.', 'Actions → Prefs → Project Canvas를 켠다.'],
    steps: ['두 번째 화면을 연결한다.', 'Project Canvas를 켠다.', '두 번째 화면에서 캔버스만 크게 표시되는지 확인한다.'],
    settings: [{ n: 'Project Canvas', d: '인터페이스·확대 없이 캔버스만 표시.' }],
    cautions: ['두 번째 화면이 연결되어 있지 않으면 동작하지 않는다.'],
    related: ['prefs-interface', 'ui-fullscreen'],
    sources: [{ label: 'Handbook — Interface', url: `${HB}/interface-gestures/interface` }],
    screen: { panel: 'prefs', hl: ['prefs-project'], notes: { 'prefs-project': 'Project Canvas' } }
  },
  {
    id: 'g-slider', cat: 'gestures', ko: '슬라이더 정밀 조절', en: 'Precise Slider Control',
    path: ['사이드바 슬라이더', '손가락 밟기'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Precise Slider Control 절에서 슬라이더를 잡고 손가락을 떼어 상하로 움직여 더 세밀하게 조절한다고 확인했다.',
    purpose: '브러시 크기·불투명도를 1단위처럼 아주 세밀하게 바꾼다.',
    easy: '슬라이더를 잡은 채 손가락을 옆으로 떼어낸 다음 위아래로 움직이면 아주 조금씩 변한다.',
    entry: ['사이드바 슬라이더를 잡는다.'],
    steps: ['슬라이더를 손가락으로 잡는다.', '누른 채 손가락을 슬라이더에서 옆으로 뗀다.', '그 상태에서 위아래로 움직여 미세 조정한다.'],
    settings: [{ n: '거리와 정밀도', d: '슬라이더에서 손가락이 멀어질수록 조절 단위가 작아진다.' }],
    cautions: ['손가락을 너무 멀리 옮기면 화면 밖으로 나갈 수 있다.'],
    related: ['ui-sidebar', 'g-hover'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'gslider', hl: ['size', 'opacity'], notes: { size: '크기 슬라이더: 잡고 옆으로 뗀 뒤 상하로', opacity: '불투명도 슬라이더' } }
  },
  {
    id: 'g-drawhold', cat: 'gestures', ko: '그리고 손가락 유지 — QuickShape', en: 'Draw and Hold for QuickShape',
    path: ['캔버스 위 제스처'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Draw and Hold for QuickShape 절에서 그린 뒤 손을 유지하면 도형으로 스냅되고, 유지한 채 다른 손가락으로 탭하면 완벽한 형태가 된다고 확인했다.',
    purpose: '손으로 그린 선을 정확한 도형으로 바꾼다.',
    easy: '선을 그린 뒤 손을 떼지 않고 잠깐 멈추면 직선·원·다각형으로 바뀐다.',
    entry: ['캔버스에 선이나 도형을 그린다.'],
    steps: ['선을 그린다.', '손을 떼지 않고 잠시 멈춘다.', '형태가 스냅되면 다른 손가락으로 한 번 탭해 완벽한 형태로 만든다.', '손을 떼어 확정한다.'],
    settings: [{ n: '유지 시간', d: '손을 잡고 있는 시간이 길수록 더 정확한 형태로 스냅된다.' }],
    cautions: ['Prefs → Gesture Controls에서 QuickShape 단축을 꺼 두면 동작하지 않는다.'],
    related: ['guides-quickshape', 'g-2tap'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: null, gesture: 'gdrawhold', hl: ['canvas'], notes: { canvas: '그리고 손을 떼지 않고 멈추기' } }
  }
];
