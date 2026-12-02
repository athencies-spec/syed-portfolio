(() => {
  const words = ["ROAS 10×", "CPC down 38%", "GA4", "GTM", "$100K", "40+ jobs / week", "Since 16", "Leads", "Sales", "PPC", "PPL", "Meta Ads", "SEO", "Conversions up", "Merchant Center", "CTR 9.4%", "Next.js", "Shopify", "GBP", "3× · 5× · 10×", "HubSpot", "Rust", "Quality score 10/10", "Booked calls", "Revenue"];
  const r = document.getElementById('reveal');
  let s = 7;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const build = () => {
    const cw = 190, ch = 64;
    let h = '', i = 0;
    for (let y = 20; y < innerHeight; y += ch) {
      for (let x = (y / ch % 2) * cw / 2 - 40; x < innerWidth; x += cw) {
        const w = words[i++ % words.length];
        h += `<span style="left:${(x + rnd() * 30) | 0}px;top:${(y + rnd() * 14) | 0}px;font-size:${(17 + rnd() * 13) | 0}px">${w}</span>`;
      }
    }
    r.innerHTML = h;
  };
  build();
  addEventListener('resize', build);
  const root = document.documentElement;
  const set = (x, y) => {
    root.style.setProperty('--x', x + 'px');
    root.style.setProperty('--y', y + 'px')
  };
  const busy = 'h1,h2,h3,h4,p,a,button,input,img,figure,.stat,.svc,.tags,.steps li,.traits div,.review,.folder,.portrait,.chat,header,.case-card,.slider,.cyl-stage,.tools-strip';
  const follow = (x, y, target) => {
    set(x, y);
    r.classList.toggle('off', !!(target && target.closest && target.closest(busy)));
  };
  addEventListener('pointermove', e => follow(e.clientX, e.clientY, e.target), {
    passive: true
  });
  addEventListener('pointerleave', () => r.classList.add('off'));
  if (!matchMedia('(hover: hover)').matches) r.classList.add('off');
})();
