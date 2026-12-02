(() => {

  const A = document.getElementById('smoke'),
    B = document.getElementById('smoke2');
  const ca = A.getContext('2d'),
    cb = B.getContext('2d');
  let W, H, dpr;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    for (const c of [A, B]) {
      c.width = W * dpr;
      c.height = H * dpr
    }
    ca.setTransform(dpr, 0, 0, dpr, 0, 0);
    cb.setTransform(dpr, 0, 0, dpr, 0, 0)
  };
  size();
  addEventListener('resize', size);
  const puffs = [];
  let t = 0,
    lastY = scrollY,
    mx = W / 2,
    my = H / 2,
    mmoved = 0;
  const add = (x, y, vx, vy, a) => {
    if (puffs.length < 220) puffs.push({
      x,
      y,
      vx,
      vy,
      r: 70 + Math.random() * 70,
      life: 1,
      a,
      s: Math.random() * 6
    })
  };
  addEventListener('pointermove', e => {
    mx = e.clientX;
    my = e.clientY;
    mmoved = 8
  }, {
    passive: true
  });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = () => {
    t += .016;
    const d = scrollY - lastY;
    lastY = scrollY;
    for (const p of puffs) p.y -= d;
    const n = Math.min(4, Math.abs(d) / 14 | 0);
    for (let i = 0; i < n; i++) {
      const x = W * (.5 + .32 * Math.sin(t * .8 + i)) + (Math.random() - .5) * 120,
        y = d > 0 ? H * (.72 + Math.random() * .2) : H * (.08 + Math.random() * .2);
      add(x, y, (Math.random() - .5) * .6, -d * .035, .8)
    }
    if (mmoved > 0) {
      mmoved--;
      if (Math.random() < .18) add(mx, my, (Math.random() - .5) * .5, -.3, .55)
    }
    ca.clearRect(0, 0, W, H);
    cb.clearRect(0, 0, W, H);
    cb.globalCompositeOperation = 'lighter';
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.x += p.vx + Math.sin(p.y * .008 + t + p.s) * .6;
      p.y += p.vy;
      p.vy *= .97;
      p.r += 1.3;
      p.life -= .006;
      if (p.life <= 0 || p.y < -300 || p.y > H + 300) {
        puffs.splice(i, 1);
        continue
      }
      const k = Math.sin(Math.PI * Math.min(1, (1 - p.life) * 3)) * p.life * p.a;
      let g = ca.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      const sc = document.documentElement.dataset.mode === 'dark' ? '215,205,195' : '110,98,90';
      g.addColorStop(0, `rgba(${sc},${.04*k})`);
      g.addColorStop(1, `rgba(${sc},0)`);
      ca.fillStyle = g;
      ca.beginPath();
      ca.arc(p.x, p.y, p.r, 0, 7);
      ca.fill();
      g = cb.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.2);
      const ac = window.SA_ACC || [232, 80, 28];
      g.addColorStop(0, `rgba(${ac},${.16*k})`);
      g.addColorStop(.6, `rgba(${ac.map(v=>v*.6|0)},${.07*k})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      cb.fillStyle = g;
      cb.beginPath();
      cb.arc(p.x, p.y, p.r * 1.2, 0, 7);
      cb.fill();
    }
    requestAnimationFrame(tick)
  };
  if (!still) requestAnimationFrame(tick);
})();
