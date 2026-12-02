(() => {

  const root = document.documentElement,
    cols = {
      Orange: '#e8501c',
      Blue: '#2f5bff',
      Violet: '#7a4dff',
      Emerald: '#10a36b'
    };
  const get = k => {
      try {
        return localStorage.getItem(k)
      } catch (e) {
        return null
      }
    },
    put = (k, v) => {
      try {
        localStorage.setItem(k, v)
      } catch (e) {}
    };
  const sun = document.getElementById('modeBtn').innerHTML,
    moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>';
  const mode = m => {
    root.dataset.mode = m;
    document.getElementById('modeBtn').innerHTML = m === 'dark' ? moon : sun;
    document.querySelectorAll('.modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    put('theme', m)
  };
  const acc = n => {
    const c = cols[n] || cols.Orange;
    root.style.setProperty('--acc', c);
    window.SA_ACC = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    document.querySelectorAll('#sw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === n));
    put('sa-acc', n)
  };
  document.getElementById('sw').innerHTML = Object.entries(cols).map(([n, c]) => `<button data-n="${n}" style="--c:${c}" aria-label="${n} accent" title="${n}"></button>`).join('');
  mode(get('theme') || 'dark');
  acc(get('sa-acc') || 'Orange');
  document.getElementById('modeBtn').onclick = () => mode(root.dataset.mode === 'dark' ? 'light' : 'dark');
  document.querySelectorAll('.modes button').forEach(b => b.onclick = () => mode(b.dataset.mode));
  document.getElementById('sw').onclick = e => {
    const b = e.target.closest('button');
    if (b) acc(b.dataset.n)
  };
  const menu = document.getElementById('menu'),
    mb = document.getElementById('menuBtn');
  const hd = document.querySelector('header');
  const open = v => {
    menu.hidden = !v;
    hd.classList.toggle('open', v);
    mb.setAttribute('aria-expanded', v)
  };
  mb.onclick = e => {
    e.stopPropagation();
    open(menu.hidden)
  };
  document.addEventListener('click', e => {
    if (!menu.hidden && !hd.contains(e.target)) open(false)
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => open(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') open(false)
  });
})();
