(() => {
  const canvas = document.getElementById('signal-canvas');
  const toggle = document.getElementById('motion-toggle');
  if (!canvas || !toggle) return;

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const state = { width: 0, height: 0, ratio: 1, time: 0, paused: reducedMotion.matches, frame: 0, points: [] };
  const colors = [[145, 112, 255], [94, 222, 222], [225, 135, 216]];

  function resize() {
    state.ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = Math.round(state.width * state.ratio);
    canvas.height = Math.round(state.height * state.ratio);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;
    context.setTransform(state.ratio, 0, 0, state.ratio, 0, 0);
    const count = Math.min(44, Math.max(19, Math.round((state.width * state.height) / 26500)));
    state.points = Array.from({ length: count }, (_, index) => ({
      seed: index * 17.371 + 2.18,
      x: ((index * 73.7) % 100) / 100,
      y: ((index * 43.9 + 13) % 100) / 100,
      size: 0.7 + ((index * 13) % 12) / 10,
      color: colors[index % colors.length]
    }));
    draw(0);
  }

  function draw(delta) {
    const { width, height } = state;
    context.clearRect(0, 0, width, height);
    state.time += delta * 0.00017;
    const t = state.time;
    const points = state.points.map((point) => {
      const x = point.x * width + Math.sin(t + point.seed) * 22 + Math.cos(t * 0.53 + point.seed) * 9;
      const y = point.y * height + Math.cos(t * 0.8 + point.seed * 1.3) * 16;
      return { ...point, px: x, py: y };
    });

    // Sparse signal links form and fade as the field drifts.
    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const dx = a.px - b.px;
        const dy = a.py - b.py;
        const distance = Math.hypot(dx, dy);
        if (distance < 118) {
          const alpha = (1 - distance / 118) * 0.095;
          context.strokeStyle = `rgba(128, 158, 208, ${alpha})`;
          context.lineWidth = 0.65;
          context.beginPath();
          context.moveTo(a.px, a.py);
          context.lineTo(b.px, b.py);
          context.stroke();
        }
      }
    }

    points.forEach((point) => {
      const pulse = 0.55 + 0.45 * Math.sin(t * 2 + point.seed);
      const [red, green, blue] = point.color;
      context.beginPath();
      context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${0.2 + pulse * 0.48})`;
      context.arc(point.px, point.py, point.size * (0.7 + pulse * 0.38), 0, Math.PI * 2);
      context.fill();
      if (point.size > 1.4 && pulse > 0.78) {
        context.beginPath();
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${0.045 * pulse})`;
        context.arc(point.px, point.py, point.size * 7, 0, Math.PI * 2);
        context.fill();
      }
    });
  }

  function animate(now) {
    if (state.paused || document.hidden) {
      state.frame = 0;
      return;
    }
    draw(Math.min(34, now - (state.last || now)));
    state.last = now;
    state.frame = window.requestAnimationFrame(animate);
  }

  function syncButton() {
    const paused = state.paused;
    document.body.classList.toggle('motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Play background animation' : 'Pause background animation');
    toggle.querySelector('.motion-icon').textContent = paused ? '▶' : 'Ⅱ';
    toggle.querySelector('.motion-label').textContent = paused ? 'Play motion' : 'Pause motion';
  }

  function setPaused(paused) {
    state.paused = paused;
    if (state.frame) window.cancelAnimationFrame(state.frame);
    state.frame = 0;
    syncButton();
    if (!paused && !document.hidden) state.frame = window.requestAnimationFrame(animate);
    else draw(0);
  }

  toggle.addEventListener('click', () => setPaused(!state.paused));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.frame) {
      window.cancelAnimationFrame(state.frame);
      state.frame = 0;
    } else if (!document.hidden && !state.paused) {
      state.frame = window.requestAnimationFrame(animate);
    }
  });
  reducedMotion.addEventListener?.('change', (event) => setPaused(event.matches));
  window.addEventListener('resize', resize, { passive: true });
  resize();
  syncButton();
  if (!state.paused) state.frame = window.requestAnimationFrame(animate);
})();
