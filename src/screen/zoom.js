/* 화면 패널 확대/축소/이동 — 터치(핀치·드래그), 마우스(휠·드래그), 버튼 지원 */
export function attachZoom(stage, layer) {
  let z = 1, x = 0, y = 0;
  const MIN = 0.6, MAX = 3.2;
  const pointers = new Map();
  let startDist = 0, startZ = 1, panning = false, lastX = 0, lastY = 0, moved = false;

  const apply = () => { layer.style.transform = `translate(${x}px, ${y}px) scale(${z})`; };
  const clampZ = v => Math.min(MAX, Math.max(MIN, v));

  function zoomAt(factor, cx, cy) {
    const rect = stage.getBoundingClientRect();
    const px = cx - rect.left, py = cy - rect.top;
    const nz = clampZ(z * factor);
    const k = nz / z;
    x = px - (px - x) * k;
    y = py - (py - y) * k;
    z = nz;
    apply();
  }

  function reset() { z = 1; x = 0; y = 0; apply(); }

  stage.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX, e.clientY);
  }, { passive: false });

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.pin')) return;      // 번호 핀은 클릭 대상
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.setPointerCapture(e.pointerId);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      startDist = Math.hypot(a.x - b.x, a.y - b.y);
      startZ = z;
    } else if (pointers.size === 1) {
      panning = true; moved = false;
      lastX = e.clientX; lastY = e.clientY;
      stage.style.cursor = 'grabbing';
    }
  });

  stage.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (startDist > 0) {
        const nz = clampZ(startZ * (dist / startDist));
        const rect = stage.getBoundingClientRect();
        zoomAt(nz / z, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      return;
    }
    if (panning) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      x += dx; y += dy; lastX = e.clientX; lastY = e.clientY;
      apply();
    }
  });

  const end = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) startDist = 0;
    if (pointers.size === 0) { panning = false; stage.style.cursor = 'grab'; }
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('dblclick', e => { if (!e.target.closest('.pin')) reset(); });

  stage.style.cursor = 'grab';
  apply();

  return {
    zoomIn: () => { const r = stage.getBoundingClientRect(); zoomAt(1.25, r.left + r.width / 2, r.top + r.height / 2); },
    zoomOut: () => { const r = stage.getBoundingClientRect(); zoomAt(1 / 1.25, r.left + r.width / 2, r.top + r.height / 2); },
    reset
  };
}

/* 좌우 나란히 보기 비율 조절(PC 가로 / iPad 가로) */
export function attachSplitter(splitter, split) {
  let dragging = false;
  const onMove = e => {
    if (!dragging) return;
    const rect = split.getBoundingClientRect();
    if (rect.width < 700) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    const v = Math.min(78, Math.max(28, pct));
    split.style.setProperty('--ratio', `${v}%`);
    return v;
  };
  splitter.addEventListener('pointerdown', e => {
    dragging = true; splitter.setPointerCapture(e.pointerId);
    splitter.style.background = 'transparent';
  });
  splitter.addEventListener('pointermove', e => { const v = onMove(e); if (v && dragSink) dragSink(v); });
  const stop = () => { dragging = false; };
  splitter.addEventListener('pointerup', stop);
  splitter.addEventListener('pointercancel', stop);
  let dragSink = null;
  return { onRatio: fn => { dragSink = fn; } };
}
