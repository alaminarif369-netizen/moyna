(() => {
  const $ = id => document.getElementById(id);
  const css = document.createElement('style');
  css.textContent = `
  .desktop-toast{top:58px;bottom:auto;left:12px;right:12px;margin:auto;transform:translateY(-160px)}
  .desktop-toast.show{transform:none}
  .pixel-sub{text-shadow:0 0 18px rgba(255,125,167,.55)}
  .inset-frame{box-shadow:0 0 0 4px #ffe6ee,0 10px 26px rgba(225,29,90,.14)}
  .tap-heart{position:fixed;pointer-events:none;z-index:3500;color:#f43f75;font-size:22px;animation:th 1s ease-out forwards}
  @keyframes th{to{transform:translateY(-70px) scale(1.6);opacity:0}}
  #cd-msg{font-weight:700;color:#e11d5a;margin:0 0 10px;line-height:1.7}
  .count-slot.done{background:linear-gradient(135deg,#ff7da7,#e11d5a);animation:heartbeat 1.6s infinite}
  .count-slot.done div{color:#fff}
  #love-note{min-height:56px;margin-top:10px;font-weight:600;line-height:1.8}
  @media(prefers-reduced-motion:reduce){.tap-heart{display:none}}`;
  document.head.appendChild(css);

  // কাউন্টডাউন: কেক পেজ খুললে ১০ থেকে ০
  const ids = ['cd-days','cd-hours','cd-mins','cd-secs'];
  const grid = document.querySelector('.countdown-grid');
  const msg = grid.nextElementSibling;
  msg.id = 'cd-msg';
  let timer;
  const show = n => ids.forEach((id, i) => $(id).textContent = i === 3 ? String(n).padStart(2, '0') : '00');
  const mark = on => grid.querySelectorAll('.count-slot').forEach(s => s.classList.toggle('done', on));
  function resetCount() {
    clearInterval(timer); timer = null; mark(false); show(10);
    msg.textContent = 'আমাদের মুহূর্তটা আসছে… চোখ সরিও না 🥹';
  }
  function runCount() {
    if (timer) return;
    let n = 10;
    timer = setInterval(() => {
      show(--n);
      playTone(520 + (10 - n) * 40, 'sine', 0.2, 0.08);
      if (n > 0) return;
      clearInterval(timer);
      mark(true);
      msg.textContent = '২২ ডিসেম্বর, রাত ৮টা থেকে ৮:৩০… সেই প্রথম দেখা। আজ এক বছর পূর্ণ হলো, ময়না ❤️';
      soundWish(); burstConfetti(); spawnRomanticBalloons();
    }, 1000);
  }
  window.initCountdown = resetCount;

  const go = window.switchWindow;
  window.switchWindow = n => { go(n); if (n === 4) runCount(); };
  const restart = window.restartSurprise;
  window.restartSurprise = () => { resetCount(); restart(); };

  const letter = fullLetterBangla.replace(/আমাদের মাঝে দূরত্ব[^\n]*/, 'আমাদের মাঝে দূরত্ব আছে, কিন্তু আমি তোমার মনের আবেগটা বুঝি, ময়না। তুমি যেমন তাড়াতাড়ি আমার কাছে আসতে চাও, আমিও তোমাকে তাড়াতাড়ি নিয়ে আসতে চাই। কথা দিলাম, খুব শীঘ্রই তোমাকে আমার কাছে নিয়ে আসব। ততদিন হাসিখুশি থেকো আর নিজের যত্ন নিও। 🤝❤️');

  // টাইপিং: ইমোজি ভাঙবে না, চিঠি নিজে নিজে স্ক্রল হবে
  function typeInto(el, text, speed, cursor, done) {
    const chars = Array.from(text);
    let i = 0;
    (function step() {
      el.textContent += chars[i++];
      const pad = $('letter-notepad');
      if (i < chars.length) {
        const t = setTimeout(step, speed);
        if (pad.contains(el)) letterTypeTimer = t;
      } else { cursor.style.display = 'none'; if (done) done(); }
    })();
  }
  window.startTypewriterLetter = () => {
    if (!isLetterTyped) follow(); typeInto($('letter-typewriter-text'), letter, 55, $('letter-cursor'), () => isLetterTyped = true);
  };
  window.startTypewriterMsg = () => {
    if (isMsgTyped) return;
    isMsgTyped = true;
    typeInto($('msg-typed-content'), messageTxtContent, 38, $('msg-cursor'));
  };

  // ছোঁয়ায় ফুলঝুরি, আর একটা প্রজাপতি পিছু নেয়
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fx = document.createElement('style');
  fx.textContent = `
  .spark{position:fixed;left:0;top:0;pointer-events:none;z-index:3500;line-height:1;text-shadow:0 0 8px currentColor}
  .bfly{position:fixed;left:0;top:0;width:34px;height:30px;z-index:3400;pointer-events:none;filter:drop-shadow(0 6px 6px rgba(136,19,55,.3))}
  .bfly .w{transform-origin:30px 26px;animation:flap .22s ease-in-out infinite alternate}
  @keyframes flap{to{transform:scaleX(.25)}}`;
  document.head.appendChild(fx);

  const wing = '<path d="M30 26C22 2 2 0 3 15c1 11 14 13 27 11C16 28 7 37 14 45c8 8 15-5 16-19Z" fill="url(#bw)" stroke="#fff" stroke-width="1.5"/><circle cx="13" cy="14" r="3" fill="#fff" opacity=".85"/>';
  // দুটো প্রজাপতি: নীল ছেলে, গোলাপি মেয়ে
  function make(id, c1, c2) {
    const el = document.createElement('div');
    el.className = 'bfly';
    const half = wing.replace('url(#bw)', `url(#${id})`);
    el.innerHTML = `<svg viewBox="0 0 60 52" width="100%" height="100%" overflow="visible"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><g class="w">${half}</g><g transform="translate(60 0) scale(-1 1)"><g class="w">${half}</g></g><path d="M30 18v24M30 19q-3-9-8-11M30 19q3-9 8-11" stroke="#4a1525" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
    document.body.appendChild(el);
    return el;
  }
  const him = make('bw-him', '#7dd3fc', '#6d28d9');
  const her = make('bw-her', '#fbcfe8', '#e11d5a');

  // আকাশে ওড়া: মেয়েটা ঘুরে বেড়ায়, ছেলেটা পিছু নেয়
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const flier = (el, x, y, max) => ({ el, x, y, vx: rnd(-60, 60), vy: -40, max, a: 0, seed: rnd(0, 9) });
  const f = flier(her, innerWidth * .7, 130, 230);
  const m = flier(him, innerWidth * .2, 220, 215);
  const goal = { x: innerWidth / 2, y: 160, until: 0 };
  let last = performance.now(), dust = 0, love = 0;

  function steer(o, tx, ty, t, dt) {
    const dx = tx - o.x, dy = ty - o.y, d = Math.hypot(dx, dy) || 1;
    // লক্ষ্যের দিকে টান, সাথে এলোমেলো ঝাপটা
    o.vx += (dx / d * 420 + Math.sin(t * 4.3 + o.seed) * 260 + Math.sin(t * 1.7 + o.seed * 3) * 140) * dt;
    o.vy += (dy / d * 420 + Math.cos(t * 5.1 + o.seed) * 260 + Math.sin(t * 9 + o.seed) * 200) * dt;
    const v = Math.hypot(o.vx, o.vy);
    if (v > o.max) { o.vx *= o.max / v; o.vy *= o.max / v; }
    o.x += o.vx * dt;
    o.y += o.vy * dt;
    if (o.x < 8) o.vx += 600 * dt;
    if (o.x > innerWidth - 42) o.vx -= 600 * dt;
    if (o.y < 56) o.vy += 600 * dt;
    if (o.y > innerHeight - 45) o.vy -= 600 * dt;
    // যেদিকে উড়ছে সেদিকে মুখ ঘোরে
    const want = Math.atan2(o.vx, -o.vy);
    o.a += Math.atan2(Math.sin(want - o.a), Math.cos(want - o.a)) * Math.min(1, dt * 6);
    const depth = 1 + Math.sin(t * .7 + o.seed) * .25; // কাছে-দূরে
    o.el.style.transform = `translate(${o.x}px,${o.y}px) rotate(${o.a}rad) scale(${depth})`;
  }

  function puff(o, text, color, size, life) {
    const p = document.createElement('span');
    p.className = 'spark';
    p.textContent = text;
    p.style.color = color;
    p.style.fontSize = size + 'px';
    p.style.zIndex = 3300;
    document.body.appendChild(p);
    const x = o.x + 14 - Math.sin(o.a) * 16, y = o.y + 10 + Math.cos(o.a) * 16;
    p.animate([
      { transform: `translate(${x}px,${y}px) scale(1)`, opacity: .75 },
      { transform: `translate(${x + rnd(-8, 8)}px,${y + 16}px) scale(.3)`, opacity: 0 }
    ], life).onfinish = () => p.remove();
  }

  // দুজন কাছে এলে: ছোট হৃদয় আর সোনালি ঝিকিমিকি
  function dot(css, frames, opts) {
    const p = document.createElement('span');
    p.className = 'spark';
    p.style.cssText = css;
    document.body.appendChild(p);
    p.animate(frames, { fill: 'both', ...opts }).onfinish = () => p.remove();
    return p;
  }
  function bloom(x, y) {
    const tones = ['#ff2a6d', '#ff7da7', '#e11d5a', '#ffa6c1'];
    const heart = c => `<svg viewBox="0 0 24 22" width="100%" height="100%"><path d="M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1.5A5.5 5.5 0 0 1 23 7c0 5-4 9-11 14Z" fill="${c}"/><ellipse cx="7" cy="6.5" rx="2.6" ry="1.7" fill="#fff" opacity=".75" transform="rotate(-35 7 6.5)"/></svg>`;
    const at = (dx, dy, k, r = 0) => `translate(${x + dx}px,${y + dy}px) translate(-50%,-50%) scale(${k}) rotate(${r}deg)`;
    // ছোট ছোট চকচকে হৃদয় একটার পর একটা ভেসে ওঠে
    for (let i = 0; i < 11; i++) {
      const size = rnd(10, 20), side = rnd(-34, 34), sway = rnd(-18, 18);
      dot(`width:${size}px;height:${size}px;filter:drop-shadow(0 0 5px rgba(255,90,140,.8))`, [
        { transform: at(0, 0, .2), opacity: 0 },
        { transform: at(side * .6, -20, 1, sway), opacity: 1, offset: .25 },
        { transform: at(side + sway, -55, 1, -sway), opacity: .9, offset: .6 },
        { transform: at(side - sway * .5, -100, .6, sway), opacity: 0 }
      ], { duration: rnd(1900, 2600), delay: i * 110, easing: 'ease-out' }).innerHTML = heart(tones[i % 4]);
    }
    // সাথে হালকা সোনালি ঝিকিমিকি
    for (let i = 0; i < 10; i++) {
      const dx = rnd(-40, 40), dy = rnd(-50, 20);
      dot(`font-size:${rnd(8, 14)}px;color:#f5a623;text-shadow:0 0 8px #ffd166`, [
        { transform: at(dx, dy, 0), opacity: 0 },
        { transform: at(dx, dy - 8, 1, 90), opacity: 1 },
        { transform: at(dx, dy - 18, 0, 180), opacity: 0 }
      ], { duration: 900, delay: rnd(0, 1500) }).textContent = '✦';
    }
  }

  function fly(now) {
    const dt = Math.min(.04, (now - last) / 1000), t = now / 1000;
    last = now;
    if (now > goal.until || Math.hypot(goal.x - f.x, goal.y - f.y) < 50) {
      do {
        goal.x = rnd(30, innerWidth - 60);
        goal.y = rnd(80, innerHeight - 90);
      } while (Math.hypot(goal.x - f.x, goal.y - f.y) < Math.min(innerWidth, innerHeight) * .4);
      goal.until = now + rnd(1400, 2600);
    }
    // প্রতি কয়েক সেকেন্ডে মেয়েটা একটু থামে, ছেলেটা তাকে ধরে ফেলে
    const caught = now % 7000 > 5200;
    f.max = caught ? 70 : 230;
    m.max = caught ? 260 : 200;
    steer(f, goal.x, goal.y, t, dt);
    // ছেলেটা তার চারপাশে পাক খেতে খেতে ছোটে
    steer(m, f.x + (caught ? 0 : Math.cos(t * 2.6) * 25), f.y + (caught ? 0 : Math.sin(t * 2.6) * 25), t, dt);
    if (now - dust > 150) {
      dust = now;
      puff(f, '•', '#ff8fb3', 11, 900);
      puff(m, '•', '#a78bfa', 11, 900);
    }
    if (now - love > 6000 && Math.hypot(f.x - m.x, f.y - m.y) < 40) {
      love = now;
      bloom((f.x + m.x) / 2 + 17, (f.y + m.y) / 2 + 15);
    }
    requestAnimationFrame(fly);
  }
  if (calm) { place(her, innerWidth - 50, 60); place(him, 10, 60); }
  else requestAnimationFrame(fly);

  function place(el, x, y) { el.style.transform = `translate(${x}px,${y}px)`; }

  const glints = ['#f43f75','#f59e0b','#d4a359','#c084fc','#38bdf8','#ff8fb3'];
  function sparkle(x, y) {
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('span');
      p.className = 'spark';
      p.textContent = ['✦','✧','•','♥'][i % 4];
      p.style.color = glints[Math.floor(Math.random() * glints.length)];
      p.style.fontSize = 8 + Math.random() * 10 + 'px';
      document.body.appendChild(p);
      const ang = i / 16 * Math.PI * 2 + Math.random() * .4;
      const d = 30 + Math.random() * 45;
      const dx = x + Math.cos(ang) * d, dy = y + Math.sin(ang) * d;
      p.animate([
        { transform: `translate(${x}px,${y}px) scale(1.2)`, opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: .6 },
        { transform: `translate(${dx}px,${dy + 28}px) scale(.2)`, opacity: 0 }
      ], { duration: 1700 + Math.random() * 700, easing: 'ease-out' }).onfinish = () => p.remove();
    }
  }
  document.addEventListener('click', e => {
    if (!e.clientX && !e.clientY) return;
    if (!calm) sparkle(e.clientX - 5, e.clientY - 8);
  }, true);

  // কোথায় চাপতে হবে: জ্বলজ্বলে রিং আর আঙুল
  const extra = document.createElement('style');
  extra.textContent = `
  .glow{animation:glow 1.3s ease-in-out infinite!important;border-radius:30px}
  @keyframes glow{0%,100%{box-shadow:0 0 0 0 rgba(244,63,117,.75)}50%{box-shadow:0 0 0 12px rgba(244,63,117,0)}}
  .tap-here{display:block;flex-shrink:0;width:100%;text-align:center;font-weight:700;color:#e11d5a;margin:12px 0 4px;animation:nudge .9s ease-in-out infinite alternate}
  @keyframes nudge{to{transform:translateY(-6px)}}
  #dots{font-size:1.5rem;letter-spacing:6px;color:#e11d5a;margin-top:8px}
  #more{position:fixed;bottom:10px;left:50%;translate:-50%;z-index:2000;background:#e11d5a;color:#fff;border:0;border-radius:30px;padding:8px 18px;font:700 .9rem 'Hind Siliguri',sans-serif;display:none}
  #ask{position:fixed;inset:0;z-index:2600;background:rgba(60,8,30,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:28px;text-align:center;color:#fff;font-size:1.35rem;line-height:1.7}`;
  document.head.appendChild(extra);

  function hint(el, text, after = el) {
    const tip = document.createElement('div');
    tip.className = 'tap-here';
    tip.textContent = '♡ ' + text + ' ♡';
    el.classList.add('glow');
    after.after(tip);
    el.addEventListener('click', () => { tip.remove(); el.classList.remove('glow'); }, { once: true });
  }
  const q = s => document.querySelector(s);
  hint(q('#win-welcome .btn-pink'), 'এই বাটনে চাপ দাও, ময়না');
  hint(q('#win-story .btn-row .btn-pink:last-child'), 'পড়া শেষ হলে গোলাপি বাটনে চাপো', q('#win-story .btn-row'));
  hint($('btn-make-wish'), 'মোমবাতি নেভাতে এখানে চাপো');
  hint(q('.polaroid-card'), 'যেকোনো ছবিতে চাপ দাও', q('.gallery-grid'));
  hint($('envelope-box'), 'খামটা ছুঁয়ে খোলো');
  hint($('final-gift-box'), 'উপহারের বাক্সটা খোলো');

  // নিচে আরও কিছু থাকলে জানিয়ে দেওয়া
  const more = document.createElement('button');
  more.id = 'more';
  more.textContent = '⬇ নিচে আরও আছে';
  document.body.appendChild(more);
  const body = () => q('.retro-window.active .win-body');
  more.onclick = () => { body().scrollBy({ top: 220, behavior: 'smooth' }); scrollBy({ top: 220, behavior: 'smooth' }); };
  setInterval(() => {
    const b = body();
    const page = document.documentElement;
    const inside = b && b.scrollHeight - b.scrollTop - b.clientHeight > 30;
    const outside = b && b.getBoundingClientRect().bottom > innerHeight + 30 && page.scrollHeight - scrollY - innerHeight > 30;
    more.style.display = inside || outside ? 'block' : 'none';
  }, 400);

  // কেন তোমাকে ভালোবাসি: ৫টা গোপন কথা
  const reasons = [
    'তোমার দুষ্টুমিগুলো আমার মন ভালো করে দেয় 🙈',
    'দূরে থেকেও তুমি আমার খুব কাছে 🤍',
    'তোমার সাথে গেম খেললে হারলেও ভালো লাগে 🎮',
    'তুমি আছো বলেই সাধারণ দিনগুলো স্পেশাল লাগে 🌸',
    'আর সবচেয়ে বড় কারণ… তুমি, তুমি বলেই ❤️'
  ];
  const bn = '০১২৩৪৫';
  let r = 0;
  const box = document.createElement('div');
  box.className = 'inset-frame';
  box.style.flexShrink = 0;
  box.innerHTML = '<div style="font-weight:700;margin-bottom:10px">তোমার জন্য ৫টা গোপন কথা আছে 🤫</div><button class="btn-pink glow"></button><div id="dots"></div><div id="love-note"></div>';
  $('final-message-card').before(box);
  const btn = box.querySelector('button');
  function paint() {
    btn.textContent = r === 0 ? 'প্রথম কথাটা দেখো 💗' : r < 5 ? `আবার চাপো, আরও ${bn[5 - r]}টা বাকি` : '💌 শেষ সারপ্রাইজটা খোলো';
    $('dots').textContent = '♥'.repeat(r) + '♡'.repeat(5 - r);
    $('love-note').textContent = r ? reasons[r - 1] : '';
  }
  btn.onclick = () => {
    if (r < 5) { r++; paint(); soundClick(); return; }
    finale();
  };
  const reset = () => { r = 0; paint(); box.style.display = 'none'; };
  reset();
  const gift = window.openFinalGift;
  window.openFinalGift = () => {
    gift();
    box.style.display = giftOpened ? 'block' : 'none';
    if (giftOpened) setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'center' }), 700);
  };
  const again = window.restartSurprise;
  window.restartSurprise = () => { reset(); again(); };

  // নতুন সাজ আর ভুল ঠিক করা
  const look = document.createElement('style');
  look.textContent = `
  body{cursor:pointer;background:linear-gradient(160deg,#fff5f8,#ffd6e5,#f3e0ff,#ffe9d6);background-size:300% 300%;animation:sky 14s ease infinite alternate}
  @keyframes sky{to{background-position:100% 100%}}
  .retro-window:not(.active){display:none}
  .retro-window.active{animation:popIn .45s ease;border:2px solid #fff;outline:1px solid #d4a359}
  .win-body>*{flex-shrink:0}
  .glow{animation:none!important;background-image:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.65) 50%,transparent 65%),linear-gradient(135deg,#ff6584,#e11d5a)!important;background-size:250% 100%,100% 100%!important;animation:shine 2.6s linear infinite!important}
  .polaroid-card.glow,#final-gift-box.glow,#envelope-box.glow{background:none!important;animation:none!important;filter:drop-shadow(0 0 12px rgba(212,163,89,.9))}
  @keyframes shine{from{background-position:150% 0,0 0}to{background-position:-100% 0,0 0}}
  .tap-here{animation:none;font-weight:600;font-size:.9rem;color:#b4235a}
  .env-flap-svg{backface-visibility:visible}
  .envelope-box-container{transition:margin .5s ease}
  .envelope-box-container.opening{margin-top:100px}
  .envelope-box-container.opening .env-flap-svg{transform:rotateX(180deg);z-index:0}
  .envelope-box-container.opening .env-inner-sheet{transition-delay:.55s}`;
  document.head.appendChild(look);

  // খাম: আগে ঢাকনা খুলবে, তারপর চিঠি উঠবে, তারপর পড়া যাবে
  window.triggerEnvelopeOpen = () => {
    if (envelopeOpening || envelopeOpened) return;
    envelopeOpening = true;
    $('envelope-box').classList.add('opening');
    soundChime();
    setTimeout(() => {
      $('envelope-box').style.display = 'none';
      q('#envelope-box + .tap-here')?.remove();
      $('letter-prompt-block').style.display = 'none';
      $('notepad-wrapper').style.display = 'block';
      envelopeOpened = true;
      envelopeOpening = false;
      startTypewriterLetter();
    }, 1900);
  };

  // আবার শুরু করলে মোমবাতি আবার জ্বলবে
  const fresh = window.restartSurprise;
  window.restartSurprise = () => { if (wishMade) blowCandlesAndWish(); fresh(); };

  // ইমেইলের মতো পপ-আপ বাদ; উইশের লেখা কেকের নিচেই সুন্দর করে আসবে
  window.showToast = () => {};
  const card = document.createElement('style');
  card.textContent = `
  #wish-revealed-msg{flex-shrink:0;width:100%;background:linear-gradient(160deg,#fff,#fff0f5);border:1px solid #d4a359;outline:1px solid rgba(212,163,89,.45);outline-offset:4px;border-radius:18px;text-align:center;box-shadow:0 10px 30px rgba(212,163,89,.25)}`;
  document.head.appendChild(card);
  $('wish-revealed-msg').firstElementChild.textContent = '✦ তোমার জন্য আমার দোয়া ✦';
  const wishNow = window.blowCandlesAndWish;
  window.blowCandlesAndWish = () => {
    wishNow();
    if (wishMade) setTimeout(() => $('wish-revealed-msg').scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
  };

  // শেষ পেজ: আতশবাজি আর এক এক করে ফুটে ওঠা লেখা
  const show5 = document.createElement('style');
  show5.textContent = `
  #ask{background:radial-gradient(circle at 50% 40%,#6b1036,#22030f 75%);gap:22px}
  #ask .line{display:block;line-height:1.9}
  #ask .word{display:inline-block;margin:0 .14em;opacity:0;animation:word .8s cubic-bezier(.2,1.4,.4,1) forwards;text-shadow:0 0 14px rgba(255,125,167,.9)}
  #ask .big{font-size:1.8rem;font-weight:700;color:#ffd9a0}
  #ask button{opacity:0;animation:word .8s forwards}
  @keyframes word{from{opacity:0;transform:translateY(18px) scale(.6);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}`;
  document.head.appendChild(show5);

  function firework(x, y) {
    const c = ['#ffd166', '#ff5c8a', '#c084fc', '#7dd3fc', '#fff'][Math.floor(rnd(0, 5))];
    for (let i = 0; i < 40; i++) {
      const ang = i / 40 * Math.PI * 2, d = (i % 2 ? 1 : .6) * rnd(80, 130);
      const dx = x + Math.cos(ang) * d, dy = y + Math.sin(ang) * d;
      dot(`width:5px;height:5px;border-radius:50%;background:${c};box-shadow:0 0 8px 3px ${c}`, [
        { transform: `translate(${x}px,${y}px) scale(1.6)`, opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: .55 },
        { transform: `translate(${dx}px,${dy + 60}px) scale(.2)`, opacity: 0 }
      ], { duration: rnd(1300, 1900), easing: 'cubic-bezier(.15,.7,.4,1)' });
    }
    playTone(rnd(180, 320), 'triangle', .3, .12);
  }

  function finale() {
    const ask = document.createElement('div');
    ask.id = 'ask';
    document.body.appendChild(ask);
    let timers = [];
    const later = (ms, fn) => timers.push(setTimeout(fn, ms));
    const boom = () => firework(rnd(60, innerWidth - 60), rnd(90, innerHeight * .75));
    const volley = n => { for (let i = 0; i < n; i++) later(i * 420, boom); };
    // শব্দ ধরে ধরে ভাগ, যাতে বাংলা যুক্তাক্ষর না ভাঙে
    function write(lines) {
      let k = 0;
      ask.innerHTML = '<div>' + lines.map((l, i) => `<span class="line ${i ? '' : 'big'}">` +
        l.split(' ').map(w => `<span class="word" style="animation-delay:${(k++ * .28).toFixed(2)}s">${w}</span>`).join(' ') + '</span>').join('') + '</div>';
      return k * .28 + .5;
    }
    function button(text, cls, delay, fn) {
      const b = document.createElement('button');
      b.className = 'btn-pink ' + cls;
      b.style.animationDelay = delay + 's';
      b.textContent = text;
      b.onclick = fn;
      ask.appendChild(b);
    }
    function yes() {
      timers.forEach(clearTimeout);
      timers = [];
      const wait = write(['আমি জানতাম! 💞', 'তুমি আমার আজ,', 'তুমি আমার আগামী।', 'অনেক ভালোবাসি, ময়না ❤️', '— তোমার আল-আমিন']);
      button('বন্ধ করো', 'secondary', wait, () => { timers.forEach(clearTimeout); ask.remove(); });
      soundWish();
      volley(12);
    }
    const wait = write(['ময়না,', 'সামনের বছরগুলোতেও', 'আমার সাথে থাকবে? 🥹']);
    button('হ্যাঁ ❤️', '', wait, yes);
    button('অবশ্যই হ্যাঁ 🥰', 'secondary', wait + .2, yes);
    volley(3);
  }

  // ১) HTML-এর ফাঁকা জায়গা মুছে দেওয়া, যেন টাইপের দাগ লেখার সাথেই থাকে
  document.querySelectorAll('#letter-notepad, #msg-typewriter-area, .txt-editor-box').forEach(el =>
    [...el.childNodes].forEach(n => { if (n.nodeType === 3 && !n.textContent.trim()) n.remove(); }));

  // ২) সাধারণ রেসপন্সিভ মাপ: ছোট-বড় সব স্ক্রিনে
  const size = document.createElement('style');
  size.textContent = `
  #desktop-space{min-height:100vh;min-height:100dvh;padding:60px 14px 20px}
  .retro-window.active{width:100%;max-width:460px}
  .retro-window .win-body{max-height:none;overflow:visible}
  .retro-notepad{max-height:55vh}
  @media(max-width:370px){
    #desktop-space{padding-left:8px;padding-right:8px}
    .os-menubar{padding:0 8px}
    .os-logo-badge{font-size:1.05rem}
    .os-controls{gap:5px}
    .os-btn{padding:4px 7px;font-size:.68rem}
    .retro-window .win-body{padding:16px 10px 20px}
    .btn-pink{padding:11px 18px;font-size:.9rem}
    .gallery-grid{gap:9px}
  }
  /* টাইপের দাগ শেষ অক্ষরের গায়ে লেগে থাকবে */
  #letter-cursor,#msg-cursor{width:0;height:0;margin:0;animation:none;overflow:hidden}
  #letter-typewriter-text:has(+ #letter-cursor:not([style*="none"]))::after,
  #msg-typed-content:has(+ #msg-cursor:not([style*="none"]))::after{content:'';display:inline-block;width:2px;height:1.1em;margin-left:2px;vertical-align:-.18em;background:#e11d5a;animation:cursorBlink .8s infinite}`;
  document.head.appendChild(size);

  // নতুন পেজ সবসময় উপর থেকে শুরু হবে
  const move = window.switchWindow;
  window.switchWindow = n => { move(n); scrollTo(0, 0); };

  // চিঠি ধীরে, মসৃণভাবে উপরে উঠবে; আঙুল দিলে থেমে যাবে
  function follow() {
    const pad = $('letter-notepad');
    let pos = pad.scrollTop, hold = 0, last = performance.now();
    ['pointerdown', 'touchmove', 'wheel'].forEach(t => pad.addEventListener(t, () => hold = performance.now() + 4000, { passive: true }));
    requestAnimationFrame(function glide(now) {
      const dt = Math.min(50, now - last);
      last = now;
      const gap = pad.scrollHeight - pad.clientHeight - pos;
      if (now < hold) pos = pad.scrollTop;
      else if (gap > .5) { pos += Math.min(gap, dt * (.012 + gap * .0012)); pad.scrollTop = pos; }
      if (!isLetterTyped || gap > .5) requestAnimationFrame(glide);
    });
  }
  window.skipTypewriterLetter = () => {
    clearTimeout(letterTypeTimer);
    $('letter-typewriter-text').textContent = letter;
    $('letter-cursor').style.display = 'none';
    isLetterTyped = true;
    soundClick();
  };

  // ল্যাগ কমানো
  const light = document.createElement('style');
  light.textContent = `
  body{animation:none}
  .retro-window,.os-menubar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background-color:rgba(255,255,255,.95)}
  .retro-notepad{scroll-behavior:auto;padding-bottom:40px}`;
  document.head.appendChild(light);
})();
