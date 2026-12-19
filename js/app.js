(() => {
  'use strict';
  const W = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bn = (x) => String(x).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const reduced = false; // animations always on (see css: motion preferences)
  const rand = (a, b) => a + Math.random() * (b - a);
  const html = document.documentElement;
  const NS = 'http://www.w3.org/2000/svg';

  /* ───── Frame every inner page like the opening card ───── */
  (() => {
    const A = '<svg class="band" height="22"><rect width="100%" height="22" fill="url(#bandA)"/></svg>';
    const B = '<svg class="band band--b" height="24"><rect width="100%" height="24" fill="url(#bandB)"/></svg>';
    const cn = ['tl', 'tr', 'bl', 'br'].map((c) => `<svg class="corner corner--${c}" viewBox="0 0 36 36" aria-hidden="true"><use href="#alpana"/></svg>`).join('');
    $$('.page .sec').forEach((sec) => {
      const pat = sec.classList.contains('sec--maroon') ? 'wallpm' : 'wallp';
      sec.innerHTML = `<svg class="sec__wall" aria-hidden="true"><rect width="100%" height="100%" fill="url(#${pat})"/></svg>` +
        `<div class="frame frame--top" aria-hidden="true">${A}${B}</div><div class="sec__in">${sec.innerHTML}</div><div class="frame frame--bottom" aria-hidden="true">${B}${A}</div>${cn}`;
    });
  })();

  /* ───── plain text bindings ───── */
  $$('[data-bind]').forEach((el) => { const v = get(W, el.dataset.bind); if (v != null) el.textContent = v; });
  document.title = `${W.groom.first} ও ${W.bride.first} — শুভ বিবাহের নিমন্ত্রণ`;

  /* ───── small icons ───── */
  const ico = {
    cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    clock: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    nav: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5L21 3l-8.5 18-2-7.5z"/></svg>',
    wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg>',
    copy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
  };
  const use = (id, vb, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const mapQ = (q) => encodeURIComponent(q);
  const dirUrl = (q) => `https://www.google.com/maps/dir/?api=1&destination=${mapQ(q)}`;

  /* ───── Couple ───── */
  const photoStyle = (p) => {
    const [fx, fy] = String(p.photoOrigin || '50% 40%').split(/\s+/).map((v) => parseFloat(v));
    return `transform-origin:${fx}% ${fy}%;transform:translate(${50 - fx}%,${50 - fy}%) scale(${+p.photoZoom || 1.7})`;
  };
  const BUST = { groom: '236 26 104 130', bride: '56 0 104 130' };
  const person = (p, who) => {
    const media = p.photo
      ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" decoding="async" style="${photoStyle(p)}">`
      : `<svg class="bust" viewBox="${BUST[who]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#folk-couple" width="400" height="250"/></svg>`;
    const parents = `শ্রী ${esc(p.father)} ও শ্রীমতী ${esc(p.mother)}-এর ${esc(p.relation)}`;
    return `<article class="person reveal">
      <div class="arch">
        <svg class="arch__alp" aria-hidden="true"><use href="#alpana"/></svg>
        <svg class="arch__wreath" viewBox="0 0 236 130" data-wreath aria-hidden="true"></svg>
        <div class="arch__frame"><div class="arch__img">${media}</div></div>
        <svg class="arch__diya arch__diya--l" viewBox="0 -8 100 88" aria-hidden="true"><use href="#diya"/></svg><svg class="arch__diya arch__diya--r" viewBox="0 -8 100 88" aria-hidden="true"><use href="#diya"/></svg>
        <div class="arch__shut" aria-hidden="true"><i class="shutter shutter--l"></i><i class="shutter shutter--r"></i></div>
      </div>
      <div class="person__txt">
        <p class="person__role">${esc(p.role)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="person__rel">${parents}</p>
        <p class="person__home">${esc(p.home)}</p>
        ${p.intro ? `<p class="person__intro">${esc(p.intro)}</p>` : ''}
      </div>
    </article>`;
  };
  // গাঁটছড়া: the knot that ties the groom's chadar to the bride's saree, where "two paths meet"
  const KNOT = `<div class="couple__knot reveal" aria-hidden="true"><svg viewBox="0 0 300 92">
    <path d="M44 0C70 34 112 40 150 46" fill="none" stroke="#7d2e22" stroke-width="3" stroke-dasharray="0 8" stroke-linecap="round"/>
    <path d="M256 92C230 58 188 52 150 46" fill="none" stroke="#7d2e22" stroke-width="3" stroke-dasharray="0 8" stroke-linecap="round"/>
    <path d="M148 46C120 18 96 24 100 44C104 62 130 58 148 46Z" fill="#fffaf0" stroke="#3a1a12" stroke-width="2.2" stroke-linejoin="round"/><path d="M104 36C118 32 132 38 142 46M103 46C118 50 132 50 142 48" fill="none" stroke="#c9291f" stroke-width="2"/>
    <path d="M152 46C180 18 204 24 200 44C196 62 170 58 152 46Z" fill="#c9291f" stroke="#3a1a12" stroke-width="2.2" stroke-linejoin="round"/><path d="M196 36C182 32 168 38 158 46M197 46C182 50 168 50 158 48" fill="none" stroke="#d9a441" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M142 52L126 86L140 82L148 62Z" fill="#fffaf0" stroke="#3a1a12" stroke-width="2" stroke-linejoin="round"/><path d="M130 80L142 66" stroke="#c9291f" stroke-width="2"/>
    <path d="M158 52L174 86L160 82L152 62Z" fill="#c9291f" stroke="#3a1a12" stroke-width="2" stroke-linejoin="round"/><path d="M170 80L158 66" stroke="#d9a441" stroke-width="2"/>
    <circle cx="150" cy="46" r="10" fill="#d9a441" stroke="#3a1a12" stroke-width="2.2"/><circle cx="150" cy="46" r="3.6" fill="#c9291f"/>
  </svg></div>`;
  $('#coupleGrid').innerHTML = person(W.groom, 'groom') + KNOT + person(W.bride, 'bride')
    + '<button type="button" class="btn btn--maroon couple__next" id="coupleNext"></button>';
  const coupleGrid = $('#coupleGrid'), coupleNext = $('#coupleNext');
  const NEXT_LABEL = { groom: 'কনের পরিচয় দেখুন →', bride: '← বরের পরিচয় দেখুন' };
  function showWho(who, open) {
    coupleGrid.dataset.who = who;
    coupleNext.textContent = NEXT_LABEL[who];
    $$('.person', coupleGrid).forEach((p, i) => p.classList.toggle('is-open', false));
    const cur = $$('.person', coupleGrid)[who === 'groom' ? 0 : 1];
    if (open) setTimeout(() => cur.classList.add('is-open'), allReveal || reduced ? 0 : 250);
  }
  showWho('groom', false);
  coupleNext.addEventListener('click', () => showWho(coupleGrid.dataset.who === 'groom' ? 'bride' : 'groom', true));

  /* ───── Message ───── */
  {
    const M = W.message, b = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    const hr = '<div class="inv__hr" aria-hidden="true"><i></i></div>';
    const side = '<svg class="inv__fl" viewBox="0 0 40 60" aria-hidden="true"><use href="#kalka"/></svg>';
    const kk = (c) => `<svg class="inv__kk ${c}" viewBox="0 0 40 60" aria-hidden="true"><use href="#kalka"/></svg>`;
    $('#msgBody').innerHTML = `
      <svg class="inv__orn" viewBox="0 0 180 40" aria-hidden="true"><use href="#orn"/></svg>
      <h2 class="inv__ban" id="msgT">${side}<span><small>${esc(M.titleSmall)}</small><b>${esc(M.titleBig)}</b></span>${side}</h2>
      <p class="inv__greet">${esc(M.greeting)}</p>${hr}
      <p class="inv__t">${esc(M.lead)}</p>
      <p class="inv__date"><span>${esc(M.date)}</span></p>
      <p class="inv__t">${esc(M.then)}</p>
      <p class="inv__names">${esc(M.names)}</p>${hr}
      ${M.paragraphs.map((t) => `<p class="inv__t inv__t--p">${b(t)}</p>`).join('')}
      <p class="inv__bless">${esc(M.blessing)}</p>
      <p class="inv__wish">${side}<span>${esc(M.wish)}</span>${side}</p>
      <p class="inv__close">${esc(M.closing)}</p>${hr}
      <p class="inv__sign">${esc(M.signature)}</p>
      <img class="inv__family" src="assets/family.webp" alt="" width="900" height="617" decoding="async">`;
  }

  /* ───── Events ───── */
  const L = W.events.labels;
  const treeAt = (x) => `<svg x="${x}" y="-40" width="125" height="190" viewBox="-20 0 460 700" overflow="hidden"><use class="btree" href="#btree"/></svg>`;
  const trees = `${treeAt(-12)}<g transform="translate(360 0) scale(-1 1)">${treeAt(-12)}</g>`;
  // লাজহোম: the couple, groom behind the bride in dhuti-panjabi and saree, offer khoi (puffed rice) into the sacred fire together
  const khoi = (x, y, dx, d) => `<circle class="khoi" cx="${x}" cy="${y}" r="1.7" fill="#fffaf0" style="--dx:${dx}px;--dy:${112 - y}px;--d:${d}s"/>`;
  // zari motifs scattered over the bride's saree, and a zig-zag for its border
  const butis = [[-8, -46], [2, -48], [9, -45], [-5, -38], [5, -39], [-10, -30], [0, -31], [9, -29], [-6, -22], [4, -22], [-10, -15], [9, -16]].map(([x, y]) => `<path d="M${x} ${y - 2.2}L${x + 1.3} ${y}L${x} ${y + 2.2}L${x - 1.3} ${y}Z" fill="#f2c24a" opacity=".9"/><circle cx="${x}" cy="${y}" r=".5" fill="#9c101c"/>`).join('');
  const zig = 'M-15 -9.4' + Array.from({ length: 9 }, (_, i) => `l3.33 ${i % 2 ? 3 : -3}`).join('');
  const homa = `
      <defs>
        <linearGradient id="gSkin" x1="0" x2="1"><stop offset="0" stop-color="#e3b087"/><stop offset="1" stop-color="#c98f63"/></linearGradient>
        <linearGradient id="gPanj" x1="0" x2="1"><stop offset="0" stop-color="#f9e9b4"/><stop offset=".55" stop-color="#f3dd9a"/><stop offset="1" stop-color="#d9bb6c"/></linearGradient>
        <linearGradient id="gDhuti" x1="0" x2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#f4ecd8"/><stop offset="1" stop-color="#d9ccae"/></linearGradient>
        <linearGradient id="gSaree" x1="0" x2="1"><stop offset="0" stop-color="#ee3540"/><stop offset=".3" stop-color="#c4161f"/><stop offset=".62" stop-color="#9c101c"/><stop offset="1" stop-color="#cf1e2b"/></linearGradient>
      </defs>
      <g class="kula-base">
        <ellipse cx="156" cy="132" rx="51" ry="8.5" fill="#6e4418"/>
        <ellipse cx="156" cy="129" rx="51" ry="8.5" fill="#d9a85a" stroke="#8a5a24" stroke-width="1.6"/>
        <ellipse cx="156" cy="129" rx="42" ry="6.2" fill="#e6bd72" stroke="#a87634" stroke-width=".9"/>
        <path d="M156 123V135M136 124.4L176 133.6M136 133.6L176 124.4M123 129H189M142 123.4L170 134.6M142 134.6L170 123.4" stroke="#b98a44" stroke-width=".8" opacity=".75" fill="none"/>
        <ellipse cx="156" cy="129" rx="51" ry="8.5" fill="none" stroke="#fff3c8" stroke-width=".8" stroke-dasharray="3 4" opacity=".7"/>
      </g>
      <g transform="translate(143 128)">
        <ellipse cx="2" rx="24" ry="3.5" fill="#000" opacity=".28"/>
        <path d="M-12 -47H13Q17 -26 16 -4H-16Q-17 -26 -12 -47Z" fill="url(#gDhuti)" stroke="#bfae84" stroke-width=".9"/>
        <path d="M-5 -45Q-7 -26 -8 -5M1 -45Q1 -26 0 -5M7 -45Q9 -26 10 -5" fill="none" stroke="#cdbf9f" stroke-width=".9"/><path d="M-3 -17L0 -4L5 -17Q1 -13 -3 -17Z" fill="#efe4c8" stroke="#bfae84" stroke-width=".6"/>
        <path d="M-16 -7H16" stroke="#d9a21c" stroke-width="2.4"/><path d="M-16 -9.6H16" stroke="#b3141f" stroke-width=".9"/>
        <path d="M-12 -2Q-6 -6 -2 -2Q-2 2 -8 2Q-13 2 -12 -2ZM3 -2Q8 -6 13 -2Q14 2 8 2Q3 2 3 -2Z" fill="#4a2512"/>
        <path d="M-13 -81Q0 -86 13 -81L16 -34Q0 -30 -16 -34Z" fill="url(#gPanj)" stroke="#b88a2a" stroke-width="1"/>
        <path d="M0 -82V-31" stroke="#b88a2a" stroke-width=".9"/><circle cx="2.2" cy="-70" r=".9" fill="#a87a14"/><circle cx="2.2" cy="-60" r=".9" fill="#a87a14"/><circle cx="2.2" cy="-50" r=".9" fill="#a87a14"/><circle cx="2.2" cy="-40" r=".9" fill="#a87a14"/>
        <path d="M-7 -82L0 -75L7 -82V-85H-7Z" fill="#f3dd9a" stroke="#b88a2a" stroke-width=".8"/>
        <path d="M-14 -80L-17 -74L13 -42L17 -46Z" fill="#b3141f" stroke="#7a0e16" stroke-width=".8"/><path d="M-17 -74L13 -42" stroke="#e8b83a" stroke-width="1.5"/>
        <path d="M-3.4 -86H3.4V-82H-3.4Z" fill="#c98f63"/>
        <ellipse cx="-5.9" cy="-93" rx="1.3" ry="2" fill="#c98f63"/><ellipse cx="5.9" cy="-93" rx="1.3" ry="2" fill="#c98f63"/>
        <ellipse cx="0" cy="-93" rx="5.8" ry="7.4" fill="url(#gSkin)"/>
        <path d="M-6 -95C-7 -103 7 -103 6 -95C4 -99 -4 -99 -6 -95Z" fill="#23140f"/>
        <path d="M-7.5 -99L-5 -104Q0 -118 5 -104L7.5 -99Q0 -102 -7.5 -99Z" fill="#fffaf0" stroke="#c9a24a" stroke-width=".9"/><path d="M-6.8 -101Q0 -103.4 6.8 -101" fill="none" stroke="#d9a21c" stroke-width="1"/><circle cy="-113" r="1.5" fill="#d9a21c"/>
        <path d="M-4.4 -95.2Q-2.6 -96.4 -1 -95.4M1.4 -95.4Q3 -96.4 4.6 -95.2" fill="none" stroke="#23140f" stroke-width=".8"/>
        <ellipse cx="-2.6" cy="-93.4" rx="1.2" ry=".75" fill="#fff"/><ellipse cx="2.8" cy="-93.4" rx="1.2" ry=".75" fill="#fff"/><circle cx="-2.3" cy="-93.4" r=".6" fill="#23140f"/><circle cx="3.1" cy="-93.4" r=".6" fill="#23140f"/>
        <path d="M.4 -93Q1.5 -90.4 .2 -89.8" fill="none" stroke="#a8693f" stroke-width=".7"/>
        <path d="M-1.6 -86.4Q.2 -85.4 2 -86.4" fill="none" stroke="#8a3a2a" stroke-width="1" stroke-linecap="round"/>
        <circle cx="0" cy="-97.6" r=".7" fill="#e8c35a"/><ellipse cx="-3.6" cy="-89.6" rx="1.6" ry=".9" fill="#d9776a" opacity=".35"/><ellipse cx="4" cy="-89.6" rx="1.6" ry=".9" fill="#d9776a" opacity=".35"/>
      </g>
      <g transform="translate(166 128)">
        <ellipse cx="2" rx="24" ry="3.5" fill="#000" opacity=".28"/>
        <path d="M-12 -74L-19 -30L-8 -26L-8 -60Z" fill="#8e0f1c" stroke="#5a0a12" stroke-width=".8"/><path d="M-19 -30L-8 -26" stroke="#f2c24a" stroke-width="2.6"/><path d="M-16 -50l2 -3 2 3 -2 3zM-14 -40l2 -3 2 3 -2 3z" fill="#f2c24a" opacity=".85"/>
        <path d="M-10 -54H11Q16 -28 15 -3H-15Q-16 -28 -10 -54Z" fill="url(#gSaree)" stroke="#7a0e16" stroke-width=".9"/>
        ${butis}
        <path d="M-3.4 -54H5.4L10 -4H-8Z" fill="#a3101e" opacity=".55"/><path d="M-1 -54L-3.6 -5M1.6 -54L1.6 -5M4.2 -54L6.6 -5" fill="none" stroke="#f08090" stroke-width=".7" opacity=".7"/><path d="M-2.2 -54L-5 -5M3 -54L4.2 -5" fill="none" stroke="#6a0a14" stroke-width=".6"/>
        <path d="M-15 -14H15V-4H-15Z" fill="#7a0e16"/><path d="M-15 -14H15M-15 -4H15" stroke="#f2c24a" stroke-width="1.8"/><path d="${zig}" fill="none" stroke="#f2c24a" stroke-width="1.1" transform="translate(0 3.2)"/><path d="M-15 -16H15" stroke="#f6e2a0" stroke-width=".8"/>
        <path d="M-12 -4Q-6 -7 -2 -4Q-3 -1 -8 -1Q-13 -1 -12 -4ZM3 -4Q8 -7 13 -4Q14 -1 8 -1Q3 -1 3 -4Z" fill="#e8b83a"/>
        <path d="M-10.4 -56H11.2" stroke="#f2c24a" stroke-width="2.4"/><path d="M-9 -55.8h1.6M-5 -55.8h1.6M-1 -55.8h1.6M3 -55.8h1.6M7 -55.8h1.6" stroke="#9c101c" stroke-width="1.2"/>
        <path d="M-9.6 -60H10.4L10.8 -56H-10Z" fill="#d6a077"/><circle cx="1" cy="-57.6" r=".6" fill="#a8693f"/>
        <path d="M-10 -60L-11 -73Q0 -78 11 -73L10.4 -60Z" fill="#e8b83a" stroke="#a87a14" stroke-width=".8"/><path d="M-7 -73.6Q0 -66 7 -73.6" fill="none" stroke="#9c101c" stroke-width="1.4"/><path d="M-6 -73Q0 -67.4 6 -73" fill="none" stroke="#fff3c8" stroke-width=".6"/><path d="M-9.8 -63H10.2" stroke="#a87a14" stroke-width=".8"/>
        <path d="M-12 -75Q-8 -81 -2 -78L14 -57L8 -50Z" fill="#c4161f" stroke="#8e0f1c" stroke-width=".8"/><path d="M-12 -75L8 -50" stroke="#f2c24a" stroke-width="2.6"/><path d="M-2 -78L14 -57" stroke="#f2c24a" stroke-width="1.6"/>
        <path d="M-6 -73l1.8 2.4 -1.8 2.4 -1.8 -2.4zM-1 -67l1.8 2.4 -1.8 2.4 -1.8 -2.4zM4 -61l1.8 2.4 -1.8 2.4 -1.8 -2.4z" fill="#f6dc88" transform="translate(1.6 .8)"/>
        <path d="M-3.2 -80H3.2V-75H-3.2Z" fill="#c98f63"/><path d="M-5.6 -76Q0 -70 5.6 -76" fill="none" stroke="#ffd36a" stroke-width="1.1"/><circle cx="0" cy="-71.6" r="1.1" fill="#d11a2a" stroke="#ffd36a" stroke-width=".5"/>
        <ellipse cx="0" cy="-87" rx="6.2" ry="7.4" fill="url(#gSkin)"/>
        <path d="M-10.6 -76C-13.5 -103 13.5 -103 10.6 -76L8.4 -76C9.4 -96 -9.4 -96 -8.4 -76Z" fill="#d11a2a" stroke="#8e0f1c" stroke-width=".8"/><path d="M-8 -78C-9 -90 -5 -95.4 0 -95.4C5 -95.4 9 -90 8 -78" fill="none" stroke="#e8b83a" stroke-width="1.3"/>
        <path d="M-7 -96L-5 -103L-2 -98L0 -105L2 -98L5 -103L7 -96Z" fill="#ffd36a" stroke="#a87a14" stroke-width=".7"/>
        <path d="M-4.2 -89.2Q-2.6 -90.4 -1 -89.4M1.4 -89.4Q3 -90.4 4.4 -89.2" fill="none" stroke="#23140f" stroke-width=".8"/>
        <ellipse cx="-2.5" cy="-87.4" rx="1.2" ry=".8" fill="#fff"/><ellipse cx="2.7" cy="-87.4" rx="1.2" ry=".8" fill="#fff"/><circle cx="-2.2" cy="-87.4" r=".6" fill="#23140f"/><circle cx="3" cy="-87.4" r=".6" fill="#23140f"/><path d="M-3.8 -87.4H-1.2M1.4 -87.4H4" stroke="#23140f" stroke-width=".5"/>
        <path d="M.3 -87Q1.3 -84.6 .2 -84" fill="none" stroke="#a8693f" stroke-width=".7"/><circle cx="1.3" cy="-84.2" r=".7" fill="none" stroke="#ffd36a" stroke-width=".5"/>
        <path d="M-1.8 -81.4Q.2 -80.2 2.2 -81.4" fill="none" stroke="#a3101e" stroke-width="1.3" stroke-linecap="round"/><circle cx="0" cy="-91.6" r="1" fill="#d11a2a"/>
        <ellipse cx="-3.5" cy="-83.6" rx="1.6" ry=".9" fill="#d9776a" opacity=".4"/><ellipse cx="4" cy="-83.6" rx="1.6" ry=".9" fill="#d9776a" opacity=".4"/>
        <circle cx="-5.4" cy="-83" r="1" fill="#ffd36a"/><circle cx="5.4" cy="-83" r="1" fill="#ffd36a"/>
      </g>
      <path d="M130 55Q131 78 158 77Q170 77 182 80" fill="none" stroke="#e9d08a" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M156 52Q167 71 181 76" fill="none" stroke="#f3dd9a" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M176 56Q180 66 186 75" fill="none" stroke="#c4161f" stroke-width="4.2" stroke-linecap="round"/><path d="M182 72.6L184.4 74.6M180.4 74.2L182.8 76.2" stroke="#ffd36a" stroke-width="1.2" stroke-linecap="round"/>
      <g transform="translate(196 77) rotate(14)">
        <clipPath id="kulaClip"><path d="M15 -7.5C2 -12 -19 -10 -19 0C-19 10 2 12 15 7.5Z"/></clipPath>
        <path d="M15 -7.5C2 -12 -19 -10 -19 0C-19 10 2 12 15 7.5Z" fill="#e2b567"/>
        <g clip-path="url(#kulaClip)" stroke="#b07f3a" stroke-width=".9" opacity=".85"><path d="M-22 -12L8 14M-16 -12L14 14M-10 -12L20 14M-4 -12L26 14M2 -12L32 14M8 -12L38 14"/><path d="M-22 14L8 -12M-16 14L14 -12M-10 14L20 -12M-4 14L26 -12M2 14L32 -12M8 14L38 -12"/></g>
        <path d="M15 -7.5C2 -12 -19 -10 -19 0C-19 10 2 12 15 7.5" fill="none" stroke="#8a5a24" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M15 -7.5C2 -12 -19 -10 -19 0C-19 10 2 12 15 7.5" fill="none" stroke="#f1d08e" stroke-width=".7" stroke-dasharray="1.6 2.2"/>
        <path d="M15 -7.5V7.5" stroke="#8a5a24" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M-12 -3C-9 -9 -4 -9 -2 -5C1 -10 7 -9 9 -4C11 -2 12 1 10 4C6 7 -6 7 -12 3Z" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".6"/>
        <circle cx="-7" cy="-4.5" r="1.1" fill="#fff"/><circle cx="1" cy="-6.5" r="1.1" fill="#fff"/><circle cx="7" cy="-4" r="1.1" fill="#fff"/><circle cx="12" cy="1" r="1" fill="#fffaf0"/><circle cx="13" cy="4.5" r=".9" fill="#fffaf0"/>
      </g>
      <circle cx="183.4" cy="80.6" r="2.1" fill="#d6a077"/><circle cx="182.4" cy="77.6" r="2.1" fill="#d6a077"/><circle cx="185" cy="78.6" r="1.9" fill="#d6a077"/>
      <g transform="translate(48 0)">
        <path d="M150 128H210L205 113H155Z" fill="#8a3b1f" stroke="#4b1b0b" stroke-width="1.4"/><path d="M158 120H202" stroke="#5f2f1b" stroke-width="1"/>
        <path d="M158 113L200 108" stroke="#5b2c14" stroke-width="5" stroke-linecap="round"/><path d="M162 108L202 113" stroke="#6e3517" stroke-width="5" stroke-linecap="round"/>
        <g class="flames">
          <path class="flame" d="M180 112C158 110 160 92 172 82C172 92 177 94 180 86C181 72 176 68 184 54C190 70 206 88 200 102C198 110 192 112 180 112Z" fill="#ff7a1a"/>
          <path class="flame flame--b" d="M180 112C168 111 168 98 176 90C177 97 180 98 182 92C184 82 183 80 187 72C192 84 196 96 192 104C190 110 186 112 180 112Z" fill="#ffc233"/>
          <path class="flame flame--c" d="M180 112C174 111 174 104 179 98C181 102 183 102 184 98C187 103 188 108 186 110C184 112 182 112 180 112Z" fill="#fff3b0"/>
        </g>
        <g class="sparks" fill="#ffd36a"><circle cx="176" cy="70" r="1.3" style="--d:0s"/><circle cx="186" cy="64" r="1.1" style="--d:.7s"/><circle cx="181" cy="58" r="1.2" style="--d:1.3s"/></g>
      </g>
      ${[[208, 79, 20, 0], [210, 82, 18, .4], [207, 81, 22, .8], [209, 80, 20, 1.2], [211, 83, 18, 1.5]].map(([x, y, dx, d]) => khoi(x, y, dx, d)).join('')}`;
  const bub = (x, y, d) => `<circle class="bub" cx="${x}" cy="${y}" r="1.3" fill="#fff" style="--d:${d}s"/>`;
  const SCENE = {
    // ছাদনাতলা: banana trees, mangal ghot on an alpana, diyas, wooden floor
    ghot: `<rect width="360" height="150" fill="#7d2e22"/><g transform="translate(180 150)" opacity=".16" style="color:#fff4dc"><use href="#alpana" x="-130" y="-190" width="260" height="260"/></g>
      <path d="M0 128H360V150H0Z" fill="#8a4b2e"/><path d="M0 128H360" stroke="#5f2f1b" stroke-width="3"/>
      ${trees}
      <circle class="kglow" cx="228" cy="100" r="46" fill="#ffd36a"/>
      ${homa}`,
    // প্রীতিভোজ: a laid table — cold drinks, rui fish, rice, mutton, chicken and egg curry
    lotus: `<rect width="360" height="150" fill="#5a0c16"/><g opacity=".1" style="color:#fff4dc"><use href="#alpana" x="40" y="-40" width="280" height="280"/></g>
      <path d="M0 112H360V150H0Z" fill="#f3e4c2"/><path d="M0 112H360" stroke="#d9a21c" stroke-width="3"/><path d="M0 117H360" stroke="#b3141f" stroke-width="1.4" stroke-dasharray="6 5"/><path d="M0 138H360" stroke="#d9a21c" stroke-width="1" opacity=".6"/>
      <g class="fd" style="--d:.5s" transform="translate(30 124)">
        <ellipse rx="10" ry="2.6" fill="#000" opacity=".2"/><path d="M-8 -40H8L6 0H-6Z" fill="#3b1a10" stroke="#e8f4f8" stroke-width="1.2" stroke-linejoin="round"/><path d="M-7.4 -40H7.4V-36H-7.4Z" fill="#c9a97a"/><path d="M-5 -30L-3 -4" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"/>
        <rect x="-4" y="-30" width="5" height="5" rx="1" fill="#fff" opacity=".45" transform="rotate(14 -1 -28)"/><rect x="0" y="-22" width="5" height="5" rx="1" fill="#fff" opacity=".4" transform="rotate(-10 2 -20)"/>
        <path d="M2 -34L9 -52" stroke="#d6342c" stroke-width="2" stroke-linecap="round"/><path d="M3.4 -37L6 -44" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        ${bub(-2, -8, 0)}${bub(3, -12, .6)}${bub(-4, -16, 1.2)}${bub(1, -6, 1.7)}
      </g>
      <g class="fd" style="--d:.65s" transform="translate(54 124)">
        <ellipse rx="10" ry="2.6" fill="#000" opacity=".2"/><path d="M-8 -40H8L6 0H-6Z" fill="#f08a1c" stroke="#e8f4f8" stroke-width="1.2" stroke-linejoin="round" opacity=".95"/><path d="M-5 -30L-3 -4" stroke="#fff" stroke-width="1.4" opacity=".45" stroke-linecap="round"/>
        <circle cx="9" cy="-38" r="6" fill="#ffd34a" stroke="#d9a21c" stroke-width="1"/><path d="M9 -44V-32M3 -38H15M4.8 -42.2L13.2 -33.8M13.2 -42.2L4.8 -33.8" stroke="#fff3b0" stroke-width=".8"/>
        <path d="M-2 -34L-9 -52" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M-3.4 -37L-6 -44" stroke="#d6342c" stroke-width="2" stroke-linecap="round"/>
        ${bub(-2, -8, .3)}${bub(3, -12, .9)}${bub(-3, -18, 1.4)}${bub(2, -5, 1.9)}
      </g>
      <g class="fd" style="--d:.8s" transform="translate(76 124)">
        <ellipse rx="8" ry="2.4" fill="#000" opacity=".2"/><path d="M-7 0V-24Q-7 -31 -3 -33V-46H3V-33Q7 -31 7 -24V0Z" fill="#2f9a4a" stroke="#165a26" stroke-width="1.2"/><path d="M-7 -20H7V-8H-7Z" fill="#fffaf0"/><circle cy="-14" r="3" fill="#d6342c"/><path d="M-3.6 -47H3.6" stroke="#c9a97a" stroke-width="2.6" stroke-linecap="round"/><path d="M-4.4 -28L-4 -22" stroke="#fff" stroke-width="1.2" opacity=".5" stroke-linecap="round"/>
        ${bub(-2, -24, .4)}${bub(2, -28, 1.1)}${bub(0, -22, 1.7)}
      </g>
      <g class="fd" style="--d:.95s" transform="translate(114 124)">
        <ellipse rx="31" ry="7" fill="#fffaf0" stroke="#cdb88a" stroke-width="1.2"/><ellipse rx="25" ry="5" fill="none" stroke="#e8dcc0" stroke-width="1"/>
        <ellipse cy="-1" rx="24" ry="5" fill="#e8a33a" opacity=".8"/>
        <path d="M-22 -3C-14 -15 8 -15 18 -3C8 5 -14 5 -22 -3Z" fill="#d9893a" stroke="#8a4a1a" stroke-width="1.2"/><path d="M18 -3L28 -11L26 -3L28 5Z" fill="#c8742a" stroke="#8a4a1a" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M-8 -12C-4 -16 4 -16 8 -12" fill="none" stroke="#c8742a" stroke-width="2" stroke-linecap="round"/><g fill="none" stroke="#a85f1e" stroke-width=".8"><path d="M-8 -6Q-5 -10 -2 -6Q1 -10 4 -6Q7 -10 10 -6"/><path d="M-10 -2Q-7 -6 -4 -2Q-1 -6 2 -2Q5 -6 8 -2"/></g>
        <circle cx="-16" cy="-6" r="2.2" fill="#fffaf0" stroke="#5a2a10" stroke-width=".7"/><circle cx="-16.4" cy="-6" r="1" fill="#2b1a16"/>
        <path d="M-26 3A6 6 0 0 1 -14 3Z" fill="#f2d24a" stroke="#b8941a" stroke-width=".8"/><path d="M12 3C16 -1 22 0 24 3C18 5 14 5 12 3Z" fill="#2f9a3a"/>
        <g class="steam" fill="none" stroke="#fff4dc" stroke-width="1.8" stroke-linecap="round"><path d="M-8 -14C-14 -22 -2 -26 -8 -34"/><path d="M2 -15C-4 -23 8 -27 2 -35" style="--i:1"/><path d="M12 -14C6 -22 18 -26 12 -34" style="--i:2"/></g>
      </g>
      <g class="fd" style="--d:1.1s" transform="translate(174 124)">
        <path d="M-43 1C-32 -9 32 -9 43 1C32 12 -32 12 -43 1Z" fill="#3b7a38" stroke="#1d4d22" stroke-width="1.4"/><path d="M-43 1H43" stroke="#bfe39a" stroke-width="1.4"/><path d="M-30 -3C-10 -6 10 -6 30 -3M-30 6C-10 9 10 9 30 6" fill="none" stroke="#2c6330" stroke-width=".8" opacity=".7"/>
        <ellipse rx="31" ry="7" fill="#fffaf0" stroke="#cdb88a" stroke-width="1.2"/><ellipse rx="25" ry="5" fill="none" stroke="#e8dcc0" stroke-width="1"/>
        <path d="M-21 -2C-21 -26 21 -26 21 -2C10 3 -10 3 -21 -2Z" fill="#fffdf6" stroke="#d8cdb4" stroke-width="1.2"/>
        <g fill="#efe5cc"><ellipse cx="-8" cy="-12" rx="2.6" ry="1.1" transform="rotate(-30 -8 -12)"/><ellipse cx="2" cy="-17" rx="2.6" ry="1.1" transform="rotate(20 2 -17)"/><ellipse cx="8" cy="-9" rx="2.6" ry="1.1" transform="rotate(-10 8 -9)"/><ellipse cx="-2" cy="-7" rx="2.6" ry="1.1" transform="rotate(40 -2 -7)"/><ellipse cx="-13" cy="-5" rx="2.6" ry="1.1"/></g>
        <path d="M10 -4C16 -12 20 -8 24 -12" fill="none" stroke="#2f9a3a" stroke-width="2.2" stroke-linecap="round"/><path d="M-4 -23C-2 -28 4 -27 3 -22Z" fill="#2f9a3a"/>
        <g class="steam" fill="none" stroke="#fff4dc" stroke-width="2" stroke-linecap="round"><path d="M-8 -26C-14 -34 -2 -38 -8 -46"/><path d="M2 -28C-4 -36 8 -40 2 -48" style="--i:1"/><path d="M12 -26C6 -34 18 -38 12 -46" style="--i:2"/></g>
      </g>
      <g class="fd" style="--d:1.25s" transform="translate(232 124)">
        <ellipse rx="25" ry="6" fill="#000" opacity=".16"/>
        <path d="M-22 -14H22C20 -3 11 2 0 2C-11 2 -20 -3 -22 -14Z" fill="#cfd6d8" stroke="#6b7478" stroke-width="1.2"/><ellipse cy="-14" rx="22" ry="5" fill="#9a3a14" stroke="#6b7478" stroke-width="1.2"/>
        <ellipse cx="-9" cy="-14.5" rx="7" ry="3.6" fill="#5a2410"/><ellipse cx="6" cy="-15" rx="7" ry="3.6" fill="#6a2c12"/><ellipse cx="14" cy="-13" rx="4.6" ry="2.6" fill="#5a2410"/>
        <path d="M-15 -16L-20 -20" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round"/><circle cx="-21" cy="-21" r="1.8" fill="#fffaf0"/><path d="M12 -17L16 -21" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="-22" r="1.8" fill="#fffaf0"/>
        <path d="M-12 -16Q-8 -17 -4 -16M3 -17Q7 -18 11 -17" fill="none" stroke="#e8b25a" stroke-width="1" opacity=".8"/><circle cx="-2" cy="-13" r="1" fill="#2f9a3a"/><circle cx="1" cy="-12" r=".9" fill="#2f9a3a"/>
        <g class="steam" fill="none" stroke="#fff4dc" stroke-width="1.8" stroke-linecap="round"><path d="M-8 -22C-14 -30 -2 -34 -8 -42"/><path d="M3 -23C-3 -31 9 -35 3 -43" style="--i:1"/><path d="M13 -22C7 -30 19 -34 13 -42" style="--i:2"/></g>
      </g>
      <g class="fd" style="--d:1.4s" transform="translate(280 124)">
        <ellipse rx="29" ry="6.6" fill="#fffaf0" stroke="#cdb88a" stroke-width="1.2"/><ellipse rx="23" ry="4.6" fill="none" stroke="#e8dcc0" stroke-width="1"/>
        <g transform="translate(-9 -3) rotate(-18)"><path d="M-10 0C-15 -11 -2 -17 7 -11C13 -7 10 2 1 2Z" fill="#c9722b" stroke="#7a3a10" stroke-width="1.2"/><path d="M-6 -4Q-2 -8 3 -6M-4 0Q0 -3 5 -2" fill="none" stroke="#e8a04a" stroke-width="1" opacity=".8"/><path d="M7 -11L15 -16" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round"/><circle cx="16.5" cy="-18" r="2.2" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".6"/></g>
        <g transform="translate(9 -2) rotate(16)"><path d="M-10 0C-15 -11 -2 -17 7 -11C13 -7 10 2 1 2Z" fill="#d4802f" stroke="#7a3a10" stroke-width="1.2"/><path d="M-6 -4Q-2 -8 3 -6M-4 0Q0 -3 5 -2" fill="none" stroke="#e8a04a" stroke-width="1" opacity=".8"/><path d="M7 -11L15 -16" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round"/><circle cx="16.5" cy="-18" r="2.2" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".6"/></g>
        <path d="M-4 3C0 0 8 0 10 3C5 5 -1 5 -4 3Z" fill="#2f9a3a"/>
        <g class="steam" fill="none" stroke="#fff4dc" stroke-width="1.8" stroke-linecap="round"><path d="M-6 -20C-12 -28 0 -32 -6 -40"/><path d="M5 -21C-1 -29 11 -33 5 -41" style="--i:1"/></g>
      </g>
      <g class="fd" style="--d:1.55s" transform="translate(327 124) scale(.88)">
        <ellipse rx="22" ry="5.4" fill="#000" opacity=".16"/>
        <path d="M-18 -9H18C16 -1 8 3 0 3C-8 3 -16 -1 -18 -9Z" fill="#e8dcc0" stroke="#8a7a52" stroke-width="1.2"/><ellipse cy="-9" rx="18" ry="4.2" fill="#c8622a" stroke="#8a7a52" stroke-width="1.2"/>
        <ellipse cx="-6" cy="-10" rx="7.2" ry="4.4" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".8"/><circle cx="-6" cy="-10" r="2.8" fill="#f2b705"/><ellipse cx="8" cy="-9.6" rx="7.2" ry="4.2" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".8"/><circle cx="8" cy="-9.6" r="2.8" fill="#f2b705"/>
        <circle cx="-5.2" cy="-10.8" r=".8" fill="#fff3b0"/><circle cx="8.8" cy="-10.4" r=".8" fill="#fff3b0"/><circle cx="0" cy="-7" r=".9" fill="#2f9a3a"/>
        <g class="steam" fill="none" stroke="#fff4dc" stroke-width="1.6" stroke-linecap="round"><path d="M-4 -16C-9 -23 1 -26 -4 -33"/><path d="M5 -16C0 -23 10 -26 5 -33" style="--i:1"/></g>
      </g>
      <circle class="glow" cx="11.5" cy="129" r="12" fill="#ffd36a"/><circle class="glow glow--b" cx="348.5" cy="129" r="12" fill="#ffd36a"/>
      <svg x="1" y="119" width="21" height="16.8" viewBox="0 0 100 80"><use href="#diya"/></svg><svg x="338" y="119" width="21" height="16.8" viewBox="0 0 100 80"><use href="#diya"/></svg>`,
  };
  const row = (icon, label, value, extra = '') =>
    `<div class="ev__row">${icon}<div><dt>${esc(label)}</dt><dd>${value}${extra}</dd></div></div>`;
  const tbd = `<span class="is-tbd">${esc(W.events.tbd)}</span>`;
  $('#eventGrid').innerHTML = W.events.items.map((e) => {
    const [day, ...restDate] = (e.date || '').split(' ');
    const dateBlock = e.date
      ? `<div class="ev__date" aria-label="${esc([e.weekday, e.date].filter(Boolean).join(', '))}"><b aria-hidden="true">${esc(day)}</b><hr class="ev__vr"><span aria-hidden="true"><i>${esc(restDate.join(' '))}</i>${e.weekday ? `<em>${esc(e.weekday)}</em>` : ''}</span></div>`
      : `<div class="ev__date ev__date--tbd">${ico.cal}<span>${esc(L.date)}: ${tbd}</span></div>`;
    const steps = e.rituals.includes('·') ? e.rituals.split('·').map((s) => s.trim()).filter(Boolean) : null;
    return `<article class="ev ev--${esc(e.theme)} reveal"><div class="ev__in">
      ${e.image ? `<div class="ev__top ev__top--photo" aria-hidden="true">
        <div class="ph"><img src="${esc(e.image)}" alt="" decoding="async"></div>
      </div>` : `<div class="ev__top" aria-hidden="true">
        <svg class="ev__scene" viewBox="0 0 360 150" preserveAspectRatio="xMidYMax meet">${SCENE[e.theme] || SCENE.ghot}</svg>
      </div>`}
      <div class="ev__body">
        <h3>${esc(e.title)}</h3>
        <p class="ev__sub">${esc(e.subtitle)}</p>
        ${dateBlock}
        <dl class="ev__rows">
          ${row(ico.clock, L.time, e.time ? esc(e.time) : tbd)}
          ${row(ico.pin, L.venue, esc(e.venue), `<small>${esc(e.address)}</small>`)}
        </dl>
        ${steps ? `<ul class="ev__chips">${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : `<p class="ev__note">${esc(e.rituals)}</p>`}
        <a class="btn btn--maroon" href="${dirUrl(e.mapQuery)}" target="_blank" rel="noopener">${ico.nav}${esc(L.map)}</a>
      </div>
    </div></article>`;
  }).join('');

  /* ───── Alpona on every page: a big one that blooms in and turns, plus two small ones in the corners ───── */
  $$('.page > .sec').forEach((sec) => {
    const mk = (cls) => { const a = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); a.setAttribute('class', cls); a.setAttribute('aria-hidden', 'true'); a.innerHTML = '<use href="#alpana"/>'; return a; };
    if (!sec.querySelector(':scope > .sec__alp')) sec.prepend(mk('sec__alp'));
    sec.prepend(mk('sec__alp2 sec__alp2--tr'), mk('sec__alp2 sec__alp2--bl'));
  });

  /* ───── Places (de-duplicated by map query) ───── */
  const seen = new Set();
  $('#placeGrid').innerHTML = W.events.items.filter((e) => !seen.has(e.mapQuery) && seen.add(e.mapQuery)).map((e) =>
    `<article class="place reveal"><div class="place__in">
      <div class="place__top" aria-hidden="true">
        <svg viewBox="0 0 360 130" preserveAspectRatio="xMidYMid slice">
          <g class="pl__dots" fill="#f6e6b4"><circle cx="40" cy="30" r="1.6"/><circle cx="96" cy="16" r="1.2"/><circle cx="318" cy="24" r="1.6"/><circle cx="290" cy="104" r="1.2"/><circle cx="62" cy="96" r="1.4"/></g>
          <path class="pl__road" d="M24 108C76 30 128 122 184 70S250 40 262 84" fill="none" stroke="#f6e6b4" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round"/>
          <path class="pl__trail" pathLength="100" d="M24 108C76 30 128 122 184 70S250 40 262 84" fill="none" stroke="#e3c27a" stroke-width="3" stroke-linecap="round"/>
          <circle class="pl__start" cx="24" cy="108" r="5" fill="#fffaf0" stroke="#e3c27a" stroke-width="2"/>
          <g transform="translate(262 92)">
            <ellipse class="pl__ring" rx="10" ry="4" fill="none" stroke="#f6e6b4" stroke-width="1.6"/>
            <ellipse class="pl__ring pl__ring--b" rx="10" ry="4" fill="none" stroke="#f6e6b4" stroke-width="1.6"/>
            <ellipse rx="9" ry="3.2" fill="#000" opacity=".28"/>
            <g class="pl__pin"><g class="pl__bob"><path d="M0 -4C-13 -22 -18 -30 -18 -40A18 18 0 0 1 18 -40C18 -30 13 -22 0 -4Z" fill="#d6342c" stroke="#fffaf0" stroke-width="2.4" stroke-linejoin="round"/><circle cy="-40" r="7" fill="#fffaf0"/><circle cy="-40" r="3" fill="#b3141f"/></g></g>
          </g>
        </svg>
      </div>
      <div class="place__body">
        <p class="place__kind">${esc(e.subtitle)}</p>
        <h3>${esc(e.venue)}</h3>
        <p class="place__addr">${esc(e.address)}</p>
        <div class="place__map"><i class="pm__c pm__c--tl"></i><i class="pm__c pm__c--tr"></i><i class="pm__c pm__c--bl"></i><i class="pm__c pm__c--br"></i><iframe title="${esc(e.venue)} — মানচিত্র" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${mapQ(e.mapQuery)}&z=${W.location.zoom}&output=embed"></iframe><span class="pm__vig" aria-hidden="true"></span><span class="pm__pin" aria-hidden="true"><svg viewBox="-20 -44 40 52"><path d="M0 6C-12 -10 -17 -18 -17 -26A17 17 0 0 1 17 -26C17 -18 12 -10 0 6Z" fill="#d6342c" stroke="#fffaf0" stroke-width="2.4" stroke-linejoin="round"/><circle cy="-26" r="6.5" fill="#fffaf0"/><circle cy="-26" r="2.8" fill="#b3141f"/></svg></span><svg class="pm__compass" viewBox="-20 -20 40 40" aria-hidden="true"><circle r="18" fill="#fbf3e3" stroke="#7d2e22" stroke-width="2"/><path d="M0 -13L4 0L0 13L-4 0Z" fill="#c9291f"/><path d="M0 -13L4 0H-4Z" fill="#7d2e22"/><circle r="2" fill="#e3c27a" stroke="#7d2e22" stroke-width=".8"/></svg></div>
        <a class="btn btn--maroon" href="${dirUrl(e.mapQuery)}" target="_blank" rel="noopener">${ico.nav}${esc(W.location.directions)}</a>
      </div>
    </div></article>`).join('');

  /* ───── Countdown ───── */
  const target = new Date(W.date.countdownTo).getTime();
  const tiles = $('#cdTiles');
  const U = W.countdown.units;
  const keys = ['days', 'hours', 'minutes', 'seconds'];
  tiles.innerHTML = keys.map((k) => `<div class="tile"><b>০</b><span>${esc(U[k])}</span></div>`).join('');
  const nums = $$('b', tiles);
  let cdTimer = null;
  function tick() {
    let r = Math.floor((target - Date.now()) / 1000);
    if (!Number.isFinite(r)) { tiles.hidden = true; clearInterval(cdTimer); return; }
    if (r <= 0) { tiles.hidden = true; $('#cdDone').hidden = false; clearInterval(cdTimer); return; }
    const v = [Math.floor(r / 86400), Math.floor((r % 86400) / 3600), Math.floor((r % 3600) / 60), r % 60];
    v.forEach((n, i) => { const t = bn(i === 0 ? n : String(n).padStart(2, '0')); if (nums[i].textContent !== t) nums[i].textContent = t; });
  }
  tick();
  cdTimer = setInterval(tick, 1000);

  /* ───── Closing photo (replaces the folk scene when a photo is set) ───── */
  if (W.blessing.photo) {
    const sec = $('#blessing .sec__in');
    $$('.scene, .tree', sec).forEach((e) => e.remove());
    const fig = document.createElement('figure');
    fig.className = 'arch arch--wide closePhoto reveal';
    fig.innerHTML = `<span class="halo" aria-hidden="true"></span><span class="halo halo--b" aria-hidden="true"></span><svg class="arch__wreath" viewBox="0 0 236 130" data-wreath aria-hidden="true"></svg><div class="arch__frame"><div class="arch__img"><img src="${esc(W.blessing.photo)}" alt="${esc(W.blessing.photoAlt || '')}" loading="lazy" decoding="async"></div></div>`;
    $('.close__text', sec).after(fig);
    sec.classList.add('has-photo');
  }

 /* /!* ───── Closing actions ───── *!/
  const B = W.blessing;
  const url = B.shareUrl || location.href.split('#')[0];
  const wa = `https://wa.me/?text=${encodeURIComponent(`${B.shareText} ${url}`)}`;
  $('#closeActions').innerHTML =
    `<a class="btn btn--green" href="${wa}" target="_blank" rel="noopener">${ico.wa}${esc(B.whatsappLabel)}</a>` +
    `<button class="btn btn--ghost" type="button" id="copyBtn">${ico.copy}<span>${esc(B.copyLabel)}</span></button>` +
    (B.rsvpWhatsapp ? `<a class="btn btn--gold" href="https://wa.me/${esc(B.rsvpWhatsapp)}?text=${encodeURIComponent(B.rsvpText)}" target="_blank" rel="noopener">${esc(B.rsvpLabel)}</a>` : '');
  $('#copyBtn').addEventListener('click', async (e) => {
    const lab = $('span', e.currentTarget);
    try { await navigator.clipboard.writeText(url); } catch (_) {
      const t = document.createElement('textarea'); t.value = url; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (__) {} t.remove();
    }
    lab.textContent = B.copiedLabel;
    setTimeout(() => { lab.textContent = B.copyLabel; }, 2600);
  });*/

  /* ───── Garlands (swags) ───── */
  function flowerTag(id, x, y, size, rot = 0) {
    const t = rot ? ` transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})"` : '';
    return `<use href="#${id}" x="${f1(x - size / 2)}" y="${f1(y - size / 2)}" width="${size}" height="${size}"${t}/>`;
  }
  const f1 = (n) => Math.round(n * 10) / 10;
  function buildSwags(host) {
    const w = Math.round(host.clientWidth || host.parentElement.clientWidth);
    if (!w) return;
    const card = host.dataset.swags === 'card';
    const beli = host.dataset.mix === 'beli';
    const n = Math.max(2, Math.round(w / (card ? 170 : 150)));
    const sw = w / n, sag = Math.min(52, sw * 0.34), y0 = 10, H = 112;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x0 = i * sw;
      s += `<path d="M${f1(x0)} ${y0}Q${f1(x0 + sw / 2)} ${y0 + 2 * sag} ${f1(x0 + sw)} ${y0}" fill="none" stroke="#5f6d2a" stroke-width="1.6"/>`;
      const k = Math.max(7, Math.round(sw / (beli ? 12 : 11)));
      for (let j = 0; j < k; j++) {
        const t = (j + 0.5) / k, x = x0 + t * sw, y = y0 + 4 * sag * t * (1 - t);
        const slope = Math.atan2(4 * sag * (1 - 2 * t), sw) * 180 / Math.PI;
        if (beli) {
          s += flowerTag(j % 4 === 2 ? 'rose' : j % 2 ? 'shola' : 'jasmine', x, y + 2, j % 4 === 2 ? 17 : j % 2 ? 15 : 12, j * 31);
        } else {
          s += `<use href="#aam" x="${f1(x - 6)}" y="${f1(y - 1)}" width="12" height="31" transform="rotate(${f1(slope)} ${f1(x)} ${f1(y)})"/>`;
          if (j % 3 === 1) s += flowerTag(j % 6 === 1 ? 'rose' : 'jasmine', x, y, j % 6 === 1 ? 16 : 12, j * 37);
        }
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = i === 0 ? 14 : i === n ? w - 14 : i * sw;
      const len = 36 + ((i * 3) % 4) * 11, cnt = Math.floor(len / 14);
      s += `<path d="M${f1(x)} ${y0}V${y0 + len}" stroke="#5f6d2a" stroke-width="1.3"/>`;
      for (let c = 0; c < cnt; c++) s += flowerTag(c % 2 ? 'jasmine' : 'shola', x, y0 + 8 + c * 14, c % 2 ? 12 : 16, c * 40);
      s += flowerTag('rose', x, y0 + len + 8, 18);
    }
    host.innerHTML = `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" aria-hidden="true">${s}</svg>`;
  }
  function buildWreath(svg) {
    const d = svg.dataset;
    const cx = +d.cx || 118, cy = +d.cy || 130, r = +d.r || 105, a0 = +d.a0 || 187, a1 = +d.a1 || 353, cnt = +d.n || 15, big = +d.size || 23;
    let s = '';
    const at = (k) => { const deg = a0 + (k * (a1 - a0)) / cnt, a = deg * Math.PI / 180; return [deg, cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    // mango-leaf fringe pointing outward, then jasmine / rose / shola flowers on the ring
    for (let k = 0; k <= cnt * 2; k++) {
      const deg = a0 + (k * (a1 - a0)) / (cnt * 2), a = deg * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const lw = f1(big * 0.46), lh = f1(big * 1.15);
      s += `<use href="#aam" x="${f1(x - lw / 2)}" y="${f1(y - lh * 0.12)}" width="${lw}" height="${lh}" transform="rotate(${f1(deg - 90)} ${f1(x)} ${f1(y)})"/>`;
    }
    for (let k = 0; k <= cnt; k++) {
      const [, x, y] = at(k), m = k % 3;
      // Bengali garland: orange genda (marigold) with shola and beli (jasmine)
      s += flowerTag(m === 1 ? 'jasmine' : m === 2 ? 'shola' : 'genda', x, y, m === 1 ? f1(big * 0.62) : m === 2 ? f1(big * 0.8) : f1(big * 1.0), k * 37);
    }
    s += flowerTag('genda', cx - r, cy - 2, f1(big * 1.3)) + flowerTag('genda', cx + r, cy - 2, f1(big * 1.3));
    svg.innerHTML = s;
  }
  const swagHosts = $$('[data-swags]');
  const ro = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => { const w = Math.round(e.contentRect.width); if (e.target._w !== w) { e.target._w = w; buildSwags(e.target); } })) : null;
  swagHosts.forEach((h) => (ro ? ro.observe(h) : buildSwags(h)));
  $$('[data-wreath]').forEach(buildWreath);

  /* ───── Petals ───── */
  const colors = ['#d6342c', '#c9291f', '#fff1cf', '#ffffff', '#f2b9c0'];
  const petal = (once) => {
    const p = document.createElement('i');
    p.className = 'petal' + (once ? ' petal--once' : '');
    const t = once ? rand(4.5, 8) : rand(9, 17);
    p.style.cssText = `--x:${rand(0, 100)}%;--s:${rand(8, 15).toFixed(1)}px;--c:${colors[(Math.random() * colors.length) | 0]};--t:${t.toFixed(1)}s;--w:${once ? rand(0, 1.2).toFixed(2) : (-rand(0, t)).toFixed(1)}s;--dx:${rand(-90, 90).toFixed(0)}px;--r:${rand(260, 720).toFixed(0)}deg`;
    if (once) p.addEventListener('animationend', () => p.remove());
    return p;
  };
  const narrow = innerWidth < 600;
  const petalHosts = $$('[data-petals]');
  if (!reduced) {
    petalHosts.forEach((h) => { const n = narrow ? 9 : 16; for (let i = 0; i < n; i++) h.append(petal(false)); });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '80px' });
      petalHosts.forEach((h) => io.observe(h));
    }
  }
  function flowerRain() {
    if (reduced) return;
    const host = $('#rain'), ids = ['rose', 'shola', 'jasmine', 'rose', 'rose', 'jasmine', 'shola'];
    const wave = (n, delay) => {
      for (let i = 0; i < n; i++) {
        const el = document.createElement('div'), s = rand(15, 32).toFixed(0), t = rand(3.4, 6.2), id = ids[(Math.random() * ids.length) | 0];
        el.className = 'fl';
        el.style.cssText = `--x:${rand(-2, 100).toFixed(1)}%;--s:${s}px;--t:${t.toFixed(1)}s;--w:${(delay + rand(0, 2.2)).toFixed(2)}s;--dx:${rand(-80, 80).toFixed(0)}px;--r:${rand(-540, 540).toFixed(0)}deg`;
        el.innerHTML = `<svg width="${s}" height="${s}" aria-hidden="true"><use href="#${id}" width="${s}" height="${s}"/></svg>`;
        el.addEventListener('animationend', () => el.remove());
        host.append(el);
      }
    };
    wave(narrow ? 46 : 80, 0);
    wave(narrow ? 30 : 56, 1.6);
  }
  function burst(host) { if (reduced) return; for (let i = 0; i < (narrow ? 22 : 40); i++) host.append(petal(true)); }

  /* ───── Music (local file or YouTube embed), starts when the invitation opens ───── */
  const M = W.music || {};
  const musicBtn = $('#musicBtn');
  let audio = null, yt = null, ytReady = false, playing = false, wantPlay = false;
  let userPaused = false;
  function setPlaying(p) {
    playing = p;
    musicBtn.classList.toggle('is-on', p);
    musicBtn.setAttribute('aria-pressed', String(p));
    $('#musicLabel').textContent = p ? M.on : M.off;
    musicBtn.title = p ? M.on : M.off;
  }
  function makeAudio() {
    audio = new Audio(M.src); audio.loop = true; audio.preload = 'auto'; audio.volume = (M.volume ?? 70) / 100;
    // Start silently at load (browsers allow muted autoplay), then unmute on the first tap.
    if (!/iPad|iPhone|iPod/.test(navigator.userAgent)) audio.muted = true;
    audio.setAttribute('playsinline', ''); audio.setAttribute('webkit-playsinline', '');
    audio.addEventListener('pause', () => setPlaying(false));
    audio.addEventListener('playing', () => { setPlaying(!audio.muted); if (!audio.muted) musicBtn.classList.remove('needs-tap'); });
    audio.addEventListener('volumechange', () => { if (!audio.paused) setPlaying(!audio.muted); });
    audio.addEventListener('error', () => { console.error('Music file could not be loaded:', M.src); musicBtn.classList.add('needs-tap'); });
  }
  if (M.youtubeId) {
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player('ytHost', {
        host: 'https://www.youtube-nocookie.com',
        videoId: M.youtubeId,
        playerVars: { playsinline: 1, controls: 0, rel: 0, loop: 1, playlist: M.youtubeId, start: M.start || 0, modestbranding: 1, disablekb: 1, origin: location.protocol.startsWith('http') ? location.origin : undefined },
        events: {
          onReady: () => { ytReady = true; yt.setVolume(M.volume ?? 70); if (wantPlay) yt.playVideo(); },
          onStateChange: (e) => { if (e.data === 1) { setPlaying(true); musicBtn.classList.remove('needs-tap'); } else if (e.data === 2) setPlaying(false); },
          // YouTube refused to play (e.g. the page is opened as a local file): use the mp3 if one is set.
          onError: (e) => { console.error('YouTube player error', e.data); yt = null; ytReady = false; if (M.src) { makeAudio(); if (wantPlay && !userPaused) playMusic(); } else musicBtn.classList.add('needs-tap'); },
        },
      });
    };
    const tag = document.createElement('script'); tag.src = 'https://www.youtube.com/iframe_api'; tag.async = true; document.head.append(tag);
  } else if (M.src) {
    makeAudio();
  }
  const hasMusic = !!(M.src || M.youtubeId);
  // iPhone: play through the media channel so the silent switch doesn't mute it.
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  setPlaying(false);
  function playMusic(silent) {
    wantPlay = true;
    if (audio) { if (!silent) audio.muted = false; audio.play().then(() => musicBtn.classList.remove('needs-tap')).catch(() => { setPlaying(false); if (!silent) musicBtn.classList.add('needs-tap'); }); }
    else if (ytReady && yt) yt.playVideo();
  }
  function pauseMusic() {
    wantPlay = false;
    if (audio) audio.pause(); else if (ytReady && yt) yt.pauseVideo();
  }
  musicBtn.addEventListener('click', () => { if (playing) { userPaused = true; pauseMusic(); } else { userPaused = false; playMusic(); } });
  // If the browser blocked sound on the first tap, try again on the next tap anywhere (unless the guest paused it).
  // Browsers block sound until the guest touches the page, so try at load and again on the very first touch/key anywhere.
  if (hasMusic) {
    musicBtn.hidden = false; // visible on the gate too, as a manual fallback
    if (!isIOS) playMusic(true); // iOS ignores/blocks silent autoplay; wait for the first tap there
    // Phones only allow sound after a completed tap (touchend/click), not on touchstart, so keep listening until it plays.
    const evs = ['click', 'touchend', 'pointerup', 'keydown'];
    const firstGesture = (ev) => {
      if (ev && ev.target && ev.target.closest && ev.target.closest('#musicBtn')) return; // the button handles itself
      if (playing) { evs.forEach((t) => document.removeEventListener(t, firstGesture)); return; }
      if (!userPaused) playMusic();
    };
    evs.forEach((t) => document.addEventListener(t, firstGesture, { passive: true }));
  }
  ['touchend', 'click'].forEach((t) => document.addEventListener(t, () => { if (opened && wantPlay && !playing && !userPaused) playMusic(); }, { passive: true }));

  /* ───── Pager: previous / next with animated page turns ───── */
  const pages = $$('.page');
  const gate = $('#gate'), nav = $('#pnav'), openBtn = $('#openBtn'), more = $('#moreLink');
  const prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn'), dotsEl = $('#dots');
  const nameOf = (p) => (p.id === 'gate' ? W.nav.start : (W.nav.links.find((l) => l[0] === p.id) || [0, ''])[1]);
  dotsEl.innerHTML = pages.map((p, i) => `<button class="dot" type="button" data-i="${i}" aria-label="${esc(nameOf(p))}"><i></i></button>`).join('');
  const allReveal = /[?&]reveal=all/.test(location.search);
  let pg = 0, lock = false, opened = false;
  function paint() {
    $$('.dot', dotsEl).forEach((d, i) => { d.classList.toggle('is-on', i === pg); d.setAttribute('aria-current', i === pg ? 'page' : 'false'); });
    prevBtn.style.visibility = pg === 0 ? 'hidden' : '';
    nextBtn.style.visibility = pg === pages.length - 1 ? 'hidden' : '';
  }
  // The previous / next bar stays fixed at the bottom on every page after the opening scene.
  const shint = $('#shint');
  function checkEnd() {
    const on = opened && pg > 0;
    nav.classList.toggle('is-up', on);
    html.classList.toggle('nav-on', on);
    // "scroll down" hint while the page has more below the fold
    const cur = pages[pg];
    const more = !!cur && opened && pg > 0 && welcome.hidden && cur.scrollHeight - cur.clientHeight > 40 && cur.scrollTop + cur.clientHeight < cur.scrollHeight - 40;
    shint.hidden = !more;
  }
  shint.addEventListener('click', () => { const cur = pages[pg]; cur.scrollTo({ top: cur.scrollTop + cur.clientHeight * .7, behavior: 'smooth' }); });
  addEventListener('load', () => setTimeout(checkEnd, 1500));
  setInterval(checkEnd, 1200);
  pages.forEach((p) => p.addEventListener('scroll', checkEnd, { passive: true }));
  addEventListener('resize', checkEnd);
  // Janala: the portrait shutters swing open one after another when the couple page appears; tap a portrait to replay.
  function openShutters(page) {
    showWho('groom', false);
    const p = $$('.person', page)[0];
    setTimeout(() => p.classList.add('is-open'), allReveal || reduced ? 0 : 1000);
  }
  $('#coupleGrid').addEventListener('click', (e) => { const p = e.target.closest('.person'); if (p && e.target.closest('.arch')) p.classList.toggle('is-open'); });
  // রাজকীয় চিঠি: the family message starts as a folded, sealed letter and unfolds panel by panel.
  function foldLetter(page, instant) {
    if (reduced) return;
    $$('.lfold', page).forEach((n) => n.remove());
    const letter = $('.letter', page);
    if (!letter) return;
    letter.classList.remove('is-folded'); letter.style.width = '';
    const w = letter.offsetWidth, h = letter.offsetHeight;
    if (!w || !h) return;
    const h1 = Math.round(h / 3), h3 = h - 2 * h1;
    const slice = (off) => {
      const c = letter.cloneNode(true);
      c.classList.remove('reveal', 'is-in'); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true');
      $$('[id]', c).forEach((e) => e.removeAttribute('id'));
      c.style.cssText = `position:absolute;left:0;top:${-off}px;width:${w}px;height:${h}px;margin:0;opacity:1;translate:none`;
      return c;
    };
    const seal = '<svg class="lf__seal" width="70" height="70" aria-hidden="true"><use href="#alpana"/></svg>';
    const panel = (cls, off, hh, top, back) => {
      const d = document.createElement('div');
      d.className = 'lf ' + cls; d.style.cssText = `top:${top}px;height:${hh}px`;
      d.innerHTML = '<div class="lf__f"></div>' + (back === null ? '' : `<div class="lf__b">${back}</div>`);
      $('.lf__f', d).append(slice(off));
      return d;
    };
    const wrap = document.createElement('div');
    wrap.className = 'lfold'; wrap.style.height = h + 'px';
    wrap.append(panel('lf--mid', h1, h1, h1, null), panel('lf--top', 0, h1, 0, seal), panel('lf--bot', 2 * h1, h3, 2 * h1, ''));
    letter.before(wrap);
    letter.style.width = w + 'px'; letter.classList.add('is-folded');
    wrap.addEventListener('click', () => wrap.classList.toggle('is-open'));
    if (instant) { wrap.classList.add('no-anim', 'is-open'); requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.remove('no-anim'))); }
    else setTimeout(() => wrap.classList.add('is-open'), 350);
  }
  let foldT;
  // fonts load lazily once the page is first shown; re-measure the letter when they land so its height is right
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { clearTimeout(foldT); foldT = setTimeout(() => { const pgEl = pages[pg]; if (pgEl && pgEl.id === 'message') foldLetter(pgEl, true); }, 120); });
  addEventListener('resize', () => { clearTimeout(foldT); foldT = setTimeout(() => { const pgEl = pages[pg]; if (pgEl && pgEl.id === 'message') foldLetter(pgEl, true); }, 250); });

  /* ───── আতশবাজি: fireworks over the last page (canvas, no libraries) ───── */
  const fireworks = (() => {
    let cv, cx, raf, rockets = [], sparks = [], until = 0, nextAt = 0, dpr = 1;
    const cols = ['#ffd36b', '#ff6a3d', '#e5322d', '#fff1c1', '#f2a33a', '#ff8fa3'];
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    const launch = () => {
      const x = rand(.15, .85) * innerWidth;
      rockets.push({ x, y: innerHeight, vx: rand(-.6, .6), vy: -rand(innerHeight * .017, innerHeight * .023), ty: rand(.14, .42) * innerHeight, c: cols[(Math.random() * cols.length) | 0] });
    };
    const boom = (x, y, c) => {
      const n = narrow ? 46 : 70, two = Math.random() < .4, c2 = cols[(Math.random() * cols.length) | 0];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + rand(-.05, .05), v = rand(1.2, 4.2) * (i % 2 && two ? .55 : 1);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, d: rand(.011, .018), c: i % 2 && two ? c2 : c });
      }
    };
    const frame = (t) => {
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.save(); cx.scale(dpr, dpr); cx.globalCompositeOperation = 'lighter';
      if (t < until && t > nextAt) { launch(); if (Math.random() < .35) launch(); nextAt = t + rand(450, 900); }
      rockets = rockets.filter((r) => {
        r.x += r.vx; r.y += r.vy; r.vy *= .985;
        cx.fillStyle = r.c; cx.globalAlpha = .9; cx.fillRect(r.x - 1, r.y, 2, 6);
        if (r.y <= r.ty || r.vy > -2) { boom(r.x, r.y, r.c); return false; }
        return true;
      });
      sparks = sparks.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy = p.vy * .985 + .045; p.life -= p.d;
        if (p.life <= 0) return false;
        cx.globalAlpha = Math.max(p.life, 0); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 1.6 * p.life + .4, 0, 6.283); cx.fill();
        return true;
      });
      cx.restore();
      if (t < until || rockets.length || sparks.length) raf = requestAnimationFrame(frame); else stop();
    };
    function stop() { cancelAnimationFrame(raf); raf = 0; rockets = []; sparks = []; if (cv) cv.remove(); cv = null; }
    return {
      start(ms = 9000) {
        if (reduced || raf) return;
        cv = document.createElement('canvas'); cv.className = 'fireworks'; cv.setAttribute('aria-hidden', 'true');
        document.body.append(cv); cx = cv.getContext('2d'); size();
        const t0 = performance.now(); until = t0 + ms; nextAt = t0 + 500;
        raf = requestAnimationFrame(frame);
      },
      stop,
    };
  })();

  function reveal(page, early) {
    if (page.id === 'blessing') setTimeout(() => { if (pages[pg] === page) fireworks.start(); }, allReveal ? 0 : 900); else fireworks.stop();
    if (page.id === 'couple') openShutters(page);
    if (page.id === 'message') (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => requestAnimationFrame(() => foldLetter(page, allReveal)), 120));
    const rs = $$('.reveal', page);
    rs.forEach((r) => r.classList.remove('is-in'));
    if (allReveal || reduced) { rs.forEach((r) => r.classList.add('is-in')); return; }
    void page.offsetWidth;
    rs.forEach((r, i) => setTimeout(() => r.classList.add('is-in'), (early ? 0 : 280) + i * (early ? 80 : 120)));
  }
  function go(i, instant, passWelcome) {
    if (lock || i < 0 || i >= pages.length || i === pg) return;
    // from the opening scene, "next page" first shows the welcome card
    if (pg === 0 && i === 1 && !passWelcome && !instant && welcome.hidden) { showWelcome(); return; }
    const dir = i > pg ? 1 : -1, from = pages[pg], to = pages[i];
    to.scrollTop = 0;
    from.classList.remove('is-active');
    to.classList.add('is-active');
    to.scrollTop = 0; from.scrollTop = 0; requestAnimationFrame(() => { to.scrollTop = 0; });
    pg = i; paint(); reveal(to, true); checkEnd();
    $('#pageStatus').textContent = nameOf(to);
    try { history.replaceState(null, '', '#' + to.id); } catch (_) {}
    if (instant || reduced) { to.focus({ preventScroll: true }); return; }
    from.classList.add(dir > 0 ? 'out-l' : 'out-r');
    to.classList.add(dir > 0 ? 'in-r' : 'in-l');
    lock = true;
    setTimeout(() => { from.classList.remove('out-l', 'out-r'); to.classList.remove('in-r', 'in-l'); lock = false; to.focus({ preventScroll: true }); }, 1050);
  }
  prevBtn.addEventListener('click', () => go(pg - 1));
  nextBtn.addEventListener('click', () => go(pg + 1));
  more.addEventListener('click', () => go(1));
  dotsEl.addEventListener('click', (e) => { const d = e.target.closest('.dot'); if (d) go(+d.dataset.i); });
  document.addEventListener('keydown', (e) => {
    if (!opened || !welcome.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') go(pg + 1); else if (e.key === 'ArrowLeft') go(pg - 1);
  });
  let tx = null, ty = null;
  $('#pager').addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  $('#pager').addEventListener('touchend', (e) => {
    if (tx == null || !opened || !welcome.hidden) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) go(pg + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ───── Welcome card: shown after opening; tap it to go to the next page ───── */
  const welcome = $('#welcome');
  function showWelcome() {
    welcome.hidden = false; welcome.classList.remove('is-out');
    $('#welcomeCard').focus({ preventScroll: true });
    burst($('.petals', welcome));
  }
  function closeWelcome() {
    if (welcome.hidden || welcome.classList.contains('is-out')) return;
    welcome.classList.add('is-out');
    setTimeout(() => { welcome.hidden = true; welcome.classList.remove('is-out'); }, reduced ? 0 : 450);
    go(1, false, true);
  }
  // Only the button moves on; taps on the card or backdrop, Escape and swipes do nothing.
  $('#welcomeGo').addEventListener('click', closeWelcome);
  document.addEventListener('keydown', (e) => { if (!welcome.hidden && e.key === 'Escape') e.preventDefault(); });

  /* ───── মালা বদল: garlands fly between the bride and groom on the opening scene ───── */
  (() => {
    const svg = $('#malaBodol'), wrap = $('#coupleWrap');
    if (!svg) return;
    const bz = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
    const chain = (a, b, c, d, n, r) => Array.from({ length: n + 1 }, (_, i) => {
      const [x, y] = bz(a, b, c, d, i / n), big = i % 2 === 0;
      return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${big ? r : r - 0.8}" fill="${big ? '#fffaf0' : '#c9291f'}" stroke="#3a1a12" stroke-width="1.1"/>` + (big ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.1" fill="#e0b84a"/>` : '');
    }).join('');
    // each garland is drawn where it ends up (on the partner's neck); the animation brings it from the giver's hands
    svg.innerHTML =
      `<g transform="translate(290 234) scale(.9) translate(-290 -234)"><g class="mb mb--a mb__in">${chain([272, 104], [256, 156], [302, 190], [318, 106], 17, 5.2)}</g></g>` +
      `<g transform="translate(105 234) scale(.9) translate(-105 -234)"><g class="mb mb--b mb__in">${chain([93, 94], [86, 134], [128, 140], [127, 98], 14, 4.6)}</g></g>`;
    const play = () => {
      svg.classList.remove('is-play', 'is-done'); void svg.getBoundingClientRect();
      if (reduced) { svg.classList.add('is-done'); return; }
      svg.classList.add('is-play');
      setTimeout(() => svg.classList.add('is-done'), 4300);
    };
    setTimeout(play, reduced ? 0 : 1100);
    wrap.addEventListener('click', play);
  })();

  /* ───── তিন ফোঁটা: the three dots (holud, sindoor, holud) a Hindu family puts at the top of an invitation ───── */
  (() => {
    const host = $('#gateDrops');
    if (!host) return;
    // hand-dabbed powder: rough edge, heaped centre, fine grain and a few stray specks (different every time)
    const pal = { y: ['#f7c62a', '#e0a000', '#b87800'], r: ['#e0301f', '#b81c12', '#7a0b0a'] };
    const rnd = (a, b) => a + Math.random() * (b - a);
    host.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <filter id="powder" x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="9" result="g"/>
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 .45" result="ga"/>
        <feComposite in="d" in2="ga" operator="in"/>
      </filter></defs></svg>` + ['y', 'r', 'y'].map((c, i) => {
      const [hi, mid, lo] = pal[c], R = c === 'r' ? 11 : 9.5;
      const specks = Array.from({ length: 7 }, () => { const a = rnd(0, 6.28), d = rnd(R + 2, R + 8); return `<circle cx="${(18 + Math.cos(a) * d).toFixed(1)}" cy="${(18 + Math.sin(a) * d).toFixed(1)}" r="${rnd(.5, 1.3).toFixed(1)}" fill="${mid}" opacity="${rnd(.5, .9).toFixed(2)}"/>`; }).join('');
      return `<svg class="fota fota--${c}" viewBox="0 0 36 36" style="--d:${(.6 + i * .35).toFixed(2)}s;rotate:${Math.round(rnd(-25, 25))}deg" aria-hidden="true">
        <defs><radialGradient id="pg${c}${i}" cx="46%" cy="42%" r="62%"><stop offset="0" stop-color="${lo}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${hi}"/></radialGradient></defs>
        <ellipse cx="18" cy="19.5" rx="${R}" ry="${R - 1}" fill="rgba(60,20,0,.18)" filter="url(#powder)"/>
        <ellipse cx="18" cy="18" rx="${R}" ry="${R - .8}" fill="url(#pg${c}${i})" filter="url(#powder)"/>${specks}</svg>`;
    }).join('');
  })();

  /* ───── Names plaque: two shutter doors (janala) open to reveal অনিক ও পলাশিকা ───── */
  (() => {
    const pl = $('#gateNames');
    if (!pl) return;
    pl.insertAdjacentHTML('beforeend', '<span class="plaque__shut" aria-hidden="true"><i class="shutter shutter--l"></i><i class="shutter shutter--r"></i></span>');
    setTimeout(() => pl.classList.add('is-open'), reduced ? 0 : 900);
    pl.addEventListener('click', () => pl.classList.toggle('is-open'));
  })();

  /* ───── Gate: open the invitation ───── */
  function open(instant) {
    if (opened) return; opened = true;
    gate.classList.add('is-open');
    html.classList.remove('is-sealed'); html.classList.add('has-nav');
    nav.hidden = false;
    paint(); checkEnd();
    if (hasMusic) { musicBtn.hidden = false; if (!instant) playMusic(); }
    if (!instant) { burst($('[data-petals]', gate)); flowerRain(); fireworks.start(8000); }
    swagHosts.forEach(buildSwags);
    if (!instant) setTimeout(showWelcome, reduced ? 0 : 900);
  }
  openBtn.addEventListener('click', () => { if (opened) go(1); else open(false); });
  paint();
  const startIdx = location.hash ? pages.findIndex((p) => '#' + p.id === location.hash) : -1;
  if (startIdx > 0) { open(true); go(startIdx, true); }

  /* ───── Keep the clock right when the tab returns ───── */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
})();
