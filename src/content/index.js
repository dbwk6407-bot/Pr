/* 콘텐츠 집계 · 정규화 · 통합 검색
   - 모든 기능 데이터는 content/features/*.js 에서 가져온다.
   - 앱 코드는 이 모듈만 참조하므로, 콘텐츠 파일만 교체하면 설명을 갱신할 수 있다.
   - 스키마 버전과 호환성 검사는 validateContent() / applyContentPatch() 에서 담당한다. */
import { CATEGORIES, STATUS, MEDIA_KIND, VERSIONS, APP_META } from './registry.js';
import { GESTURES, GESTURE_BY_ID } from './gestures.js';
import { features as fInterface } from './features/interface.js';
import { features as fBrushes } from './features/brushes.js';
import { features as fColors } from './features/colors.js';
import { features as fLayers } from './features/layers.js';
import { features as fEdit } from './features/edit.js';
import { features as fAdjust } from './features/adjustments.js';
import { features as fPrefs } from './features/prefs.js';

export const SCHEMA_VERSION = 1;
export { CATEGORIES, STATUS, MEDIA_KIND, VERSIONS, APP_META, GESTURES, GESTURE_BY_ID };

const RAW = [...fInterface, ...fBrushes, ...fColors, ...fLayers, ...fEdit, ...fAdjust, ...fPrefs];

/* id 별칭 — 콘텐츠에서 참조하는 짧은 이름을 실제 기능 id로 연결 */
const ALIAS = {
  'gslider-id': 'g-slider',
  'adj-blur': 'adjust-blur',
  'adj-liquify': 'adjust-liquify',
  'layers-select': 'sel-layer-select',
  'transform-flip': 'transform-snapping',
  'guides-rotational': 'guides-symmetry'
};

const arr = v => (Array.isArray(v) ? v : []);
const normStep = s => (typeof s === 'string' ? { t: s } : s || { t: '' });

function normalizeFeature(p, idx) {
  const status = ['verified', 'partial', 'unverified'].includes(p.status) ? p.status : 'partial';
  const out = {
    id: p.id,
    cat: p.cat,
    ko: p.ko || p.id,
    en: p.en || '',
    path: arr(p.path),
    status,
    verifyNote: p.verifyNote || '검증 범위 메모가 등록되어 있지 않습니다.',
    purpose: p.purpose || '',
    easy: p.easy || '',
    entry: arr(p.entry).map(normStep),
    steps: arr(p.steps).map(normStep),
    settings: arr(p.settings).map(s => ({ n: s.n || '', d: s.d || '', v: s.v || '' })),
    cautions: arr(p.cautions),
    mistakes: arr(p.mistakes),
    similar: arr(p.similar).map(s => (typeof s === 'string' ? { n: s, d: '' } : s)),
    related: arr(p.related).filter(Boolean),
    sources: arr(p.sources).filter(s => s && s.url),
    screen: p.screen || null,
    order: p.order != null ? p.order : idx,
    version: p.version || APP_META.baseVersion,
    contentVersion: APP_META.contentVersion,
    searchTerms: arr(p.terms)
  };
  return out;
}

/** 기능 목록 정리: 중복 id 제거, related 별칭 해석, 관계 양방향 연결 */
function buildFeatures(raw) {
  const seen = new Set();
  const list = [];
  raw.forEach((p, i) => {
    if (!p || !p.id || seen.has(p.id)) return;
    seen.add(p.id);
    list.push(normalizeFeature(p, i));
  });
  const ids = new Set(list.map(f => f.id));
  const byId = new Map(list.map(f => [f.id, f]));

  list.forEach(f => {
    const resolved = [];
    f.related.forEach(r => {
      const id = ALIAS[r] || r;
      if (ids.has(id) && id !== f.id && !resolved.includes(id)) resolved.push(id);
    });
    f.related = resolved;
  });

  // 양방향 연결 (요청서 §7 관련 기능 간 양방향 연결)
  list.forEach(f => {
    f.related.forEach(rid => {
      const other = byId.get(rid);
      if (other && !other.related.includes(f.id)) other.related.push(f.id);
    });
  });
  return list;
}

