(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!window.gsap;
  const EASE = 'power2.out';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger, Flip);

  // Keep the photo card level with the first line of the headline
  const portrait = document.querySelector('.hero .portrait');
  const headline = document.querySelector('.hero h1');
  const align = () => {
    portrait.style.marginTop = '0px';
    if (innerWidth <= 860) return;
    const gap = headline.getBoundingClientRect().top - portrait.getBoundingClientRect().top;
    portrait.style.marginTop = Math.max(0, gap) + 'px';
  };
  align();
  addEventListener('resize', align);
  document.fonts && document.fonts.ready.then(align);

  // Services: switch between grid and list
  const services = document.querySelector('.services');
  const viewButtons = document.querySelectorAll('.view-toggle button');
  viewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const list = btn.dataset.view === 'list';
      if (services.classList.contains('list') === list) return;
      const state = hasGsap && !reduce ? Flip.getState('.svc') : null;
      services.classList.toggle('list', list);
      viewButtons.forEach(b => b.setAttribute('aria-pressed', b === btn));
      if (state) {
        Flip.from(state, {
          duration: .6,
          ease: EASE,
          stagger: .03,
          onComplete: () => ScrollTrigger.refresh()
        });
      }
    });
  });

  // Featured work: endless draggable slider
  const slider = document.getElementById('slider');
  const track = slider.querySelector('.folders');
  if (reduce) {
    slider.classList.add('static');
  } else {
    [...track.children].forEach(card => {
      const copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('tabindex', '-1');
      track.append(copy);
    });
    let x = 0, v = 0, lastX = 0, moved = 0, down = false, hover = false;
    slider.addEventListener('pointerdown', e => {
      down = true;
      moved = 0;
      lastX = e.clientX;
    });
    slider.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      if (moved > 6) {
        if (!slider.hasPointerCapture(e.pointerId)) slider.setPointerCapture(e.pointerId);
        slider.classList.add('dragging');
        x += dx;
        v = dx;
      }
    });
    const release = () => {
      down = false;
      slider.classList.remove('dragging');
    };
    slider.addEventListener('pointerup', release);
    slider.addEventListener('pointercancel', release);
    slider.addEventListener('click', e => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
    slider.addEventListener('dragstart', e => e.preventDefault());
    slider.addEventListener('mouseenter', () => hover = true);
    slider.addEventListener('mouseleave', () => hover = false);
    const loop = () => {
      if (!down) {
        x += v;
        v *= .94;
        if (!hover && Math.abs(v) < .5) x -= .4;
      }
      const half = track.scrollWidth / 2;
      x = ((x % half) + half) % half - half;
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  // Story: 3D timeline you can spin
  const timeline = document.querySelector('.timeline');
  const stage = document.getElementById('cyl');
  const steps = [...document.querySelectorAll('.steps li')];
  if (!reduce && matchMedia('(min-width: 900px)').matches) {
    const ring = document.createElement('div');
    ring.className = 'cyl-ring';
    const cards = steps.map((li, i) => {
      const card = document.createElement('div');
      card.className = 'cyl-card' + (i === steps.length - 1 ? ' now' : '');
      card.innerHTML = li.innerHTML;
      ring.append(card);
      return card;
    });
    stage.append(ring);
    timeline.classList.add('has-cyl');
    const n = cards.length;
    const step = 360 / n;
    const radius = 140 / Math.tan(Math.PI / n) + 48;
    ring.style.transform = `translateZ(${-radius}px)`;
    let angle = 0, speed = 0, last = 0, spinning = false;
    stage.addEventListener('pointerdown', e => {
      spinning = true;
      last = e.clientX;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      if (!spinning) return;
      const d = (e.clientX - last) * .3;
      last = e.clientX;
      angle += d;
      speed = d;
    });
    const stop = () => spinning = false;
    stage.addEventListener('pointerup', stop);
    stage.addEventListener('pointercancel', stop);
    const spin = () => {
      if (!spinning) {
        angle += speed;
        speed *= .95;
        if (Math.abs(speed) < .05) angle += (Math.round(angle / step) * step - angle) * .08;
      }
      cards.forEach((card, i) => {
        const a = i * step + angle;
        const facing = Math.cos(a * Math.PI / 180);
        card.style.transform = `rotateY(${a}deg) translateZ(${radius}px)`;
        card.style.opacity = (.12 + .88 * Math.max(0, facing)).toFixed(3);
      });
      requestAnimationFrame(spin);
    };
    spin();
  }

  // Case study: number counts up while the revenue line draws itself
  const spot = document.getElementById('spotlight');
  const count = document.getElementById('caseCount');
  const week = document.getElementById('caseWeek');
  const dots = [...spot.querySelectorAll('.acc-dots i')];
  const paint = t => {
    count.textContent = Math.round(100 * t);
    week.textContent = Math.max(1, Math.ceil(8 * t));
    spot.style.setProperty('--draw', (1 - t).toFixed(3));
    spot.style.setProperty('--dot', t > .97 ? 1 : 0);
    dots.forEach((d, i) => d.classList.toggle('on', t >= (i + 1) / dots.length));
  };
  if (reduce || !('IntersectionObserver' in window)) {
    paint(1);
  } else {
    paint(0);
    const io = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const run = now => {
        const t = Math.min(1, (now - start) / 1800);
        paint(1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    }, { threshold: .4 });
    io.observe(spot);
  }

  if (!hasGsap || reduce) return;

  // Hero headline: words rise into place
  const splitWords = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.append(part);
            return;
          }
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'w';
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) {
        splitWords(child);
      }
    });
  };
  const h1 = document.querySelector('.hero h1');
  splitWords(h1);
  gsap.from('.hero h1 .w > span', {
    yPercent: 110,
    duration: .9,
    ease: EASE,
    stagger: .06,
    delay: .15
  });

  // Section headings: letters scramble into place on first view
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  document.querySelectorAll('main h2').forEach(h2 => {
    const walker = document.createTreeWalker(h2, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const original = nodes.map(n => n.textContent);
    ScrollTrigger.create({
      trigger: h2,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const p = { t: 0 };
        gsap.to(p, {
          t: 1,
          duration: .9,
          ease: 'none',
          onUpdate: () => nodes.forEach((n, i) => {
            const text = original[i];
            const keep = Math.floor(p.t * text.length);
            n.textContent = text.slice(0, keep) + [...text.slice(keep)]
              .map(c => /\s/.test(c) ? c : glyphs[Math.random() * glyphs.length | 0]).join('');
          }),
          onComplete: () => nodes.forEach((n, i) => n.textContent = original[i])
        });
      }
    });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
