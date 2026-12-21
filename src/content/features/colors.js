/* 기능 데이터 — 색상과 팔레트
   출처: Procreate for iPad 공식 핸드북 5.4 Colors */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  {
    id: 'colors-panel', cat: 'colors', ko: '색상 패널 열기와 5개 탭', en: 'Colors Interface',
    path: ['오른쪽 위', 'Color 아이콘'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Disc·Classic·Harmony·Value·Palettes 다섯 탭과 Active Color, History 위치를 확인했다.',
    purpose: '현재 색(Active Color)을 정하고 색을 고르는 패널을 연다.',
    easy: '오른쪽 위 색 원 아이콘을 탭하면 색상 패널이 열리고, 아래쪽 탭으로 Disc·Classic·Harmony·Value·Palettes를 오간다.',
    entry: ['오른쪽 위 Color 아이콘을 탭한다.'],
    steps: ['Color 아이콘을 탭해 패널을 연다.', '아래쪽 탭에서 색 선택 방식을 고른다.', '색을 고르면 Active Color가 바뀐다.'],
    settings: [
      { n: 'Active Color', d: '현재 그리는 색. 색상 패널 위쪽에 표시된다.' },
      { n: 'Secondary Color', d: '보조 색. Color Dynamics 등에서 함께 쓴다.' },
      { n: 'History', d: '최근에 쓴 색. Disc·Classic·Harmony·Value 탭에 표시된다.' },
      { n: 'Active Palette', d: 'Panel 아래쪽에 현재 팔레트가 보인다.' }
    ],
    cautions: ['탭마다 고르는 방식이 다르지만 결과는 같은 Active Color다.'],
    related: ['colors-disc', 'colors-palettes', 'colors-eyedropper'],
    sources: [{ label: 'Handbook — Colors Interface', url: `${HB}/colors/colors-interface` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-active', 'color-swatches'], notes: { 'color-tabs': 'Disc·Classic·Harmony·Value·Palettes', 'color-active': 'Active Color', 'color-swatches': 'Active Palette' } }
  },
  {
    id: 'colors-disc', cat: 'colors', ko: 'Disc — 색상 고리와 채도 원', en: 'Color Disc',
    path: ['Colors', 'Disc'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Disc가 바깥 Hue 고리와 안쪽 확대 가능한 Saturation 원으로 구성된다고 확인했다.',
    purpose: '손가락으로 색상(hue)과 채도를 직관적으로 고른다.',
    easy: '바깥 고리에서 색상 계열을 고르고, 안쪽 원에서 진하기를 고른다.',
    entry: ['Color 아이콘 → Disc 탭.'],
    steps: ['바깥 고리를 탭하거나 드래그해 색조를 고른다.', '안쪽 원을 드래그해 채도를 고른다.', '원을 두 손가락으로 벌려 더 넓게 볼 수 있다.'],
    settings: [{ n: 'Hue ring', d: '바깥쪽 색상 고리.' }, { n: 'Saturation disc', d: '안쪽 원. 핀치로 확대해 세밀하게 고른다.' }, { n: 'Value 슬라이더', d: '명도 조절.' }],
    cautions: ['명도는 옆의 Value 슬라이더로 조절한다.'],
    related: ['colors-classic', 'colors-value'],
    sources: [{ label: 'Handbook — Colors Disc', url: `${HB}/colors/colors-disc` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-ring'], notes: { 'color-tabs': 'Disc 탭', 'color-ring': 'Hue 고리와 Saturation 원' } }
  },
  {
    id: 'colors-classic', cat: 'colors', ko: 'Classic — 전통적인 색 선택', en: 'Classic',
    path: ['Colors', 'Classic'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Classic이 Hue/Saturation/Brightness 슬라이더와 사각형 색 영역으로 구성된다고 확인했다.',
    purpose: '오른쪽 위 사각형과 세 슬라이더로 색을 고른다.',
    easy: 'H·S·B 슬라이더와 사각형 색 영역을 함께 쓰는 전통적인 방식이다.',
    entry: ['Color 아이콘 → Classic 탭.'],
    steps: ['Hue 슬라이더로 색조를 고른다.', '사각형 영역에서 채도와 밝기를 고른다.', 'S·B 슬라이더로 미세 조정한다.'],
    settings: [{ n: 'H / S / B 슬라이더', d: '색조·채도·밝기.' }, { n: '사각형 색 영역', d: '가로 채도·세로 밝기.' }],
    related: ['colors-disc', 'colors-value'],
    sources: [{ label: 'Handbook — Colors Classic', url: `${HB}/colors/colors-classic` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-sliders'], notes: { 'color-tabs': 'Classic 탭', 'color-sliders': 'H/S/B 슬라이더와 사각형 영역' } }
  },
  {
    id: 'colors-harmony', cat: 'colors', ko: 'Harmony — 어울리는 색 제안', en: 'Harmony',
    path: ['Colors', 'Harmony'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Harmony가 현재 선택 색을 기준으로 조화로운 색을 제안한다고 확인했다.',
    purpose: '지금 고른 색과 어울리는 배색 후보를 빠르게 얻는다.',
    easy: '색을 고르면 그 색을 기준으로 보색·유사색 등 조화 색이 함께 제시된다.',
    entry: ['Color 아이콘 → Harmony 탭.'],
    steps: ['기준 색을 고른다.', '제시된 조화 색 중 하나를 탭한다.', '배색 표시를 바꿔 다른 조합을 본다.'],
    settings: [{ n: 'Harmony 제안', d: '기준 색에서 계산된 조화 색 목록.' }],
    cautions: ['제시된 색은 제안일 뿐이며, 최종 선택은 사용자가 한다.'],
    related: ['colors-palettes', 'colors-disc'],
    sources: [{ label: 'Handbook — Colors Harmony', url: `${HB}/colors/colors-harmony` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-harmony'], notes: { 'color-tabs': 'Harmony 탭', 'color-harmony': '조화 색 제안' } }
  },
  {
    id: 'colors-value', cat: 'colors', ko: 'Value — 숫자·HEX로 정확히', en: 'Value',
    path: ['Colors', 'Value'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Value가 정밀 슬라이더와 숫자·16진수 값을 제공한다고 확인했다.',
    purpose: '숫자와 HEX 코드로 정확한 색을 지정한다.',
    easy: '슬라이더를 쓰거나 HEX 값을 직접 입력해 색을 맞춘다.',
    entry: ['Color 아이콘 → Value 탭.'],
    steps: ['슬라이더를 옮겨 값을 조정한다.', 'HEX 칸을 탭해 코드를 직접 입력한다.', '다른 앱에서 쓴 색 코드를 그대로 붙여 넣어도 된다.'],
    settings: [{ n: '정밀 슬라이더', d: '값을 세밀하게 조정.' }, { n: '숫자·HEX 값', d: '정확한 색 지정과 복사.' }],
    cautions: ['HEX는 색 공간(프로파일)에 따라 화면 색과 차이가 날 수 있다.'],
    related: ['colors-panel', 'colors-classic'],
    sources: [{ label: 'Handbook — Colors Value', url: `${HB}/colors/colors-value` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-value'], notes: { 'color-tabs': 'Value 탭', 'color-value': '숫자·HEX 입력' } }
  },
  {
    id: 'colors-palettes', cat: 'colors', ko: 'Palettes — 팔레트와 스와치', en: 'Palettes',
    path: ['Colors', 'Palettes'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지에서 Palettes 탭의 스와치·기본 팔레트·직접 만들기·활성 팔레트 표시 위치를 확인했다.',
    purpose: '자주 쓰는 색을 스와치로 모아 두고 불러온다.',
    easy: 'Palettes 탭에서 팔레트를 고르면 아래쪽에 스와치가 깔리고, 스와치를 탭해 색을 바꾼다.',
    entry: ['Color 아이콘 → Palettes 탭.'],
    steps: ['Palettes 탭을 연다.', '팔레트를 골라 스와치를 확인한다.', '원하는 스와치를 탭해 Active Color로 정한다.', '+ 로 팔레트를 새로 만든다.'],
    settings: [{ n: 'Active Palette', d: 'Panel 아래쪽에 보이는 현재 팔레트.' }, { n: '새 팔레트', d: '+ 로 팔레트를 만들고 색을 넣는다.' }, { n: '색 추가', d: '현재 색을 팔레트에 넣어 둘 수 있다.' }],
    cautions: ['팔레트 파일 가져오기·내보내기는 이 안내서의 제외 범위에 가까워 자세히 다루지 않는다.'],
    related: ['colors-colordrop', 'colors-panel'],
    sources: [{ label: 'Handbook — Colors Palettes', url: `${HB}/colors/colors-palettes` }],
    screen: { panel: 'color', hl: ['color-tabs', 'color-swatches'], notes: { 'color-tabs': 'Palettes 탭', 'color-swatches': '스와치 목록' } }
  },
  {
    id: 'colors-colordrop', cat: 'colors', ko: 'ColorDrop — 끌어다 채우기', en: 'ColorDrop',
    path: ['Color 아이콘', '캔버스로 드래그'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지 ColorDrop 절에서 드래그 채우기, Threshold(100%→97.6% 저장), Continue Filling, Hover ColorDrop을 확인했다.',
    purpose: 'Active Color를 캔버스로 끌어 그 영역을 한 번에 채운다.',
    easy: '색 원을 캔버스의 원하는 영역으로 끌어다 떼면 그 영역이 현재 색으로 채워진다.',
    entry: ['색상 패널 위의 Active Color를 잡는다.'],
    steps: ['Active Color를 캔버스의 채울 영역으로 끌어다 놓는다.', '끌어 놓은 상태로 잠시 멈추면 Threshold가 나타나 경계 허용치를 조절할 수 있다.', 'Continue Filling을 탭하면 같은 색으로 다른 영역을 계속 채운다.', 'Apple Pencil은 Active Color 위 호버 후 두 번 탭으로도 호출된다.'],
    settings: [
      { n: 'ColorDrop Threshold', d: '경계를 넘어 퍼지는 정도. 왼쪽으로 줄이고 오른쪽으로 늘린다.' },
      { n: 'Continue Filling', d: '같은 색으로 캔버스의 다른 영역을 계속 채운다.' },
      { n: '저장되는 Threshold', d: '100%로 두면 97.6%로 저장되어 넘침을 줄인다.' }
    ],
    cautions: ['색이 의도한 영역 밖으로 새어 나오면 Threshold를 낮춥니다.', 'Alpha Lock이 켜진 레이어에서는 기존 그림 안쪽만 채워진다.'],
    related: ['colors-palettes', 'masks-alpha', 'masks-reference'],
    sources: [{ label: 'Handbook — Colors Interface', url: `${HB}/colors/colors-interface` }],
    screen: { panel: 'color', extra: 'colordrop', hl: ['color-active', 'canvas'], notes: { 'color-active': 'Active Color를 잡아 끌기', canvas: '떨어뜨린 영역이 채워짐' } }
  },
  {
    id: 'colors-eyedropper', cat: 'colors', ko: 'Eyedropper — 캔버스에서 색 뽑기', en: 'Eyedropper',
    path: ['캔버스', '길게 누르기'], status: 'verified',
    verifyNote: '5.4 Colors Interface 페이지 Eyedropper 절에서 길게 누르기, Modify 버튼 탭·길게 누르기, 레이어 샘플링 전환을 확인했다.',
    purpose: '캔버스에 이미 있는 색을 현재 색으로 가져온다.',
    easy: '캔버스를 길게 누르면 돋보기 모양 스포이드가 뜨고, 원하는 색 위에서 손을 떼면 그 색이 된다.',
    entry: ['캔버스를 길게 누른다.', '또는 사이드바 Modify 버튼을 탭한다.'],
    steps: ['캔버스를 길게 눌러 스포이드를 띄운다.', '드래그해 원하는 색으로 옮긴다.', '손을 떼면 Active Color가 바뀐다.', '스포이드가 떠 있는 동안 다른 손가락으로 탭하면 활성 레이어와 합성 이미지 사이를 전환한다.'],
    settings: [
      { n: '길게 누르기', d: '캔버스를 길게 눌러 스포이드를 부른다.' },
      { n: 'Modify 버튼', d: '탭하면 떠 있는 스포이드, 길게 누르면 즉시 스포이드.' },
      { n: '샘플 대상', d: '활성 레이어 또는 합성 이미지(보이는 전체).' }
    ],
    cautions: ['갤러리로 나갔다 오면 샘플 대상이 합성 이미지로 초기화된다.'],
    related: ['ui-modify', 'colors-panel'],
    sources: [{ label: 'Handbook — Colors Interface', url: `${HB}/colors/colors-interface` }],
    screen: { panel: null, hl: ['modify', 'eyedropper'], notes: { modify: 'Modify 버튼', eyedropper: '스포이드(안내용 재현)' } }
  }
];
