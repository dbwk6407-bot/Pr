/* 기능 데이터 — 색상 및 이미지 조정(Adjustments)
   출처: Procreate for iPad 공식 핸드북 5.4 Adjustments */
const HB = 'https://help.procreate.com/procreate/handbook';

export const features = [
  {
    id: 'adjustments-color', cat: 'adjustments', ko: 'Adjustments 메뉴 구조 — 색 보정 4종과 필터 11종', en: 'Adjustments Menu',
    path: ['왼쪽 위', 'Adjustments (마술봉)'], status: 'verified',
    verifyNote: '5.4 Adjustments Interface 페이지에서 메뉴 위쪽 절반이 색 보정 4종, 아래쪽 절반이 필터 11종으로 구성된다는 설명과 각 도구의 한 줄 설명을 확인했다. 개별 슬라이더의 이름·범위는 각 도구 페이지에서 별도로 확인하지 않았다.',
    purpose: '그림의 색과 질감을 보정하는 도구들이 한 메뉴에 모여 있다.',
    easy: '왼쪽 위 마술봉 아이콘을 탭하면 위쪽에 색 보정 4개, 아래쪽에 필터 11개가 나온다. 색을 바꾸려면 위쪽, 분위기를 바꾸려면 아래쪽을 고른다.',
    entry: ['왼쪽 위 마술봉 아이콘을 탭한다.'],
    steps: ['마술봉 아이콘을 탭한다.', '위쪽에서 색 보정 도구를 고르거나, 아래쪽에서 필터를 고른다.', '슬라이더를 조절하고 캔버스를 탭해 확정한다.'],
    settings: [
      { n: '색 보정 4종', d: 'Hue/Saturation/Brightness, Color Balance, Curves, Gradient Map.' },
      { n: '필터 11종', d: 'Blur, Motion Blur, Zoom Blur, Noise, Sharpen, Bloom, Glitch, Halftone, Chromatic Aberration, Liquify, Clone.' },
      { n: '적용 대상', d: '활성 레이어 또는 선택 영역.' }
    ],
    cautions: ['Adjustments는 레이어별로 적용된다. 다른 레이어에는 영향이 없다.', '적용 후에는 레이어를 복제해 두면 실험하기 안전하다.'],
    related: ['adj-hsb', 'adjust-blur', 'adjust-liquify'],
    sources: [{ label: 'Handbook — Adjustments Interface', url: `${HB}/adjustments/adjustments-interface` }],
    screen: { panel: 'adjust', hl: ['adj-color', 'adj-filter'], notes: { 'adj-color': '색 보정 4종', 'adj-filter': '필터 11종' } }
  },
  {
    id: 'adj-hsb', cat: 'adjustments', ko: 'Hue, Saturation, Brightness — 색조·채도·명도', en: 'Hue, Saturation, Brightness',
    path: ['Adjustments', 'Hue, Saturation, Brightness'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 "Hue, Saturation, Brightness를 슬라이더로 조절한다"는 설명을 확인했다. 각 슬라이더의 정확한 라벨·범위·기본값은 개별 페이지에서 대조하지 않았다.',
    purpose: '색조·채도·명도를 슬라이더로 한 번에 조정한다.',
    easy: '슬라이더 세 개로 색상 계열, 진하기, 밝기를 각각 바꾼다. 캔버스를 탭하면 확정된다.',
    entry: ['Adjustments → 위쪽 첫 도구(Hue, Saturation, Brightness)를 탭한다.'],
    steps: ['Adjustments 메뉴를 연다.', 'Hue, Saturation, Brightness를 탭한다.', '슬라이더를 좌우로 움직여 값을 조정한다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: 'Hue', d: '색상 계열을 바꾼다.' },
      { n: 'Saturation', d: '채도를 조절한다.' },
      { n: 'Brightness', d: '밝기를 조절한다.' }
    ],
    cautions: ['한 번 확정한 조정은 다시 열어 값을 되돌리기보다 Undo로 되돌리는 편이 빠르다.'],
    related: ['adj-color-balance', 'adj-curves', 'adjustments-color'],
    sources: [{ label: 'Handbook — Color Adjustments', url: `${HB}/adjustments/adjustments-color` }],
    screen: { panel: 'adjust', hl: ['adj-color', 'adj-hsb'], notes: { 'adj-color': '색 보정 4종', 'adj-hsb': 'Hue, Saturation, Brightness' } }
  },
  {
    id: 'adj-color-balance', cat: 'adjustments', ko: 'Color Balance — 색 균형', en: 'Color Balance',
    path: ['Adjustments', 'Color Balance'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 색 균형 슬라이더와 하이라이트·중간톤·그림자 대상 버튼을 언급한 부분을 확인했다. 슬라이더 개수·라벨은 개별 페이지에서 대조하지 않았다.',
    purpose: '하이라이트·중간톤·그림자별로 색의 균형을 조정한다.',
    easy: '밝은 부분, 중간, 어두운 부분을 골라 각각 슬라이더로 색을 더하거나 뺀다.',
    entry: ['Adjustments → Color Balance를 탭한다.'],
    steps: ['Color Balance를 탭한다.', '하이라이트·중간톤·그림자 중 조정할 대상을 고른다.', '슬라이더를 움직여 색 균형을 맞춘다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: '대상 버튼', d: '하이라이트·중간톤·그림자 중 하나를 골라 그 영역만 조정.' },
      { n: '색 균형 슬라이더', d: '색의 치우침을 보정하거나 스타일을 만든다.' }
    ],
    cautions: ['대상을 고르지 않으면 전체에 적용된다.'],
    related: ['adj-curves', 'adj-hsb'],
    sources: [{ label: 'Handbook — Color Adjustments', url: `${HB}/adjustments/adjustments-color` }],
    screen: { panel: 'adjust', hl: ['adj-color', 'adj-balance'], notes: { 'adj-color': '색 보정 4종', 'adj-balance': 'Color Balance' } }
  },
  {
    id: 'adj-curves', cat: 'adjustments', ko: 'Curves — 곡선으로 명암·색 조정', en: 'Curves',
    path: ['Adjustments', 'Curves'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Curves가 감마와 R·G·B 양을 곡선 그래프로 조정한다고 확인했다. 그래프 조작 세부 사항은 개별 페이지에서 대조하지 않았다.',
    purpose: '곡선을 끌어 밝기 분포와 색을 정밀하게 바꾼다.',
    easy: '그래프의 선을 위아래로 끌면 밝은 부분이 밝아지거나 어두워진다. 채널을 바꿔 색별로 조정할 수 있다.',
    entry: ['Adjustments → Curves를 탭한다.'],
    steps: ['Curves를 탭한다.', '곡선의 점을 추가하고 위아래로 끌어 밝기를 바꾼다.', '채널을 골라 R·G·B 개별 조정을 한다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: '곡선 그래프', d: '가운데 점을 끌면 감마와 명암 분포가 바뀐다.' },
      { n: '히스토그램', d: '현재 밝기 분포를 참고용으로 보여 준다.' },
      { n: '채널', d: '전체 또는 R·G·B 개별 조정.' }
    ],
    cautions: ['곡선을 크게 구부리면 계조가 끊길 수 있다.'],
    related: ['adj-color-balance', 'adj-gradient-map'],
    sources: [{ label: 'Handbook — Color Adjustments', url: `${HB}/adjustments/adjustments-color` }],
    screen: { panel: 'adjust', hl: ['adj-color', 'adj-curves'], notes: { 'adj-color': '색 보정 4종', 'adj-curves': 'Curves' } }
  },
  {
    id: 'adj-gradient-map', cat: 'adjustments', ko: 'Gradient Map — 그라데이션으로 색 매핑', en: 'Gradient Map',
    path: ['Adjustments', 'Gradient Map'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Gradient Map이 밝은·중간·어두운 값에 그라데이션 팔레트를 매핑한다고 확인했다. 프리셋 목록은 대조하지 않았다.',
    purpose: '명암을 색 그라데이션에 대응시켜 독특한 색감을 만든다.',
    easy: '그림의 밝은 부분은 그라데이션의 오른쪽 색, 어두운 부분은 왼쪽 색으로 바뀐다.',
    entry: ['Adjustments → Gradient Map을 탭한다.'],
    steps: ['Gradient Map을 탭한다.', '프리셋 또는 직접 만든 그라데이션을 고른다.', '색이 어떻게 매핑되는지 확인한다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: '그라데이션 프리셋', d: '기본으로 제공되는 매핑 팔레트.' },
      { n: '직접 만든 그라데이션', d: '내 색을 매핑에 사용.' }
    ],
    cautions: ['매핑 결과는 명암 분포에 크게 좌우된다. 먼저 Curves로 명암을 정리한 뒤 쓰면 예측하기 쉽다.'],
    related: ['adj-curves', 'colors-palettes'],
    sources: [{ label: 'Handbook — Color Adjustments', url: `${HB}/adjustments/adjustments-color` }],
    screen: { panel: 'adjust', hl: ['adj-color', 'adj-grad'], notes: { 'adj-color': '색 보정 4종', 'adj-grad': 'Gradient Map' } }
  },
  {
    id: 'adjust-blur', cat: 'adjustments', ko: 'Blur — 흐리게 하기 (Gaussian · Motion · Zoom)', en: 'Blur',
    path: ['Adjustments', 'Blur'], status: 'verified',
    verifyNote: '5.4 Adjustments Interface 페이지에서 아래쪽 필터 영역의 흐림 계열로 Blur(부드럽게), Motion Blur(빠른 움직임), Zoom Blur(확산 효과)를 확인했다.',
    purpose: '그림을 부드럽게 흐리거나 움직임·확산 효과를 준다.',
    easy: 'Blur를 고르면 일반 흐림, Motion Blur는 방향이 있는 흐림, Zoom Blur는 중심에서 퍼지는 흐림이다.',
    entry: ['Adjustments → 아래쪽 Blur를 탭한다.'],
    steps: ['Adjustments를 연다.', 'Blur를 탭하고 Gaussian·Motion·Zoom 중 하나를 고른다.', '슬라이더로 강도를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: 'Gaussian Blur', d: '전체를 고르게 흐린다.' },
      { n: 'Motion Blur', d: '한 방향으로 빠르게 움직인 듯한 흐림.' },
      { n: 'Zoom Blur', d: '중심에서 바깥으로 퍼지는 듯한 흐림.' }
    ],
    cautions: ['흐림은 레이어 전체에 적용된다. 일부만 흐리게 하려면 선택 영역을 먼저 만든다.'],
    related: ['sel-feather', 'adj-noise', 'mask-blur?'],
    sources: [{ label: 'Handbook — Adjustments Blur', url: `${HB}/adjustments/adjustments-blur` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-blur'], notes: { 'adj-filter': '필터 11종', 'adj-blur': 'Blur' } }
  },
  {
    id: 'adj-noise', cat: 'adjustments', ko: 'Noise — 거친 질감 더하기', en: 'Noise',
    path: ['Adjustments', 'Noise'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Noise가 필름·인쇄물 같은 입자 질감을 더한다고 확인했다. 세부 옵션 이름은 개별 페이지에서 대조하지 않았다.',
    purpose: '그림에 입자나 거친 질감을 더해 오래된 인쇄물 같은 느낌을 만든다.',
    easy: 'Noise를 탭하고 강도를 올리면 그림에 미세한 입자가 생긴다.',
    entry: ['Adjustments → Noise를 탭한다.'],
    steps: ['Noise를 탭한다.', '강도를 올려 입자 양을 정한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '입자 양.' }],
    cautions: ['강도를 너무 올리면 그림 디테일이 묻힌다.'],
    related: ['adjust-blur', 'adj-halftone'],
    sources: [{ label: 'Handbook — Adjustments Noise', url: `${HB}/adjustments/adjustments-noise` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-noise'], notes: { 'adj-filter': '필터 11종', 'adj-noise': 'Noise' } }
  },
  {
    id: 'adj-sharpen', cat: 'adjustments', ko: 'Sharpen — 선명하게', en: 'Sharpen',
    path: ['Adjustments', 'Sharpen'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Sharpen이 디테일을 살려 선명하게 만든다고 확인했다. 세부 옵션은 대조하지 않았다.',
    purpose: '경계를 또렷하게 해 그림을 선명하게 만든다.',
    easy: 'Sharpen을 탭하고 강도를 올리면 경계가 또렷해진다.',
    entry: ['Adjustments → Sharpen을 탭한다.'],
    steps: ['Sharpen을 탭한다.', '강도를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '선명함의 세기.' }],
    cautions: ['과하게 올리면 경계에 흰 테두리(할로)가 생긴다.'],
    related: ['adjust-blur', 'adjust-liquify'],
    sources: [{ label: 'Handbook — Adjustments Sharpen', url: `${HB}/adjustments/adjustments-sharpen` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-sharpen'], notes: { 'adj-filter': '필터 11종', 'adj-sharpen': 'Sharpen' } }
  },
  {
    id: 'adj-bloom', cat: 'adjustments', ko: 'Bloom — 빛 번짐', en: 'Bloom',
    path: ['Adjustments', 'Bloom'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Bloom이 빛이 번지는 듯한 효과를 만든다고 확인했다. 슬라이더 이름은 대조하지 않았다.',
    purpose: '밝은 부분이 번지는 듯한 빛 효과를 더한다.',
    easy: 'Bloom을 탭하고 강도·반경을 조절하면 밝은 곳에서 빛이 퍼진다.',
    entry: ['Adjustments → Bloom을 탭한다.'],
    steps: ['Bloom을 탭한다.', '강도와 범위를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '번짐의 세기.' }, { n: '범위', d: '번짐이 퍼지는 넓이.' }],
    cautions: ['네온·빛 표현에 쓰면 효과가 크다.'],
    related: ['adj-glitch', 'adj-chromatic'],
    sources: [{ label: 'Handbook — Adjustments Bloom', url: `${HB}/adjustments/bloom` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-bloom'], notes: { 'adj-filter': '필터 11종', 'adj-bloom': 'Bloom' } }
  },
  {
    id: 'adj-glitch', cat: 'adjustments', ko: 'Glitch — 글리치 효과', en: 'Glitch',
    path: ['Adjustments', 'Glitch'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Glitch가 아날로그·디지털 영상 느낌의 왜곡을 더한다고 확인했다. 세부 옵션은 대조하지 않았다.',
    purpose: '영상 노이즈처럼 어긋나고 깨진 효과를 만든다.',
    easy: 'Glitch를 탭하고 강도를 올리면 색이 어긋나며 깨진 듯한 결과가 나온다.',
    entry: ['Adjustments → Glitch를 탭한다.'],
    steps: ['Glitch를 탭한다.', '강도를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '왜곡의 세기.' }],
    cautions: ['강도를 낮춰 부분적으로 쓰는 편이 자연스럽다.'],
    related: ['adj-chromatic', 'adj-bloom'],
    sources: [{ label: 'Handbook — Adjustments Glitch', url: `${HB}/adjustments/adjustments-glitch` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-glitch'], notes: { 'adj-filter': '필터 11종', 'adj-glitch': 'Glitch' } }
  },
  {
    id: 'adj-halftone', cat: 'adjustments', ko: 'Halftone — 망점 인쇄 효과', en: 'Halftone',
    path: ['Adjustments', 'Halftone'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Halftone이 잡지·신문 같은 망점 인쇄 효과를 만든다고 확인했다. 세부 옵션은 대조하지 않았다.',
    purpose: '인쇄물의 망점처럼 점 무늬로 그림을 표현한다.',
    easy: 'Halftone을 탭하고 강도를 올리면 그림이 점 무늬로 바뀐다.',
    entry: ['Adjustments → Halftone을 탭한다.'],
    steps: ['Halftone을 탭한다.', '점의 크기와 강도를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '망점 효과의 세기.' }, { n: '점 크기', d: '점 무늬의 굵기.' }],
    cautions: ['얼굴처럼 작은 디테일이 많은 부분은 점 크기를 줄여야 형태가 남는다.'],
    related: ['adj-noise', 'adj-glitch'],
    sources: [{ label: 'Handbook — Adjustments Halftone', url: `${HB}/adjustments/halftone` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-halftone'], notes: { 'adj-filter': '필터 11종', 'adj-halftone': 'Halftone' } }
  },
  {
    id: 'adj-chromatic', cat: 'adjustments', ko: 'Chromatic Aberration — 색 어긋남', en: 'Chromatic Aberration',
    path: ['Adjustments', 'Chromatic Aberration'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Chromatic Aberration이 R·B 평면을 어긋나게 해 카메라 렌즈의 색수차를 흉내 낸다고 확인했다.',
    purpose: '빨강·파랑이 살짝 어긋나 보이게 해 렌즈 느낌을 만든다.',
    easy: 'Chromatic Aberration을 탭하고 강도를 올리면 가장자리에서 색이 어긋난다.',
    entry: ['Adjustments → Chromatic Aberration을 탭한다.'],
    steps: ['Chromatic Aberration을 탭한다.', '강도를 조절한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '강도', d: '색 평면이 어긋나는 정도.' }],
    cautions: ['과하게 쓰면 눈이 피로해 보인다.'],
    related: ['adj-glitch', 'adj-bloom'],
    sources: [{ label: 'Handbook — Chromatic Aberration', url: `${HB}/adjustments/chromatic-aberration` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-chroma'], notes: { 'adj-filter': '필터 11종', 'adj-chroma': 'Chromatic Aberration' } }
  },
  {
    id: 'adjust-liquify', cat: 'adjustments', ko: 'Liquify — 픽셀을 밀고 비틀기', en: 'Liquify',
    path: ['Adjustments', 'Liquify'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Liquify가 레이어의 픽셀을 변형해 왜곡 효과를 만든다고 확인했다. 모드 버튼의 개별 이름과 재구성 기능의 세부 동작은 개별 페이지에서 대조하지 않아 일부 확인으로 표시한다.',
    purpose: '그림을 손으로 잡아 늘리거나 비틀어 모양을 바꾼다.',
    easy: 'Liquify를 열면 원하는 변형 방식을 고르고 캔버스를 문지르거나 눌러 모양을 바꾼다. Reconstruct로 일부를 되돌릴 수 있다.',
    entry: ['Adjustments → Liquify를 탭한다.'],
    steps: ['Liquify를 탭한다.', '변형 방식을 고른다.', '강도를 정하고 캔버스를 밀거나 눌러 형태를 바꾼다.', '캔버스를 탭해 확정한다.'],
    settings: [
      { n: '변형 모드', d: '누르기·당기기·회전 등 원하는 변형을 고르는 버튼이 있다(개별 명칭은 확인 필요).' },
      { n: '강도', d: '변형이 적용되는 세기.' },
      { n: 'Reconstruct', d: '변형의 일부를 되돌리는 기능(세부 동작은 확인 필요).' }
    ],
    cautions: ['변형이 마음에 들지 않으면 확정 전에 캔버스 밖으로 나가지 말고 Undo를 쓴다.', 'Liquify 확정 후에는 원래 픽셀로 되돌리기 어렵다.'],
    related: ['transform-warp', 'guides-quickshape'],
    sources: [{ label: 'Handbook — Adjustments Liquify', url: `${HB}/adjustments/adjustments-liquify` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-liquify'], notes: { 'adj-filter': '필터 11종', 'adj-liquify': 'Liquify' } }
  },
  {
    id: 'adj-clone', cat: 'adjustments', ko: 'Clone — 다른 부분 복제하기', en: 'Clone',
    path: ['Adjustments', 'Clone'], status: 'partial',
    verifyNote: '5.4 Adjustments Interface 페이지에서 Clone이 한 부분을 다른 부분에 복제하거나 교체한다고 확인했다. 세부 조작은 개별 페이지에서 대조하지 않았다.',
    purpose: '그림의 한 부분을 다른 곳에 복사해 지우거나 채운다.',
    easy: 'Clone을 열고 기준이 되는 지점을 정한 뒤, 바꾸려는 곳을 칠하면 그 부분이 복제된다.',
    entry: ['Adjustments → Clone을 탭한다.'],
    steps: ['Clone을 탭한다.', '복사할 기준 지점을 정한다.', '바꾸려는 곳을 칠해 복제한다.', '캔버스를 탭해 확정한다.'],
    settings: [{ n: '기준 지점', d: '복사해 올 원본 위치.' }, { n: '브러시 크기', d: '복제가 적용되는 범위.' }],
    cautions: ['경계가 보이지 않게 하려면 브러시를 부드럽게 조절한다.'],
    related: ['adjust-liquify', 'adj-noise'],
    sources: [{ label: 'Handbook — Adjustments Clone', url: `${HB}/adjustments/adjustments-clone` }],
    screen: { panel: 'adjust', hl: ['adj-filter', 'adj-clone'], notes: { 'adj-filter': '필터 11종', 'adj-clone': 'Clone' } }
  }
];
