/* BB-Spill – tegner BB-skrift og snøfnugg i bakgrunnen. */
{
  const bg = document.createElement('div');
  bg.className = 'jul-bg';
  bg.setAttribute('aria-hidden', 'true');
  document.body.prepend(bg);
  const flake = '<svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
    [0, 60, 120].map(a => `<g transform="rotate(${a})"><path d="M0-10V10M-3-7 0-4 3-7M-3 7 0 4 3 7"/></g>`).join('') + '</svg>';
  let lastW = 0;
  const draw = () => {
    const W = innerWidth, H = innerHeight;
    if (Math.abs(W - lastW) < 40 && bg.childElementCount) return;
    lastW = W;
    const step = W < 600 ? 150 : 210, rows = Math.ceil(H / 120) + 1, cols = Math.ceil(W / step) + 1;
    let html = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = c * step + (r % 2 ? step / 2 : 0) - 40, y = r * 120 - 20;
      html += `<span class="bb" style="left:${x}px;top:${y}px">BB</span>`;
    }
    const n = W < 600 ? 14 : 26;
    for (let i = 0; i < n; i++) {
      const s = 10 + Math.random() * 14, d = 14 + Math.random() * 18;
      html += `<span class="sn" style="left:${(Math.random() * 100).toFixed(1)}vw;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;animation-duration:${d.toFixed(1)}s;animation-delay:-${(Math.random() * d).toFixed(1)}s">${flake}</span>`;
    }
    bg.innerHTML = html;
  };
  draw();
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 200); });
}
