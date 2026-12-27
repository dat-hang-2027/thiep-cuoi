(() => {
  const BAN = (document.currentScript.src.match(/\?.*/) || [''])[0]; // số bản, để trình duyệt không giữ ảnh cũ
  const T = window.THIEP, K = docKhach(location.search), $ = s => document.querySelector(s);
  const dat = (s, t) => document.querySelectorAll(s).forEach(e => (e.textContent = t));
  const an = (s, co) => { $(s).hidden = !co; };
  document.documentElement.classList.add('js');
  const [Y, M, D] = T.ngay.split('-').map(Number), hai = n => String(n).padStart(2, '0');
  const thu = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date(Y, M - 1, D).getDay()];
  dat('.ten', K.ten); dat('.x', K.x); dat('.m', K.m); dat('.re', T.chuRe); dat('.dau', T.coDau);
  document.querySelectorAll('.vong i').forEach((e, i) => (e.textContent = T.chuCaiDau[i]));
  dat('.ngaythu', `${thu}, ${hai(D)}.${hai(M)}.${Y}`); dat('.gio', `${T.gio} ${T.buoi}`); dat('#am', T.amLich && `(${T.amLich})`);
  dat('#noi', T.noi); dat('#diachi', T.diaChi); an('#diachi', T.diaChi); an('#bando', T.banDo); if (T.banDo) $('#bando').href = T.banDo;
  an('#ho', T.nhaTrai.length || T.nhaGai.length);
  for (const [s, ds] of [['#nt', T.nhaTrai], ['#ng', T.nhaGai]]) ds.forEach((t, i) => $(s).append(...(i ? [document.createElement('br')] : []), t));

  // Tờ lịch, tuần bắt đầu từ thứ Hai
  dat('#thang', `Tháng ${M}, ${Y}`);
  const o = $('#o'), them = (tag, t = '') => { const e = document.createElement(tag); e.textContent = t; o.append(e); return e; };
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(t => them('i', t));
  for (let k = (new Date(Y, M - 1, 1).getDay() + 6) % 7; k--;) them('span');
  for (let d = 1; d <= new Date(Y, M, 0).getDate(); d++) if (d === D) them('b', d).insertAdjacentHTML('beforeend', '<svg viewBox="0 0 60 54" aria-hidden="true"><path d="M30 50C10 36 3 25 6 14C10 2 25 3 30 15C36 2 52 4 54 16C56 28 45 38 30 50Z" fill="#7391c8" stroke="#33496e" stroke-width="2"/></svg>'); else them('span', d);

  // Album: chạm vào ảnh để xem lớn, vuốt hoặc bấm mũi tên để chuyển
  const xem = $('#xem'), khung = [...document.querySelectorAll('.anh')].filter(e => T.anh[e.dataset.n - 1] || e.remove());
  let dang = 0, chamX = null;
  const mo = k => { dang = (k + khung.length) % khung.length; $('#xem img').src = [].concat(T.anh[khung[dang].dataset.n - 1])[0] + BAN; $('#xem p').textContent = `${dang + 1} / ${khung.length}`; if (!xem.open) xem.showModal(); };
  khung.forEach((e, k) => {
    const [src, vt = '50% 10%', z = 1] = [].concat(T.anh[e.dataset.n - 1]), i = new Image();
    i.loading = 'lazy'; i.decoding = 'async'; i.alt = `Ảnh cưới ${T.chuRe} và ${T.coDau}, ảnh ${k + 1}`;
    i.style.cssText = `object-position:${vt}` + (z > 1 ? `;transform-origin:${vt};transform:scale(${z})` : '');
    i.onerror = () => { const c = document.createElement('figcaption'); c.textContent = `thiếu ${src.split('/').pop()}`; e.replaceChildren(c); };
    i.src = src + BAN; e.append(i); e.tabIndex = 0; e.setAttribute('role', 'button');
    e.onclick = () => mo(k); e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); mo(k); } };
  });
  $('#xem .truoc').onclick = () => mo(dang - 1); $('#xem .sau').onclick = () => mo(dang + 1); $('#xem .dong').onclick = () => xem.close();
  xem.onclick = v => { if (v.target === xem) xem.close(); };
  xem.onkeydown = v => { if (v.key === 'ArrowLeft') mo(dang - 1); if (v.key === 'ArrowRight') mo(dang + 1); };
  xem.ontouchstart = v => { chamX = v.touches.length === 1 ? v.touches[0].clientX : null; };
  xem.ontouchend = v => { if (chamX === null) return; const d = v.changedTouches[0].clientX - chamX; chamX = null; if (Math.abs(d) > 45) mo(dang + (d < 0 ? 1 : -1)); };

  // Cánh hoa rơi và bướm
  const bay = $('#bay');
  for (let i = 0; i < 12; i++) { const p = document.createElement('b'); p.style.cssText = `left:${Math.random() * 100}%;--dx:${Math.random() * 120 - 60};animation-duration:${9 + Math.random() * 8}s;animation-delay:${-Math.random() * 15}s;scale:${.6 + Math.random() * .6}`; bay.append(p); }
  const MAU = ['#b9b1de', '#8fb0d6', '#f6d98a', '#f4bcc8', '#fffaf0', '#9d90cf'], so = (a, b) => a + Math.random() * (b - a);
  const buom = (lop, i, css) => bay.insertAdjacentHTML('beforeend', `<svg class="buom ${lop}" viewBox="0 0 40 30" style="${css}"><g style="animation-duration:${so(.26, .44)}s" fill="${MAU[i % 6]}" stroke="#33496e" stroke-width="1.6"><path d="M20 15C14 0 2 0 3 9C4 15 12 17 20 15C10 17 7 27 13 27C18 27 20 20 20 15C20 20 22 27 27 27C33 27 30 17 20 15C28 17 36 15 37 9C38 0 26 0 20 15Z"/></g></svg>`);
  // 18 con lượn quanh vườn, rải đều theo ô; thêm 14 con ùa ra khi cổng mở
  for (let i = 0; i < 18; i++) buom('', i, `left:${(i % 3) * 32 + so(2, 26)}%;top:${Math.floor(i / 3) * 15 + so(8, 20)}%;width:calc(${so(4.4, 8.4)}*var(--u));--a:${so(-26, 26)};--b:${so(-30, 30)};--c:${so(-24, 24)};--d:${so(-26, 26)};animation-duration:${so(9, 16)}s;animation-delay:${-so(0, 16)}s`);
  for (let i = 0; i < 14; i++) { const g = i / 14 * 6.283 + so(-.2, .2); buom('ua', i, `left:46%;top:62%;width:calc(${so(5.5, 10)}*var(--u));--a:${Math.cos(g) * so(60, 85)};--b:${Math.sin(g) * so(80, 120) - 25};animation-delay:${so(.7, 1.9)}s`); }

  // Nhạc: file mp3 nếu có, không thì hộp nhạc Canon (Pachelbel)
  let au, ctx, hen, bat = false, not = 0, ke = 0;
  const HOA = [50, 45, 47, 42, 43, 38, 43, 45], CA = [78, 76, 74, 73, 71, 69, 71, 73, 74, 73, 71, 69, 67, 66, 67, 64];
  const keu = (m, t, v, dai) => [1, 3].forEach((h, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 440 * 2 ** ((m - 69) / 12) * h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v / (i * 6 + 1), t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dai / (i + 1)); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dai); });
  const xep = () => { while (ke < ctx.currentTime + 1.5) { const g = HOA[not % 8], nho = [47, 42].includes(g) && not % 8 < 4 ? 3 : 4; keu(CA[not % 16], ke, .13, 2.6); [0, 7, 12, 12 + nho].forEach((d, i) => keu(g + d, ke + i * .4, .05, 1.8)); ke += 1.6; not++; } };
  const nhac = b => {
    bat = b; $('#nhac').setAttribute('aria-pressed', b);
    if (T.nhac) { au ||= Object.assign(new Audio(T.nhac), { loop: true }); b ? au.play().catch(() => nhac(false)) : au.pause(); return; }
    clearInterval(hen);
    if (b) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); ke = Math.max(ke, ctx.currentTime + .1); xep(); hen = setInterval(xep, 400); } else ctx?.suspend();
  };
  $('#nhac').onclick = () => nhac(!bat);
  let dungTam = false;
  document.addEventListener('visibilitychange', () => { if (document.hidden && bat) { dungTam = true; nhac(false); } else if (!document.hidden && dungTam) { dungTam = false; nhac(true); } });

  const hienDan = () => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('roi'); io.unobserve(e.target); } }), { threshold: .12 }); document.querySelectorAll('.hien').forEach(e => io.observe(e)); io.observe($('#duong')); };
  $('#mo').onclick = () => {
    if (document.body.classList.contains('di')) return;
    const nhanh = matchMedia('(prefers-reduced-motion:reduce)').matches;
    document.body.classList.add('di'); $('#ron').removeAttribute('aria-hidden'); $('#nhac').hidden = false; nhac(true); $('#mo').tabIndex = -1;
    setTimeout(() => document.body.classList.add('xuong'), nhanh ? 0 : 3300);
    setTimeout(() => { $('#giay').hidden = false; document.body.classList.remove('khoa'); hienDan(); }, nhanh ? 0 : 4300);
  };
})();
