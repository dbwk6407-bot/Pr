/* 기능 데이터 — 레이어 · 그룹 · 마스크 · 혼합 모드
   출처: Procreate for iPad 공식 핸드북 5.4 Layers / Gestures */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  {
    id: 'layers-panel', cat: 'layers', ko: '레이어 패널 열기와 구성', en: 'Layers Panel',
    path: ['오른쪽 위', '겹친 사각형 아이콘'], status: 'verified',
    verifyNote: '5.4 Layers Interface 페이지에서 Layers 버튼 위치, + 버튼, 썸네일, 블렌드 모드 문자, 가시성 체크박스, Layers 메뉴를 확인했다.',
    purpose: '그림을 여러 겹의 레이어로 나눠 관리하는 패널을 연다.',
    easy: '오른쪽 위 겹친 사각형 아이콘을 탭하면 레이어 목록이 열린다. 맨 위가 가장 앞 레이어다.',
    entry: ['오른쪽 위 겹친 사각형 아이콘을 탭한다.'],
    steps: ['레이어 아이콘을 탭한다.', '레이어를 탭해 선택한다.', '패널 밖을 탭해 닫는다.'],
    settings: [
      { n: '+ (Create Layer)', d: '패널 오른쪽 위. 새 레이어 추가.' },
      { n: '썸네일', d: '내용 미리보기. 탭해 선택.' },
      { n: '블렌드 모드 문자', d: '기본은 N(Normal). 탭하면 목록이 열린다.' },
      { n: '가시성 체크박스', d: '탭해 켜고 끄기. 길게 누르면 Solo visibility.' },
      { n: 'Layers 메뉴', d: '"Layers" 글자를 탭하면 Select All·Group·Merge·Share·Duplicate·Delete.' }
    ],
    cautions: ['Background Color 레이어를 숨기면 캔버스가 투명 체크무늬로 보인다.'],
    related: ['layers-create', 'layers-options', 'g-layer-gestures'],
    sources: [{ label: 'Handbook — Layers Interface', url: `${HB}/layers/layers-interface` }],
    screen: { panel: 'layers', hl: ['layer-icon', 'plus', 'row', 'row-vis', 'blend-letter'], notes: { 'layer-icon': '레이어 아이콘', plus: '+ 새 레이어', row: '레이어 선택', 'row-vis': '가시성 체크박스', 'blend-letter': '블렌드 모드 문자' } }
  },
  {
    id: 'layers-create', cat: 'layers', ko: '새 레이어 만들기', en: 'Create Layer',
    path: ['레이어 패널', '+ 버튼'], status: 'verified',
    verifyNote: '5.4 Layers Interface 페이지에서 + 버튼이 Create Layer임을 확인했다.',
    purpose: '그림에 새 레이어를 추가한다.',
    easy: '레이어 패널 오른쪽 위 <b>+</b>를 탭하면 선택된 레이어 위에 새 레이어가 생긴다.',
    entry: ['레이어 패널을 연다.', '오른쪽 위 + 를 탭한다.'],
    steps: ['+ 를 탭한다.', '새 레이어가 만들어지면 이름을 바꿔 둔다.', '그 레이어에 그리면 다른 레이어는 그대로 남는다.'],
    settings: [{ n: '+', d: '현재 선택한 레이어 위에 새 레이어 추가.' }],
    cautions: ['레이어가 많을수록 앱이 무거워질 수 있다. 필요한 레이어는 병합한다.'],
    related: ['layers-panel', 'layers-merge'],
    sources: [{ label: 'Handbook — Layers Interface', url: `${HB}/layers/layers-interface` }],
    screen: { panel: 'layers', hl: ['plus'], notes: { plus: '새 레이어' } }
  },
  {
    id: 'layers-organize', cat: 'layers', ko: '주 레이어와 보조 레이어, 순서 바꾸기', en: 'Primary & Secondary Layers, Reorder',
    path: ['레이어 패널'], status: 'verified',
    verifyNote: '5.4 Gestures 페이지 Layer Gestures와 Layers Interface 페이지에서 Primary(밝은 파랑)·Secondary(진한 파랑) 구분과 오른쪽 스와이프를 확인했다.',
    purpose: '작업 대상 레이어와 참고용 레이어를 나눠 여러 레이어를 한꺼번에 다룬다.',
    easy: '레이어를 탭하면 밝은 파랑(주 레이어)이 되고, 오른쪽으로 스와이프하면 진한 파랑(보조 레이어)으로 추가된다. 그리기는 항상 주 레이어에만 된다.',
    entry: ['레이어 패널에서 레이어를 탭하거나 오른쪽으로 스와이프한다.'],
    steps: ['레이어를 탭해 주 레이어로 정한다.', '보조로 묶을 레이어를 오른쪽으로 스와이프한다.', '순서는 길게 눌러 드래그해 바꾼다.', '여러 레이어를 선택한 상태에서 Layers 메뉴로 Group·Merge·Duplicate를 실행한다.'],
    settings: [
      { n: 'Primary Layer', d: '한 번에 하나. 밝은 파랑으로 표시.' },
      { n: 'Secondary Layer', d: '여러 개 선택 가능. 진한 파랑으로 표시.' },
      { n: 'Layers 메뉴', d: 'Select All/Deselect All, Group, Merge, Duplicate, Delete.' }
    ],
    cautions: ['보조 레이어를 선택해도 그리기는 주 레이어에만 적용된다.'],
    related: ['layers-panel', 'layers-merge', 'layers-options'],
    sources: [{ label: 'Handbook — Gestures', url: `${HB}/interface-gestures/gestures` }],
    screen: { panel: 'layers', hl: ['row', 'row-2'], notes: { row: '탭 → 주 레이어(밝은 파랑)', 'row-2': '오른쪽 스와이프 → 보조 레이어(진한 파랑)' } }
  },
  {
    id: 'layers-options', cat: 'layers', ko: 'Layer Options — 레이어 옵션', en: 'Layer Options',
    path: ['레이어 패널', '레이어 두 번 탭'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지에서 Rename, Select, Copy, Fill Layer, Clear, Alpha Lock, Mask, Clipping Mask, Drawing Assist, Invert, Reference, Merge Down, Combine Down을 확인했다.',
    purpose: '레이어 이름·복사·채우기·잠금·마스크 등 레이어 단위 기능을 한 메뉴에서 실행한다.',
    easy: '레이어를 한 번 탭해 선택한 뒤 다시 탭하면 옵션 메뉴가 나온다.',
    entry: ['레이어를 선택한 뒤 한 번 더 탭한다.'],
    steps: ['레이어를 두 번 탭해 Layer Options를 연다.', '원하는 항목을 탭한다.', '이름을 바꾸려면 Rename을 탭하고 입력한 뒤 Return을 누른다.'],
    settings: [
      { n: 'Rename', d: '레이어 이름을 바꾼다.' },
      { n: 'Select', d: '레이어 내용을 선택 영역으로 만든다.' },
      { n: 'Copy', d: '레이어를 클립보드로 복사한다.' },
      { n: 'Fill Layer', d: '현재 색으로 레이어를 채운다.' },
      { n: 'Clear', d: '레이어 내용을 지운다. 이름·블렌드 모드·불투명도는 유지.' },
      { n: 'Alpha Lock / Mask / Clipping Mask', d: '마스크 관련 기능.' },
      { n: 'Drawing Assist', d: '레이어 단위로 그리기 보조를 켠다.' },
      { n: 'Invert', d: '레이어 색을 반전한다.' },
      { n: 'Reference', d: 'ColorDrop이 이 레이어의 선을 기준으로 채우게 한다.' },
      { n: 'Merge Down / Combine Down', d: '아래 레이어와 병합, 그룹으로 묶기.' }
    ],
    cautions: ['Select는 레이어 내용을 옮기거나 복사할 때 쓰기보다 Transform을 쓰는 편이 안전하다.'],
    related: ['masks-alpha', 'masks-clip', 'masks-layer', 'layers-merge'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layeropt', hl: ['opt-list'], notes: { 'opt-list': 'Layer Options 항목' } }
  },
  {
    id: 'layers-merge', cat: 'layers', ko: 'Merge Down · Combine Down · 핀치 병합', en: 'Merge Down & Combine Down',
    path: ['레이어 옵션', 'Merge Down'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지에서 Merge Down(아래 레이어와 합침, 핀치 병합, 이름 규칙, 되돌리기 제한)과 Combine Down(그룹화)을 확인했다.',
    purpose: '두 레이어를 하나로 합치거나 그룹으로 묶는다.',
    easy: '레이어 옵션의 Merge Down은 아래 레이어와 하나로 합치고, Combine Down은 그룹으로 묶는다. 두 레이어를 핀치해도 병합된다.',
    entry: ['레이어 옵션 → Merge Down 또는 Combine Down.'],
    steps: ['레이어 옵션을 연다.', 'Merge Down을 탭해 아래 레이어와 합친다.', '여러 레이어를 합치려면 두 레이어를 핀치한다(사이 레이어도 포함).', '그룹으로 묶으려면 Combine Down을 쓴다.'],
    settings: [
      { n: 'Merge Down', d: '아래 레이어와 병합. 블렌드 모드가 픽셀에 반영되고 Alpha Lock은 무시된다.' },
      { n: '핀치 병합', d: '두 레이어를 핀치하면 사이의 레이어까지 함께 합쳐진다.' },
      { n: 'Combine Down', d: '아래 레이어와 함께 Layer Group을 만든다.' },
      { n: '병합 후 이름', d: '합쳐진 레이어는 가장 아래 레이어의 이름을 쓴다.' }
    ],
    cautions: ['병합은 직후 두 손가락 탭으로 되돌릴 수 있지만, 나중에 다시 분리할 수는 없다.'],
    related: ['layers-organize', 'g-layer-gestures'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layeropt', hl: ['opt-merge', 'opt-combine'], notes: { 'opt-merge': 'Merge Down', 'opt-combine': 'Combine Down' } }
  },
  {
    id: 'layers-visibility', cat: 'layers', ko: '가시성과 Solo visibility', en: 'Visibility & Solo Visibility',
    path: ['레이어 패널', '체크박스'], status: 'verified',
    verifyNote: '5.4 Layers Interface 페이지에서 가시성 체크박스와 길게 눌러 Solo visibility를 켜고 끄는 동작, "Solo visibility on" 메시지를 확인했다.',
    purpose: '레이어를 잠시 숨기거나 그 레이어만 따로 본다.',
    easy: '체크박스를 탭하면 그 레이어가 숨겨지고, 길게 누르면 그 레이어만 보인다.',
    entry: ['레이어 패널의 가시성 체크박스를 탭하거나 길게 누른다.'],
    steps: ['체크박스를 탭해 숨김을 전환한다.', '길게 눌러 Solo visibility를 켠다.', '다시 길게 눌러 해제한다.'],
    settings: [{ n: '가시성 체크박스', d: '탭으로 표시/숨김 전환.' }, { n: 'Solo visibility', d: '길게 눌러 해당 레이어만 표시.' }],
    cautions: ['Solo visibility를 끄면 원래 숨겨져 있던 레이어는 그대로 숨김 상태로 남는다.'],
    related: ['layers-panel', 'layers-panel'],
    sources: [{ label: 'Handbook — Layers Interface', url: `${HB}/layers/layers-interface` }],
    screen: { panel: 'layers', hl: ['row-vis'], notes: { 'row-vis': '탭=표시/숨김, 길게 누르기=Solo visibility' } }
  },
  {
    id: 'masks-alpha', cat: 'masks', ko: 'Alpha Lock — 알파 잠금', en: 'Alpha Lock',
    path: ['레이어 옵션', 'Alpha Lock'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지 Alpha Lock 절에서 투명 영역 보호, 두 손가락 오른쪽 스와이프 단축, 체크무늬 표시를 확인했다.',
    purpose: '이미 그려진 부분에만 칠해지도록 투명 영역을 잠근다.',
    easy: 'Alpha Lock을 켜면 선 바깥으로 칠이 나가지 않는다. 레이어를 두 손가락으로 오른쪽 스와이프해도 켜진다.',
    entry: ['레이어 옵션 → Alpha Lock, 또는 레이어를 두 손가락으로 오른쪽 스와이프.'],
    steps: ['Alpha Lock을 켠다.', '브러시로 칠해 기존 그림 안쪽에만 색이 들어가는지 확인한다.', '끄려면 같은 방법을 반복한다.'],
    settings: [{ n: 'Alpha Lock', d: '투명 픽셀을 잠가 기존 그림 안쪽에만 칠해진다.' }, { n: 'Fill Layer + Alpha Lock', d: '잠긴 상태에서 Fill Layer를 하면 기존 그림만 색칠된다.' }],
    cautions: ['체크무늬 썸네일이 잠김 표시다.', 'Alpha Lock은 레이어에 붙어 있고, Clipping Mask는 별도 레이어로 움직일 수 있다.'],
    related: ['masks-clip', 'masks-layer', 'layers-options'],
    sources: [{ label: 'Handbook — Masks', url: `${HB}/layers/layers-mask` }],
    screen: { panel: 'layeropt', hl: ['opt-alpha'], notes: { 'opt-alpha': 'Alpha Lock' } }
  },
  {
    id: 'masks-clip', cat: 'masks', ko: 'Clipping Mask — 클리핑 마스크', en: 'Clipping Mask',
    path: ['레이어 옵션', 'Clipping Mask'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지 Clipping Mask 절에서 별도 레이어로 동작, 아래 레이어에 연결, 최하단 레이어에서는 선택 불가, 여러 장 겹치기 가능을 확인했다.',
    purpose: '아래 레이어의 모양 안에서만 위 레이어 내용이 보이게 한다.',
    easy: '칠할 레이어를 아래 그림 위에 두고 Clipping Mask를 탭하면 아래 모양에 맞춰 잘린다.',
    entry: ['레이어 옵션 → Clipping Mask.'],
    steps: ['아래에 기준 그림(베이스 레이어)을 둔다.', '그 위에 칠할 레이어를 만든다.', '위 레이어에서 Clipping Mask를 탭한다.', '여러 장을 겹쳐 복잡한 효과를 만들 수도 있다.'],
    settings: [{ n: 'Clipping Mask', d: '아래 레이어 모양에 맞춰 잘려 보인다.' }, { n: '이동 가능', d: '별도 레이어라 다른 레이어로 옮기거나 여러 장 쌓을 수 있다.' }],
    cautions: ['레이어 패널 맨 아래 레이어에서는 Clipping Mask를 선택할 수 없다.', '해제하려면 마스크 레이어를 왼쪽으로 스와이프해 Delete를 탭한다.'],
    related: ['masks-alpha', 'masks-layer', 'blend-modes'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layeropt', hl: ['opt-clip'], notes: { 'opt-clip': 'Clipping Mask' } }
  },
  {
    id: 'masks-layer', cat: 'masks', ko: 'Layer Mask — 레이어 마스크', en: 'Layer Mask',
    path: ['레이어 옵션', 'Mask'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지 Mask 절에서 활성 레이어 아래에 마스크가 붙고, 밝은 회색은 보이고 어두운 회색은 숨는 동작을 확인했다.',
    purpose: '지우지 않고 레이어 일부를 숨기거나 보이게 한다.',
    easy: 'Mask를 탭하면 레이어 아래에 회색 마스크 레이어가 생긴다. 그 마스크에 흰색을 칠하면 보이고 검은색을 칠하면 숨는다.',
    entry: ['레이어 옵션 → Mask.'],
    steps: ['Mask를 탭해 마스크를 만든다.', '마스크 레이어에 밝은 색을 칠하면 아래 레이어가 보이고, 어두운 색을 칠하면 숨는다.', '회색을 쓰면 반투명하게 조절된다.', '마스크 레이어를 왼쪽으로 스와이프해 Delete로 지운다.'],
    settings: [{ n: '밝은 값', d: '레이어 내용 보이기.' }, { n: '어두운 값', d: '레이어 내용 숨기기.' }, { n: '회색 값', d: '반투명(비파괴 불투명도 조절).' }],
    cautions: ['마스크는 원본을 지우지 않으므로 나중에 되돌리기 쉽다.'],
    related: ['masks-alpha', 'masks-clip'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layeropt', hl: ['opt-mask'], notes: { 'opt-mask': 'Mask' } }
  },
  {
    id: 'masks-reference', cat: 'masks', ko: 'Reference 레이어', en: 'Reference Layer',
    path: ['레이어 옵션', 'Reference'], status: 'verified',
    verifyNote: '5.4 Layers Options 페이지 Reference 절에서 레이어 이름 아래 Reference 표시와 ColorDrop 연동을 확인했다.',
    purpose: '선화 레이어의 경계를 기준으로 다른 레이어에 색을 채운다.',
    easy: '선화 레이어에 Reference를 켜고 다른 레이어를 활성으로 둔 뒤 ColorDrop하면 선 안쪽에만 색이 채워진다.',
    entry: ['레이어 옵션 → Reference.'],
    steps: ['선화 레이어에서 Reference를 켠다.', '색을 채울 레이어를 활성 레이어로 선택한다.', 'Active Color를 끌어다 놓아 채운다.'],
    settings: [{ n: 'Reference 표시', d: '레이어 이름 아래에 Reference라고 표시된다.' }, { n: 'ColorDrop 연동', d: '기준 레이어의 선을 경계로 판단한다.' }],
    cautions: ['Reference 레이어는 화면 표시가 아니라 채우기 기준이다.'],
    related: ['colors-colordrop', 'layers-options'],
    sources: [{ label: 'Handbook — Layers Options', url: `${HB}/layers/layers-options` }],
    screen: { panel: 'layeropt', hl: ['opt-ref'], notes: { 'opt-ref': 'Reference' } }
  },
  {
    id: 'blend-modes', cat: 'blend', ko: '혼합 모드 — 개념과 여는 방법', en: 'Blend Modes',
    path: ['레이어 패널', '블렌드 모드 문자'], status: 'verified',
    verifyNote: '5.4 Blend Modes 페이지에서 레이어 오른쪽 문자(N) 표시, 스크롤 목록 미리보기, Opacity 슬라이더, 두 손가락 탭 단축을 확인했다.',
    purpose: '위 레이어와 아래 레이어가 색을 섞는 방식을 바꾼다.',
    easy: '레이어 오른쪽의 <b>N</b>을 탭하면 모드 목록이 열리고, 스크롤하는 동안 결과가 바로 미리보기된다.',
    entry: ['레이어 패널에서 레이어 오른쪽 문자를 탭한다.'],
    steps: ['레이어 오른쪽 문자를 탭한다.', '목록을 스크롤하며 결과를 미리 본다.', '마음에 드는 모드에서 목록 밖을 탭해 확정한다.'],
    settings: [
      { n: '모드 문자', d: '레이어 오른쪽에 표시. 기본은 N(Normal).' },
      { n: 'Opacity 슬라이더', d: '레이어 전체 불투명도.' },
      { n: '미리보기', d: '목록을 스크롤하는 동안 실시간 적용.' }
    ],
    cautions: ['Opacity는 레이어 전체에 적용되고, 선택 영역이 있어도 그 안쪽만 바뀌지는 않는다.'],
    related: ['blend-list', 'layers-panel', 'g-layer-gestures'],
    sources: [{ label: 'Handbook — Blend Modes', url: `${HB}/layers/layers-blend` }],
    screen: { panel: 'blend', hl: ['blend-name', 'blend-opacity'], notes: { 'blend-name': '모드 목록(스크롤 미리보기)', 'blend-opacity': 'Opacity 슬라이더' } }
  },
  {
    id: 'blend-list', cat: 'blend', ko: '혼합 모드 26종 목록', en: 'Blend Mode List',
    path: ['레이어 패널', '블렌드 모드'], status: 'verified',
    verifyNote: '5.4 Blend Modes 페이지의 본문에 설명된 모든 모드를 순서대로 정리했다. Shade는 Procreate 5.4에서 Darken을 대체해 도입된 모드다.',
    purpose: '각 모드가 어떤 결과를 만드는지 이름과 함께 이해한다.',
    easy: '어둡게(Multiply 계열), 밝게(Screen 계열), 대비(Overlay 계열), 색상(Hue·Color 계열)로 묶어 생각하면 고르기 쉽다.',
    entry: ['블렌드 모드 목록을 연다.'],
    steps: ['먼저 어둡게 만들려면 Multiply, 밝게 만들려면 Screen을 시도한다.', '질감·대비를 바꾸려면 Overlay·Soft Light를 쓴다.', '색만 바꾸려면 Color, 밝기만 바꾸려면 Luminosity를 쓴다.'],
    settings: [
      { n: '어둡게', d: 'Multiply, Darken, Shade, Color Burn, Linear Burn, Darker Color, Subtract.' },
      { n: '밝게', d: 'Lighten, Screen, Color Dodge, Add, Lighter Color, Divide.' },
      { n: '대비·혼합', d: 'Overlay, Soft Light, Hard Light, Vivid Light, Linear Light, Pin Light, Hard Mix.' },
      { n: '차이', d: 'Difference, Exclusion.' },
      { n: '색상', d: 'Hue, Saturation, Color, Luminosity.' }
    ],
    cautions: ['Vivid Light·Hard Mix 등 일부 모드는 결과가 강하므로 불투명도를 낮춰 쓰는 편이 좋다.', '5.4에서 예전 Darken 프로젝트는 Shade로 바뀌었다. import한 파일의 모드가 다르게 보일 수 있다.'],
    related: ['blend-modes', 'layers-panel'],
    sources: [{ label: 'Handbook — Blend Modes', url: `${HB}/layers/layers-blend` }],
    screen: { panel: 'blend', hl: ['blend-list'], notes: { 'blend-list': '모드 목록' } }
  },
  {
    id: 'layers-duplicate-delete', cat: 'layers', ko: '복제와 삭제', en: 'Duplicate & Delete',
    path: ['레이어', '스와이프'], status: 'verified',
    verifyNote: '5.4 Layers Interface 페이지의 Layers 메뉴(Duplicate·Delete)와 Layer Options 메뉴를 확인했다.',
    purpose: '레이어를 복제해 실험하거나 필요 없는 레이어를 지운다.',
    easy: '레이어를 왼쪽으로 스와이프하면 Lock·Duplicate·Delete가 나온다.',
    entry: ['레이어를 왼쪽으로 스와이프한다.'],
    steps: ['레이어를 왼쪽으로 스와이프한다.', 'Duplicate를 탭해 복제한다.', 'Delete를 탭해 삭제한다.', '실수했다면 두 손가락 탭으로 되돌린다.'],
    settings: [{ n: 'Duplicate', d: '같은 내용의 레이어를 바로 위에 만든다.' }, { n: 'Delete', d: '레이어를 지운다. Undo로만 복구된다.' }],
    cautions: ['삭제는 되돌리기 외에는 복구 수단이 없다. 중요한 레이어는 먼저 복제한다.'],
    related: ['layers-panel', 'layers-merge'],
    sources: [{ label: 'Handbook — Layers Interface', url: `${HB}/layers/layers-interface` }],
    screen: { panel: 'layers', hl: ['row-swipe'], notes: { 'row-swipe': '왼쪽 스와이프 → Lock·Duplicate·Delete' } }
  }
];
