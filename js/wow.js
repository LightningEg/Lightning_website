// The wow moment, as a tally (UX-2026.12.05.32; it replaced the GSAP scroll fly-in of UX-2026.10.06.05).
// When the many-places tiles come into view, each tile in turn lights up where it stands while the counter above
// adds its amount and its line names it; the run ends on the counter's data-t-done ("Counted as one").
// It plays once, in about 2 seconds, by time and not by scroll: nothing sticks, nothing leaves, and the line always
// names what the figure has just added. No library. <body data-wow-always> (Home, owner's choice 2026-10-06: small
// motion) plays it with reduce motion on too; any other page skips it then. Without the script, or for crawlers,
// the card shows the total as written and the tiles stand still.
(() => {
  const stage = document.querySelector('.t-stage');
  if (!stage || !('IntersectionObserver' in window)) return;
  if (/bot|crawl|spider|slurp|inspectiontool|bingpreview|facebookexternalhit/i.test(navigator.userAgent)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && !('wowAlways' in document.body.dataset)) return;

  const ar = document.documentElement.lang.startsWith('ar');
  const counter = stage.querySelector('.t-count');
  const sumEl = counter.querySelector('[data-t-sum]'), line = counter.querySelector('[data-t-line]');
  const format = new Intl.NumberFormat(ar ? 'ar-EG' : 'en-EG', {maximumFractionDigits: 0});
  const digits = s => Number(s.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[^0-9]/g, ''));
  const tiles = [...stage.querySelectorAll('.kpi')].map(el => ({
    el, name: el.querySelector('.lbl').textContent, value: digits(el.querySelector('.fig').firstChild.textContent),
  }));
  const total = sumEl.textContent;
  const done = counter.dataset.tDone || (ar ? 'محسوبين كأنهم مكان واحد' : 'Counted as one');
  const STEP = 420, EASE = t => 1 - Math.pow(1 - t, 3);

  stage.classList.add('is-armed'); // tiles wait, a little quieter, for their turn
  // Below the screen, the figure starts at 0 now, so nobody sees the total drop to 0 as the tally begins
  if (stage.getBoundingClientRect().top > innerHeight) sumEl.textContent = format.format(0);

  const finish = () => {
    sumEl.textContent = total; // end on the page's own text, so the figure matches what is written (B07)
    line.textContent = done;
    counter.classList.add('is-done');
  };
  const play = () => {
    let sum = 0;
    sumEl.textContent = format.format(0);
    tiles.forEach((t, i) => setTimeout(() => {
      t.el.classList.add('is-counted');
      line.textContent = `+${format.format(t.value)} · ${t.name}`;
      const from = sum, to = sum + t.value, t0 = performance.now();
      sum = to;
      const tick = now => {
        const p = Math.min(1, (now - t0) / (STEP - 60));
        sumEl.textContent = format.format(Math.round(from + (to - from) * EASE(p)));
        if (p < 1) requestAnimationFrame(tick);
        else if (i === tiles.length - 1) finish();
      };
      requestAnimationFrame(tick);
    }, 150 + i * STEP));
  };

  const seen = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    seen.disconnect();
    play();
  }, {threshold: 0.5});
  seen.observe(stage.querySelector('.d-tiles'));
})();
