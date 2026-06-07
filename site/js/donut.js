/* ============================================================
   TERECHILLAS DEL CHOAPA — Gráfica de dona (Canvas API)
   Distribución del royalty: 20 / 20 / 10 / 50
   ============================================================ */

'use strict';

(function () {
  const SEGMENTOS = [
    { pct: 20, color: '#3A7D5C', colorClaro: '#EBF4EE' }, /* Verde Valle — Ecológico */
    { pct: 20, color: '#4A7EB5', colorClaro: '#EBF2FA' }, /* Azul Río — Social       */
    { pct: 10, color: '#C0603A', colorClaro: '#FAF0EB' }, /* Terracota — Reserva     */
    { pct: 50, color: '#8E8579', colorClaro: '#EDE6D5' }, /* Grafito cálido — Libre  */
  ];

  const TOTAL = SEGMENTOS.reduce((s, d) => s + d.pct, 0);
  const GAP   = 0.018; /* espacio angular entre segmentos (rad) */

  function getSize(canvas) {
    return canvas.getBoundingClientRect().width || canvas.offsetWidth || 300;
  }

  function draw(canvas, progress) {
    const dpr  = Math.min(window.devicePixelRatio || 1, 2);
    const size = getSize(canvas);

    canvas.width  = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width  = size + 'px';
    canvas.style.height = size + 'px';

    const ctx     = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const cx      = size / 2;
    const cy      = size / 2;
    const outerR  = size * 0.43;
    const innerR  = size * 0.26;

    let startAngle = -Math.PI / 2; /* comenzar desde las 12 */

    SEGMENTOS.forEach(seg => {
      const sweep = (seg.pct / TOTAL) * Math.PI * 2 * progress;
      const endAngle = startAngle + sweep - GAP * progress;

      /* Sombra suave en cada segmento */
      ctx.shadowColor   = 'rgba(0,0,0,0.08)';
      ctx.shadowBlur    = 6;
      ctx.shadowOffsetY = 2;

      ctx.beginPath();
      ctx.arc(cx, cy, outerR, startAngle, endAngle, false);
      ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
      ctx.closePath();

      ctx.fillStyle = seg.color;
      ctx.fill();

      /* Borde blanco entre segmentos */
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth   = 2.5;
      ctx.stroke();

      startAngle += (seg.pct / TOTAL) * Math.PI * 2 * progress;
    });

    /* Círculo de fondo del hueco */
    ctx.shadowColor = 'transparent';
    ctx.beginPath();
    ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    /* Sombra de profundidad en el anillo exterior */
    if (progress === 1) {
      const grad = ctx.createRadialGradient(cx, cy, outerR - 8, cx, cy, outerR + 8);
      grad.addColorStop(0, 'rgba(0,0,0,0.0)');
      grad.addColorStop(1, 'rgba(0,0,0,0.06)');
      ctx.beginPath();
      ctx.arc(cx, cy, outerR + 6, 0, Math.PI * 2);
      ctx.arc(cx, cy, outerR - 6, 0, Math.PI * 2, true);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  function animate(canvas) {
    let startTime = null;
    const duration = 1100; /* ms */

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function frame(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      draw(canvas, easeOutCubic(progress));
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function init() {
    const canvas = document.getElementById('donut-canvas');
    if (!canvas) return;

    /* Dibujar una vez para que no se vea vacío antes del scroll */
    draw(canvas, 0.001);

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          animate(canvas);
          observer.unobserve(canvas);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(canvas);

    /* Redibujar si cambia el tamaño de ventana */
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => draw(canvas, 1), 200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
