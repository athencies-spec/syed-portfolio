(() => {

  const INK = '#161310',
    SK = '#fbf8f2';
  const anim = (vals, dur, delay = 0) => `<animateTransform attributeName="transform" type="translate" values="${vals}" dur="${dur}s" begin="-${delay}s" repeatCount="indefinite"/>`;
  const hairs = {
    short: `<path d="M-36,-218 Q-40,-264 0,-266 Q40,-264 36,-218 Q30,-238 8,-242 Q-14,-232 -36,-218Z" fill="${INK}"/>`,
    long: `<path d="M-37,-222 Q-52,-160 -42,-140 L-26,-152 Q-34,-190 -30,-218Z M37,-222 Q52,-160 42,-140 L26,-152 Q34,-190 30,-218Z M-36,-218 Q-40,-266 0,-266 Q40,-266 36,-218 Q10,-246 -36,-218Z" fill="${INK}"/>`,
    bun: `<circle cy="-268" r="14" fill="${INK}"/><path d="M-36,-216 Q-40,-262 0,-262 Q40,-262 36,-216 Q30,-240 0,-238 Q-30,-240 -36,-216Z" fill="${INK}"/>`,
    cap: `<path d="M-37,-222 Q-37,-266 0,-266 Q37,-266 37,-222Z" fill="${INK}"/><path d="M22,-228 L68,-222 Q64,-214 36,-218Z" fill="${INK}"/>`,
    curly: [-28, -14, 0, 14, 28].map((x, i) => `<circle cx="${x}" cy="${-252+(i%2)*-6}" r="14" fill="${INK}"/>`).join('') + `<circle cx="-34" cy="-232" r="10" fill="${INK}"/><circle cx="34" cy="-232" r="10" fill="${INK}"/>`,
    bald: `<path d="M-35,-222 Q-38,-236 -30,-240 L-28,-222Z M35,-222 Q38,-236 30,-240 L28,-222Z" fill="${INK}"/>`,
    chef: `<path d="M-30,-242 Q-50,-292 -16,-292 Q0,-322 18,-292 Q50,-292 30,-242Z" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M-30,-242 L30,-242" stroke="${INK}" stroke-width="3"/><path d="M-35,-222 Q-36,-238 -28,-242 L28,-242 Q36,-238 35,-222Z" fill="${INK}"/>`
  };
  const fills = {
    light: SK,
    dark: INK,
    hatch: 'url(#hatch)',
    dots: 'url(#dots)'
  };
  const arm = (d, f, hx, hy) => `<path d="${d}" stroke="${INK}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${f===INK?'#2a2522':SK}" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="9" fill="${SK}" stroke="${INK}" stroke-width="3"/>`;
  const sign = (t, w) => `<path d="M70,-205 L70,-262" stroke="${INK}" stroke-width="5"/><rect x="${70-w/2}" y="-318" width="${w}" height="58" rx="6" fill="${SK}" stroke="${INK}" stroke-width="3.5"/><text x="70" y="-280" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="24" fill="${INK}">${t}</text>`;
  const props = {
    bag: `<path d="M14,-96 L50,-96 L54,-52 L10,-52Z" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M22,-96 Q32,-116 42,-96" stroke="${INK}" stroke-width="3" fill="none"/>`,
    cup: `<path d="M20,-104 L42,-104 L39,-76 L23,-76Z" fill="${INK}"/><path d="M26,-112 q4,-6 0,-12 M34,-112 q4,-6 0,-12" stroke="${INK}" stroke-width="2" fill="none"/>`,
    phone: `<rect x="20" y="-118" width="20" height="34" rx="4" fill="${INK}"/>`
  };
  const P = o => {
    const f = fills[o.shirt || 'light'],
      b = 3 + ((o.x * 7) % 5);
    let r = '';
    if (o.arm === 'wave') r = `<g><animateTransform attributeName="transform" type="rotate" values="-6 50 -150;16 50 -150;-6 50 -150" dur="1.5s" begin="-${o.x%3}s" repeatCount="indefinite"/>${arm('M50,-150 Q86,-180 84,-236',f,84,-236)}</g>`;
    else if (o.arm === 'sign') r = `<g>${arm('M50,-150 Q76,-168 70,-212',f,70,-212)}${sign(o.sign,o.w||110)}</g>`;
    else if (o.arm === 'hold') r = arm('M50,-150 Q70,-104 32,-92', f, 32, -92) + (props[o.prop] || '');
    else r = arm('M50,-150 Q66,-95 58,-40', f, 58, -40);
    return `<g transform="translate(${o.x},${o.y}) scale(${o.s})"><g>${anim(`0 0;0 ${-4-(o.x%4)};0 0`,2+(o.x%9)/6,o.x%2)}
   ${arm('M-50,-150 Q-66,-95 -58,-40',f,-58,-40)}
   <path d="M-56,10 L-56,-122 Q-56,-162 -20,-166 L20,-166 Q56,-162 56,-122 L56,10Z" fill="${f}" stroke="${INK}" stroke-width="3.5"/>
   <rect x="-10" y="-186" width="20" height="24" fill="${SK}" stroke="${INK}" stroke-width="3"/>
   <path d="M-16,-166 L0,-146 L16,-166" fill="${o.shirt==='dark'?SK:'none'}" stroke="${o.shirt==='dark'?SK:INK}" stroke-width="3"/>
   <ellipse cx="-34" cy="-210" rx="7" ry="9" fill="${SK}" stroke="${INK}" stroke-width="3"/><ellipse cx="34" cy="-210" rx="7" ry="9" fill="${SK}" stroke="${INK}" stroke-width="3"/>
   <ellipse cy="-214" rx="34" ry="40" fill="${SK}" stroke="${INK}" stroke-width="3.5"/>
   ${hairs[o.hair||'short']}
   ${[-12,12].map(x=>`<ellipse cx="${x}" cy="-212" rx="3.4" ry="3.8" fill="${INK}"><animate attributeName="ry" values="3.8;3.8;.4;3.8" keyTimes="0;.92;.96;1" dur="${b}s" repeatCount="indefinite"/></ellipse>`).join('')}
   ${o.glasses?`<g fill="none" stroke="${INK}" stroke-width="2.6"><circle cx="-12" cy="-212" r="10"/><circle cx="12" cy="-212" r="10"/><path d="M-2,-213 L2,-213"/></g>`:''}
   ${o.beard?`<path d="M-31,-206 Q-28,-172 0,-170 Q28,-172 31,-206 Q20,-186 0,-188 Q-20,-186 -31,-206Z" fill="${INK}"/>`:`<path d="M-9,-194 Q0,-186 9,-194" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
   ${o.stache?`<path d="M-14,-196 Q0,-204 14,-196 Q0,-198 -14,-196Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>`:''}
   ${r}</g></g>`;
  };
  const back = [{
    x: 70,
    hair: 'bun',
    shirt: 'hatch',
    arm: 'wave'
  }, {
    x: 215,
    hair: 'curly',
    glasses: 1,
    arm: 'hold',
    prop: 'phone'
  }, {
    x: 360,
    hair: 'cap',
    shirt: 'dark'
  }, {
    x: 520,
    hair: 'long',
    shirt: 'dots'
  }, {
    x: 690,
    hair: 'short',
    beard: 1,
    shirt: 'dark'
  }, {
    x: 850,
    hair: 'bald',
    glasses: 1,
    stache: 1,
    arm: 'wave'
  }, {
    x: 995,
    hair: 'long',
    shirt: 'hatch',
    arm: 'hold',
    prop: 'cup'
  }, {
    x: 1140,
    hair: 'short',
    shirt: 'dots'
  }].map(o => ({
    ...o,
    y: 350,
    s: .6
  }));
  const front = [{
    x: 30,
    hair: 'short',
    glasses: 1,
    arm: 'sign',
    sign: 'SOLD',
    w: 96
  }, {
    x: 170,
    hair: 'chef',
    beard: 1,
    shirt: 'light'
  }, {
    x: 310,
    hair: 'long',
    shirt: 'dark',
    arm: 'sign',
    sign: '100K subs',
    w: 170
  }, {
    x: 890,
    hair: 'cap',
    arm: 'sign',
    sign: '+300% ROI',
    w: 150,
    shirt: 'hatch'
  }, {
    x: 1030,
    hair: 'bun',
    glasses: 1,
    arm: 'hold',
    prop: 'bag',
    shirt: 'dots'
  }, {
    x: 1170,
    hair: 'bald',
    beard: 1,
    shirt: 'dark',
    arm: 'wave'
  }].map(o => ({
    ...o,
    y: 450,
    s: .78
  }));
  const svg = document.getElementById('people');
  svg.innerHTML = `<defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="${SK}"/><path d="M0,0 L0,9" stroke="${INK}" stroke-width="2.2"/></pattern><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${SK}"/><circle cx="6" cy="6" r="2.2" fill="${INK}"/></pattern></defs>` + back.map(P).join('') + front.map(P).join('');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) svg.pauseAnimations();
})();
