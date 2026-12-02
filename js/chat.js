(() => {

  const KB = [{
    k: /hi|hello|hey|salam|namaste/,
    a: "Hey! I'm Syed's assistant. Ask me about his services, results, or how working with him goes.",
    c: ['What do you offer?', 'Show me results', 'How much does it cost?']
  }, {
    k: /service|offer|do you do|help with|what can/,
    a: "Syed covers everything between a click and a customer:\n• Google, Meta and YouTube ads (PPC and PPL)\n• Tracking and analytics: GA4, GTM, Merchant Center\n• Websites and landing pages, built or optimised\n• Local presence: Google Business Profile and local SEO\n• CRM, business development and full marketing takeovers",
    c: ['Show me results', 'Do you build websites?', 'Do you work with agencies?']
  }, {
    k: /result|proof|roi|roas|case|achiev|number|success/,
    a: "A few highlights:\n• Served thousands of advertisers across North America as a senior Google Ads specialist\n• 3×, 5× and 10× ROI for clients\n• $100K in revenue in under 2 months across 10+ agency client accounts\n• 40+ booked jobs a week for local businesses via Google Business Profile",
    c: ['How much does it cost?', 'Book a call']
  }, {
    k: /web|site|landing|next|shopify|seo|design/,
    a: "Yes. Syed builds websites and landing pages from scratch (Next.js, Shopify, HTML) or optimises existing ones for speed, SEO and conversions. Recent builds: Noble Roots Township (real estate) and Brandora.",
    c: ['See his work', 'How much does it cost?']
  }, {
    k: /google ads|ppc|meta|facebook|instagram ads|youtube|video ad|campaign|ads/,
    a: "Paid ads are Syed's speciality: Google Search, Performance Max, YouTube and Meta campaigns built for leads and sales, with proper conversion tracking so every rupee or dollar is accounted for.",
    c: ['Show me results', 'Book a call']
  }, {
    k: /agency|white.?label|partner|outsourc/,
    a: "Absolutely. Syed works with marketing agencies across the US, Canada and UK as a senior pair of hands, managing 10+ client accounts at once, including white-label work.",
    c: ['Show me results', 'Book a call']
  }, {
    k: /local|gmb|gbp|business profile|maps/,
    a: "For local businesses Syed sets up and manages Google Business Profile and local SEO. One agency's local clients stayed booked with 40+ jobs a week, consistently.",
    c: ['Book a call']
  }, {
    k: /price|cost|charge|rate|budget|fee|how much|package/,
    a: "Every business is different, so pricing depends on scope: a one-off setup, monthly management, or a full marketing takeover. The quickest way to a clear number is a free strategy call.",
    c: ['Book a call', 'What do you offer?']
  }, {
    k: /where|location|based|time ?zone|india|us hours/,
    a: "Syed is based in India and works with clients worldwide, especially in the US, Canada and UK, and fits around your time zone.",
    c: ['Book a call']
  }, {
    k: /who|about|story|background|experience|education/,
    a: "Syed started working at 16, then opened his first business in his early 20s, a mobile repair and accessories store. Along the way came real estate sales, a BBA in Business Administration & Marketing, and a move into advertising, where he became a senior Google Ads specialist.",
    c: ['What do you offer?', 'Show me results']
  }, {
    k: /see his work|portfolio|projects|work/,
    a: "Here's his featured work, opening it for you now. ↓",
    go: '#work',
    c: ['Book a call']
  }, {
    k: /call|book|contact|hire|email|whatsapp|talk|meet/,
    a: "Great, let's get you talking to Syed directly. The fastest way is WhatsApp (+91 91821 79620), email (thesyedarfath@gmail.com) or LinkedIn. Taking you to the contact section now.",
    go: '#contact',
    c: ['What do you offer?']
  }];
  const fallback = {
    a: "Good question. Syed would rather answer that one personally. Book a free strategy call and he'll walk you through it.",
    c: ['Book a call', 'What do you offer?', 'Show me results']
  };
  const $ = id => document.getElementById(id),
    chat = $('chat'),
    fab = $('chatFab'),
    msgs = $('msgs'),
    chips = $('chips');
  let started = false;
  const add = (t, who) => {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.textContent = t;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight
  };
  const setChips = c => {
    chips.innerHTML = '';
    (c || []).forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.onclick = () => ask(t);
      chips.appendChild(b)
    })
  };
  const reply = r => {
    const ty = document.createElement('div');
    ty.className = 'msg bot typing';
    ty.innerHTML = '<i></i><i></i><i></i>';
    msgs.appendChild(ty);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(() => {
      ty.remove();
      add(r.a, 'bot');
      setChips(r.c);
      if (r.go) setTimeout(() => {
        location.hash = '';
        document.querySelector(r.go).scrollIntoView({
          behavior: 'smooth'
        })
      }, 700)
    }, 600 + Math.min(900, r.a.length * 4))
  };
  const ask = q => {
    q = q.trim();
    if (!q) return;
    add(q, 'me');
    setChips([]);
    const l = q.toLowerCase();
    reply(KB.find(x => x.k.test(l)) || fallback)
  };
  const open = v => {
    chat.hidden = !v;
    fab.hidden = v;
    if (v && !started) {
      started = true;
      reply({
        a: "Hi, I'm Syed's assistant.\nAsk me anything about growing your business with ads, websites or local search.",
        c: ['What do you offer?', 'Show me results', 'How much does it cost?', 'Book a call']
      })
    }
    if (v) setTimeout(() => $('chatIn').focus(), 300)
  };
  fab.onclick = () => open(true);
  $('chatX').onclick = () => open(false);
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !chat.hidden) open(false)
  });
  $('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const i = $('chatIn');
    ask(i.value);
    i.value = ''
  });
})();