export let FEATURES = buildFeatures(RAW);
export let FEATURE_BY_ID = Object.fromEntries(FEATURES.map(f => [f.id, f]));
export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

/** 콘텐츠 갱신을 적용할 때 활성 목록을 통째로 교체한다. (내장 기본 목록은 그대로 남는다) */
export function setActiveFeatures(list) {
  FEATURES = list;
  FEATURE_BY_ID = Object.fromEntries(list.map(f => [f.id, f]));
  HAY.clear();
}

export const featuresByCat = cid => FEATURES.filter(f => f.cat === cid);

export function categoryCounts() {
  const m = {};
  FEATURES.forEach(f => { m[f.cat] = (m[f.cat] || 0) + 1; });
  return m;
}

export function contentStats() {
  const byStatus = { verified: 0, partial: 0, unverified: 0 };
  FEATURES.forEach(f => { byStatus[f.status] = (byStatus[f.status] || 0) + 1; });
  return {
    features: FEATURES.length,
    categories: CATEGORIES.length,
    gestures: GESTURES.length,
    byStatus
  };
}

/* ------------------------------------------------------------------ 검색 */
const NORM = s => String(s == null ? '' : s).toLowerCase().replace(/[\s·_\-()/&.,'"<>:]/g, '');

/* 한글 ↔ 영문 동의어 확장 (요청서 §7 한국어·영문 통합 검색)
   값은 실제 데이터에 등장하는 영문/한글 표기를 중심으로 넣었다. */
const SYNONYMS = {
  '알파잠금': ['alpha lock', 'alpha'], '알파': ['alpha'], '잠금': ['lock', 'alpha'],
  '클리핑': ['clipping mask', 'clipping'], '마스크': ['mask'], '레이어마스크': ['layer mask', 'mask'],
  '레퍼런스': ['reference'], '참조': ['reference'],
  '혼합': ['blend'], '블렌드': ['blend'], '블렌딩': ['blend', 'blending'],
  '불투명도': ['opacity'], '크기': ['size'], '굵기': ['size'],
  '제스처': ['gesture'], '손가락': ['tap', 'finger'], '손떨림': ['stabilization', 'smoothing'],
  '보정': ['stabilization', 'adjustments'], '안정화': ['stabilization'],
  '지우개': ['erase', 'eraser'], '문지르기': ['smudge'], '스머지': ['smudge'],
  '색조': ['hue'], '채도': ['saturation'], '명도': ['brightness'], '밝기': ['brightness', 'value'],
  '곡선': ['curves'], '그라데이션': ['gradient'], '색균형': ['color balance'], '색상균형': ['color balance'],
  '블러': ['blur'], '흐림': ['blur'], '흐리게': ['blur'], '선명': ['sharpen'], '선명하게': ['sharpen'],
  '노이즈': ['noise'], '입자': ['noise', 'grain'], '질감': ['grain', 'texture'], '텍스처': ['grain'],
  '액체화': ['liquify'], '복제': ['clone', 'duplicate'], '클론': ['clone'],
  '선택': ['selection', 'select'], '변형': ['transform'], '이동': ['transform', 'move'],
  '회전': ['rotate', 'rotation'], '기울': ['distort', 'tilt'], '뒤집기': ['flip', 'invert'],
  '대칭': ['symmetry'], '투시': ['perspective'], '원근': ['perspective'], '격자': ['grid'], '화격자': ['grid'],
  '가이드': ['guide'], '보조': ['assist'],
  '브러시': ['brush'], '스튜디오': ['studio'], '팔레트': ['palette'], '스와치': ['swatch'],
  '채우기': ['fill', 'colordrop'], '스포이드': ['eyedropper'], '드롭': ['colordrop'],
  '퀵메뉴': ['quickmenu'], '빠른메뉴': ['quickmenu'],
  '레이어': ['layer'], '그룹': ['group'], '병합': ['merge'], '합치기': ['merge'],
  '캔버스': ['canvas'], '자르기': ['crop'], '크롭': ['crop'], '크기조정': ['resize'],
  '단축키': ['keyboard', 'shortcut'], '키보드': ['keyboard'],
  '손가락두개': ['two-finger'], '두손가락': ['two-finger'], '세손가락': ['three-finger'], '네손가락': ['four-finger']
};

const STOP = new Set(['의', '를', '을', '이', '가', '은', '는', '에', '와', '과', '로', '으로', '방법', '기능', '어떻게', '뭐', '뭔가요']);
const tokenize = s => String(s || '').toLowerCase().split(/[^0-9a-z가-힣]+/).filter(w => w.length > 1 && !STOP.has(w));

function haystackOf(f) {
  const cat = CATEGORY_BY_ID[f.cat];
  return NORM([
    f.ko, f.en, f.id, cat ? cat.ko : '', cat ? cat.en : '',
    f.purpose, f.easy, f.verifyNote,
    ...f.path, ...f.entry.map(e => e.t), ...f.steps.map(s => s.t),
    ...f.settings.map(s => `${s.n} ${s.d}`), ...f.cautions, ...f.mistakes,
    ...f.similar.map(s => `${s.n} ${s.d}`), ...f.searchTerms
  ].join(' '));
}

const HAY = new Map();
const ensureIndex = () => {
  if (HAY.size === FEATURES.length && HAY.size) return;
  HAY.clear();
  FEATURES.forEach(f => HAY.set(f.id, haystackOf(f)));
};

export function expandTerms(q) {
  const words = tokenize(q);
  const out = new Set(words);
  words.forEach(w => {
    Object.entries(SYNONYMS).forEach(([ko, ens]) => {
      if (w.includes(ko) || ko.includes(w)) ens.forEach(e => out.add(e));
    });
    if (/^[a-z]+$/.test(w)) {
      Object.entries(SYNONYMS).forEach(([ko, ens]) => {
        if (ens.some(e => e.startsWith(w) || w.startsWith(e.split(' ')[0]))) out.add(ko);
      });
    }
  });
  return [...out];
}

const scoreFeature = (f, terms, rawWords) => {
  ensureIndex();
  const h = HAY.get(f.id) || '';
  const ko = NORM(f.ko), en = NORM(f.en);
  let score = 0;
  terms.forEach(t => {
    const nt = NORM(t);
    if (!nt) return;
    if (ko === nt || en === nt) score += 40;
    else if (ko.startsWith(nt) || en.startsWith(nt)) score += 18;
    else if (ko.includes(nt) || en.includes(nt)) score += 12;
    else if (h.includes(nt)) score += 3;
  });
  // 모든 검색어가 이름/본문에 하나라도 걸려야 통과
  const hit = rawWords.some(w => {
    const nw = NORM(w);
    return nw && (h.includes(nw) || ko.includes(nw) || en.includes(nw) || terms.some(t => h.includes(NORM(t))));
  });
  return hit ? score : 0;
};

/* 결과 유형: feature / menu / gesture / setting (요청서 §7 결과 구분) */
export function searchAll(query, filters = {}) {
  const q = String(query || '').trim();
  const result = { feature: [], menu: [], gesture: [], setting: [], total: 0 };
  if (!q) return result;

  const rawWords = tokenize(q);
  const terms = expandTerms(q);
  const fStatus = arr(filters.status);
  const fCats = arr(filters.cat);
  const fTypes = arr(filters.type);

  // 기능
  let feats = FEATURES.map(f => ({ f, s: scoreFeature(f, terms, rawWords) }))
    .filter(r => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .map(r => r.f);

  // 메뉴 경로 일치
  const menuHits = FEATURES.filter(f => {
    const pathStr = NORM(f.path.join(' '));
    return rawWords.some(w => pathStr.includes(NORM(w))) || terms.some(t => pathStr.includes(NORM(t)));
  });

  // 제스처
  const gHits = GESTURES.filter(g => {
    const s = NORM(`${g.ko} ${g.en} ${g.result}`);
    return rawWords.some(w => s.includes(NORM(w))) || terms.some(t => s.includes(NORM(t)));
  });

  // 설정 항목
  const sHits = [];
  FEATURES.forEach(f => {
    f.settings.forEach(st => {
      const s = NORM(`${st.n} ${st.d}`);
      if (rawWords.some(w => s.includes(NORM(w))) || terms.some(t => s.includes(NORM(t)))) {
        sHits.push({ feature: f, n: st.n, d: st.d });
      }
    });
  });

  const passCat = f => !fCats.length || fCats.includes(f.cat);
  const passStatus = f => !fStatus.length || fStatus.includes(f.status);

  result.feature = feats.filter(f => passCat(f) && passStatus(f));
  result.menu = menuHits.filter(f => passCat(f) && passStatus(f));
  result.gesture = gHits;
  result.setting = sHits.filter(x => passCat(x.feature) && passStatus(x.feature));

  if (fTypes.length) {
    ['feature', 'menu', 'gesture', 'setting'].forEach(k => { if (!fTypes.includes(k)) result[k] = []; });
  }
  result.total = result.feature.length + result.menu.length + result.gesture.length + result.setting.length;
  return result;
}

/* 자동완성 — 기능명·메뉴명 대상 (요청서 §7) */
export function autocomplete(query, limit = 8) {
  const q = NORM(query);
  if (!q) return [];
  const out = [];
  const push = (kind, label, sub, id, score) => out.push({ kind, label, sub, id, score });
  FEATURES.forEach(f => {
    const ko = NORM(f.ko), en = NORM(f.en);
    if (ko.startsWith(q)) push('feature', f.ko, f.en, f.id, 100);
    else if (ko.includes(q)) push('feature', f.ko, f.en, f.id, 60);
    else if (en.startsWith(q)) push('feature', f.ko, f.en, f.id, 90);
    else if (en.includes(q)) push('feature', f.ko, f.en, f.id, 50);
    const path = f.path.join(' › ');
    if (NORM(path).includes(q) && !ko.includes(q) && !en.includes(q)) {
      push('menu', path, f.ko, f.id, 30);
    }
  });
  CATEGORIES.forEach(c => {
    if (NORM(c.ko).includes(q) || NORM(c.en).includes(q)) push('category', c.ko, c.en, c.id, 40);
  });
  const seen = new Set();
  return out.sort((a, b) => b.score - a.score)
    .filter(r => { const k = r.kind + r.id + r.label; if (seen.has(k)) return false; seen.add(k); return true; })
    .slice(0, limit);
}

/* 오타·유사 표현 기반 대체 검색어 + 의미상 관련 기능 추천 (오프라인 동작) */
function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m || !n) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const VOCAB = (() => {
  const set = new Set();
  FEATURES.forEach(f => {
    tokenize(f.ko).forEach(w => set.add(w));
    tokenize(f.en).forEach(w => set.add(w));
    f.settings.forEach(s => tokenize(s.n).forEach(w => set.add(w)));
  });
  Object.keys(SYNONYMS).forEach(k => set.add(k));
  return [...set];
})();

export function suggestions(query) {
  const words = tokenize(query);
  const terms = [];
  const wordSet = new Set();
  words.forEach(w => {
    const nw = NORM(w);
    if (!nw) return;
    let best = null, bestD = 999;
    VOCAB.forEach(v => {
      if (v.length < 2) return;
      const d = levenshtein(nw, NORM(v));
      const limit = Math.max(1, Math.floor(Math.max(nw.length, v.length) / 3));
      if (d <= limit && d < bestD) { bestD = d; best = v; }
    });
    if (best && !wordSet.has(best)) { wordSet.add(best); terms.push(best); }
  });
  Object.keys(SYNONYMS).forEach(ko => {
    const q = NORM(query);
    if (q && (ko.includes(q) || q.includes(ko))) {
      SYNONYMS[ko].forEach(e => { if (!wordSet.has(e)) { wordSet.add(e); terms.push(e); } });
    }
  });

  const related = new Set();
  terms.forEach(t => {
    const res = searchAll(t, {});
    res.feature.slice(0, 4).forEach(f => related.add(f.id));
    res.gesture.slice(0, 2).forEach(g => related.add('gesture:' + g.id));
  });
  if (!related.size) {
    // 그래도 없으면 가장 비슷한 이름의 기능을 제안
    FEATURES.forEach(f => {
      const d = Math.min(...words.map(w => levenshtein(NORM(w), NORM(f.ko))));
      if (d <= 3) related.add(f.id);
    });
  }
  return {
    terms: terms.slice(0, 5),
    features: [...related].filter(x => !x.startsWith('gesture:')).slice(0, 6).map(id => FEATURE_BY_ID[id]).filter(Boolean),
    gestures: [...related].filter(x => x.startsWith('gesture:')).slice(0, 3).map(x => GESTURE_BY_ID[x.slice(8)]).filter(Boolean)
  };
}

/* ------------------------------------------------------------------ 데이터 무결성/업데이트 */
export function validateContent(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') return { ok: false, errors: ['payload가 객체가 아님'] };
  const schema = payload.schemaVersion != null ? payload.schemaVersion : payload.schema;
  if (schema !== SCHEMA_VERSION) errors.push(`스키마 버전 불일치: 기대 ${SCHEMA_VERSION}, 실제 ${schema}`);
  const items = arr(payload.features);
  if (!items.length) errors.push('features 배열이 비어 있음');
  const validCat = new Set(CATEGORIES.map(c => c.id));
  items.forEach((f, i) => {
    if (!f || typeof f.id !== 'string') { errors.push(`features[${i}].id 없음`); return; }
    if (!f.ko) errors.push(`${f.id}: ko 없음`);
    if (!validCat.has(f.cat)) errors.push(`${f.id}: 알 수 없는 카테고리 ${f.cat}`);
    if (!['verified', 'partial', 'unverified'].includes(f.status)) errors.push(`${f.id}: status 값이 올바르지 않음(${f.status})`);
  });
  const ids = items.map(f => f && f.id);
  const dupe = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dupe.length) errors.push(`중복 id: ${[...new Set(dupe)].join(', ')}`);
  return { ok: errors.length === 0, errors, count: items.length };
}

/** 콘텐츠 갱신 적용(전체 교체 또는 변경분) — 기존 데이터는 호출자가 먼저 백업한다. */
export function applyContentBundle(payload, mode = 'full') {
  const v = validateContent(payload);
  if (!v.ok) throw new Error('콘텐츠 검증 실패: ' + v.errors.slice(0, 4).join(' / '));
  const incoming = arr(payload.features);
  let merged;
  if (mode === 'full') {
    merged = buildFeatures(incoming);
  } else {
    const map = new Map(FEATURES.map(f => [f.id, f]));
    incoming.forEach(f => map.set(f.id, { ...(map.get(f.id) || {}), ...f }));
    merged = buildFeatures([...map.values()]);
  }
  return { features: merged, count: merged.length, contentVersion: payload.contentVersion || null };
}

export const contentManifest = () => ({
  appVersion: APP_META.appVersion,
  contentVersion: APP_META.contentVersion,
  schemaVersion: SCHEMA_VERSION,
  baseVersion: APP_META.baseVersion,
  generatedFrom: 'src/content/features/*.js',
  stats: contentStats()
});
