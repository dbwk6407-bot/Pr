/* 상단 안내 배너 */
export function showBanner(text, kind = 'info', action = null, ms = 0) {
  const host = document.getElementById('banners');
  if (!host) return;
  const node = document.createElement('div');
  node.className = `banner is-${kind}`;
  const span = document.createElement('span');
  span.className = 'grow';
  span.textContent = text;
  node.appendChild(span);
  if (action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = action.label;
    b.addEventListener('click', () => { action.run(); node.remove(); syncBannerHeight(host); });
    node.appendChild(b);
  }
  const x = document.createElement('button');
  x.type = 'button';
  x.textContent = '닫기';
  x.addEventListener('click', () => { node.remove(); syncBannerHeight(host); });
  node.appendChild(x);
  host.appendChild(node);
  syncBannerHeight(host);
  if (ms) setTimeout(() => { node.remove(); syncBannerHeight(host); }, ms);
}

export function syncBannerHeight(host = document.getElementById('banners')) {
  if (!host) return;
  document.documentElement.style.setProperty('--banner-h', `${host.offsetHeight}px`);
}
