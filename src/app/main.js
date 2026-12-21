/* 앱 진입점 — 셸 구성, 라우팅, 서비스 워커 등록 */
import { APP_META, validateContent, applyContentBundle, setActiveFeatures, contentManifest } from '../content/index.js';
import { getState } from './state.js';
import { installGlobalHandlers, setLogContext, recordError } from '../utils/logs.js';
import { $ } from '../utils/dom.js';
import { showBanner, syncBannerHeight } from './banner.js';
import { shellHTML, bindShell, renderRoute, applyTheme, showOnboarding } from './views.js';

const OVERRIDE_KEY = 'procreate-guide.content.v1';

/* 저장된 콘텐츠 갱신본이 있으면 무결성 검사 후 적용, 실패하면 내장 콘텐츠로 자동 복구 */
function applyStoredOverride() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(OVERRIDE_KEY) || 'null'); } catch { raw = null; }
  if (!raw) return;
  try {
    const v = validateContent(raw);
    if (!v.ok) throw new Error(v.errors.slice(0, 2).join(' / '));
    const bundle = applyContentBundle(raw, raw.mode || 'full');
    setActiveFeatures(bundle.features);
  } catch (e) {
    localStorage.removeItem(OVERRIDE_KEY);
    recordError('content', '저장된 콘텐츠 갱신본이 손상되어 내장 콘텐츠로 되돌렸습니다.', { detail: String(e && e.message) });
  }
}

function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) {
            showBanner('새 버전이 준비되었습니다. 새로고침하면 적용됩니다.', 'info', {
              label: '새로고침', run: () => location.reload()
            });
          }
        });
      });
    }).catch(e => recordError('network', '서비스 워커 등록 실패', { detail: String(e && e.message) }));
  });
}

function boot() {
  applyStoredOverride();
  const st = getState();
  applyTheme(st.settings.theme);
  installGlobalHandlers();
  setLogContext({ appVersion: APP_META.appVersion, contentVersion: APP_META.contentVersion });

  const app = $('#app');
  app.innerHTML = shellHTML();
  bindShell();
  syncBannerHeight();

  if (!st.settings.onboarded) showOnboarding();
  if (!navigator.onLine) showBanner('오프라인 상태입니다. 저장된 콘텐츠로 계속 사용할 수 있습니다.', 'warn');
  window.addEventListener('online', () => showBanner('다시 온라인 상태입니다.', 'ok', null, 2400));
  window.addEventListener('offline', () => showBanner('오프라인 상태입니다. 저장된 콘텐츠로 계속 사용할 수 있습니다.', 'warn', null, 3000));

  window.addEventListener('hashchange', safeRender);
  window.addEventListener('resize', debounce(renderRoute, 200));
  safeRender();
  registerSW();

  // 개발/검증용: 콘텐츠 매니페스트를 콘솔에서 확인
  if (location.search.includes('debug')) console.info('content', contentManifest());
}

function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }

function safeRender() {
  try { renderRoute(); } catch (e) {
    recordError('render', '화면을 그리지 못했습니다.', { detail: String((e && e.stack) || e).slice(0, 300) });
    const main = $('#view');
    if (main) main.innerHTML = '<div class="empty" style="margin:24px"><h3>화면을 표시하지 못했습니다.</h3><p>다른 항목을 선택하거나 새로고침해 주세요.</p></div>';
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
