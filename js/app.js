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
  $('#coupleGrid').innerHTML = person(W.groom, 'groom') + KNOT + person(W.bride, 'bride');

  /* ───── Message ───── */
  $('#msgBody').innerHTML = W.message.paragraphs.map((t) => `<p>${esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`).join('');

  /* ───── Events ───── */
  const L = W.events.labels;
  const treeAt = (x) => `<svg x="${x}" y="-40" width="125" height="190" viewBox="-20 0 460 700" overflow="hidden"><use class="btree" href="#btree"/></svg>`;
  const trees = `${treeAt(-12)}<g transform="translate(360 0) scale(-1 1)">${treeAt(-12)}</g>`;
  const SCENE = {
    // ছাদনাতলা: banana trees, mangal ghot on an alpana, diyas, wooden floor
    ghot: `<rect width="360" height="150" fill="#7d2e22"/><g transform="translate(180 150)" opacity=".16" style="color:#fff4dc"><use href="#alpana" x="-130" y="-190" width="260" height="260"/></g>
      <path d="M0 128H360V150H0Z" fill="#8a4b2e"/><path d="M0 128H360" stroke="#5f2f1b" stroke-width="3"/>
      ${trees}
      <circle class="kglow" cx="180" cy="78" r="52" fill="#ffd36a"/><circle class="glow" cx="114" cy="118" r="20" fill="#ffd36a"/><circle class="glow glow--b" cx="246" cy="118" r="20" fill="#ffd36a"/>
      <svg x="140" y="22" width="80" height="113" viewBox="0 0 120 170"><use href="#kalash"/></svg>
      <svg x="96" y="106" width="36" height="29" viewBox="0 0 100 80"><use href="#diya"/></svg><svg x="228" y="106" width="36" height="29" viewBox="0 0 100 80"><use href="#diya"/></svg>`,
    // প্রীতিভোজ: banana-leaf plate with rice, fish, bowls and sweets
    lotus: `<rect width="360" height="150" fill="#5a0c16"/><g opacity=".1" style="color:#fff4dc"><use href="#alpana" x="40" y="-40" width="280" height="280"/></g>
      <path d="M0 128H360V150H0Z" fill="#8a4b2e"/><path d="M0 128H360" stroke="#5f2f1b" stroke-width="3"/>
      <path d="M52 96C66 56 294 56 308 96C294 134 66 134 52 96Z" fill="#3b7a38" stroke="#1d4d22" stroke-width="2"/><path d="M52 96H308" stroke="#bfe39a" stroke-width="2.2"/><path d="M66 82C140 70 220 70 294 82M64 110C140 124 220 124 296 110" fill="none" stroke="#2c6330" stroke-width="1" opacity=".7"/>
      <ellipse cx="150" cy="92" rx="30" ry="17" fill="#fffaf0" stroke="#cdb88a" stroke-width="1.2"/><g fill="#e8dcc0"><circle cx="138" cy="86" r="1.6"/><circle cx="152" cy="82" r="1.6"/><circle cx="162" cy="90" r="1.6"/><circle cx="144" cy="96" r="1.6"/><circle cx="158" cy="98" r="1.6"/></g>
      <path d="M92 104C104 94 124 94 134 104C124 114 104 114 92 104Z" fill="#cfd6d8" stroke="#6b7478" stroke-width="1.2"/><path d="M92 104L80 96V112Z" fill="#b6bec1" stroke="#6b7478" stroke-width="1.2"/><circle cx="125" cy="102" r="1.6" fill="#2b2f30"/>
      <g stroke="#7a4a1c" stroke-width="1.4"><circle cx="206" cy="82" r="12" fill="#c8923a"/><circle cx="232" cy="96" r="12" fill="#c8923a"/><circle cx="206" cy="108" r="12" fill="#c8923a"/></g><circle cx="206" cy="82" r="8" fill="#a8441c"/><circle cx="232" cy="96" r="8" fill="#e8c35a"/><circle cx="206" cy="108" r="8" fill="#f5efe0"/>
      <circle cx="264" cy="86" r="8" fill="#fffaf0" stroke="#cdb88a"/><circle cx="276" cy="98" r="8" fill="#fffaf0" stroke="#cdb88a"/><path d="M168 74C178 66 186 70 188 80" fill="none" stroke="#2f9a3a" stroke-width="3" stroke-linecap="round"/><path d="M172 112C180 104 192 106 196 114Z" fill="#f2d24a" stroke="#b8941a" stroke-width="1"/>
      <circle class="glow" cx="33" cy="104" r="22" fill="#ffd36a"/><circle class="glow glow--b" cx="327" cy="104" r="22" fill="#ffd36a"/>
      <svg x="10" y="98" width="46" height="37" viewBox="0 0 100 80"><use href="#diya"/></svg><svg x="304" y="98" width="46" height="37" viewBox="0 0 100 80"><use href="#diya"/></svg>
      <g class="steam" fill="none" stroke="#fff4dc" stroke-width="2.6" stroke-linecap="round"><path d="M138 78C130 68 146 62 138 52"/><path d="M152 76C144 66 160 60 152 48" style="--i:1"/><path d="M166 78C158 68 174 62 166 52" style="--i:2"/></g>`,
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
      <div class="ev__top" aria-hidden="true">
        <svg class="ev__scene" viewBox="0 0 360 150" preserveAspectRatio="xMidYMax meet">${SCENE[e.theme] || SCENE.ghot}</svg>
        ${e.theme === 'lotus' ? '<div class="swags" data-swags="card" data-mix="beli"></div>' : ''}
      </div>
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
        <p class="place__kind">${esc(e.title)}</p>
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
          s += flowerTag(j % 4 === 2 ? 'joba' : j % 2 ? 'shola' : 'jasmine', x, y + 2, j % 4 === 2 ? 17 : j % 2 ? 15 : 12, j * 31);
        } else {
          s += `<use href="#aam" x="${f1(x - 6)}" y="${f1(y - 1)}" width="12" height="31" transform="rotate(${f1(slope)} ${f1(x)} ${f1(y)})"/>`;
          if (j % 3 === 1) s += flowerTag(j % 6 === 1 ? 'joba' : 'jasmine', x, y, j % 6 === 1 ? 16 : 12, j * 37);
        }
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = i === 0 ? 14 : i === n ? w - 14 : i * sw;
      const len = 36 + ((i * 3) % 4) * 11, cnt = Math.floor(len / 14);
      s += `<path d="M${f1(x)} ${y0}V${y0 + len}" stroke="#5f6d2a" stroke-width="1.3"/>`;
      for (let c = 0; c < cnt; c++) s += flowerTag(c % 2 ? 'jasmine' : 'shola', x, y0 + 8 + c * 14, c % 2 ? 12 : 16, c * 40);
      s += flowerTag('joba', x, y0 + len + 8, 18);
    }
    host.innerHTML = `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" aria-hidden="true">${s}</svg>`;
  }
  function buildWreath(svg) {
    const d = svg.dataset;
    const cx = +d.cx || 118, cy = +d.cy || 130, r = +d.r || 105, a0 = +d.a0 || 187, a1 = +d.a1 || 353, cnt = +d.n || 15, big = +d.size || 23;
    let s = '';
    const at = (k) => { const deg = a0 + (k * (a1 - a0)) / cnt, a = deg * Math.PI / 180; return [deg, cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    // mango-leaf fringe pointing outward, then jasmine / joba / shola flowers on the ring
    for (let k = 0; k <= cnt * 2; k++) {
      const deg = a0 + (k * (a1 - a0)) / (cnt * 2), a = deg * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const lw = f1(big * 0.46), lh = f1(big * 1.15);
      s += `<use href="#aam" x="${f1(x - lw / 2)}" y="${f1(y - lh * 0.12)}" width="${lw}" height="${lh}" transform="rotate(${f1(deg - 90)} ${f1(x)} ${f1(y)})"/>`;
    }
    for (let k = 0; k <= cnt; k++) {
      const [, x, y] = at(k), m = k % 3;
      s += flowerTag(m === 1 ? 'jasmine' : m === 2 ? 'shola' : 'joba', x, y, m === 1 ? f1(big * 0.62) : m === 2 ? f1(big * 0.8) : f1(big * 0.9), k * 37);
    }
    s += flowerTag('joba', cx - r, cy - 2, f1(big * 1.25)) + flowerTag('joba', cx + r, cy - 2, f1(big * 1.25));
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
    const host = $('#rain'), ids = ['joba', 'shola', 'jasmine', 'joba', 'rose', 'jasmine', 'shola'];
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
    audio = new Audio(M.src); audio.loop = true; audio.preload = 'metadata'; audio.volume = (M.volume ?? 70) / 100;
    audio.addEventListener('pause', () => setPlaying(false));
    audio.addEventListener('playing', () => { setPlaying(true); musicBtn.classList.remove('needs-tap'); });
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
  setPlaying(false);
  function playMusic() {
    wantPlay = true;
    if (audio) audio.play().then(() => musicBtn.classList.remove('needs-tap')).catch(() => { setPlaying(false); musicBtn.classList.add('needs-tap'); });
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
    playMusic();
    const firstGesture = () => { if (!userPaused && !playing) playMusic(); };
    ['pointerdown', 'touchstart', 'keydown'].forEach((t) => document.addEventListener(t, firstGesture, { once: true, passive: true }));
  }
  document.addEventListener('pointerdown', () => { if (opened && wantPlay && !playing && !userPaused) playMusic(); }, { passive: true });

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
  function checkEnd() {
    const on = opened && pg > 0;
    nav.classList.toggle('is-up', on);
    html.classList.toggle('nav-on', on);
  }
  pages.forEach((p) => p.addEventListener('scroll', checkEnd, { passive: true }));
  addEventListener('resize', checkEnd);
  // Janala: the portrait shutters swing open one after another when the couple page appears; tap a portrait to replay.
  function openShutters(page) {
    const ps = $$('.person', page);
    ps.forEach((p) => p.classList.remove('is-open'));
    ps.forEach((p, i) => setTimeout(() => p.classList.add('is-open'), allReveal || reduced ? 0 : 1000 + i * 700));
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
    else setTimeout(() => wrap.classList.add('is-open'), 1100);
  }
  let foldT;
  addEventListener('resize', () => { clearTimeout(foldT); foldT = setTimeout(() => { const pgEl = pages[pg]; if (pgEl && pgEl.id === 'message') foldLetter(pgEl, true); }, 250); });

  function reveal(page, early) {
    if (page.id === 'couple') openShutters(page);
    if (page.id === 'message') requestAnimationFrame(() => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => foldLetter(page, allReveal)));
    const rs = $$('.reveal', page);
    rs.forEach((r) => r.classList.remove('is-in'));
    if (allReveal || reduced) { rs.forEach((r) => r.classList.add('is-in')); return; }
    void page.offsetWidth;
    rs.forEach((r, i) => setTimeout(() => r.classList.add('is-in'), (early ? 0 : 280) + i * (early ? 80 : 120)));
  }
  function go(i, instant) {
    if (lock || i < 0 || i >= pages.length || i === pg) return;
    const dir = i > pg ? 1 : -1, from = pages[pg], to = pages[i];
    to.scrollTop = 0;
    from.classList.remove('is-active');
    to.classList.add('is-active');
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
    go(1);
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
    host.innerHTML = ['y', 'r', 'y'].map((c, i) => `<i class="fota fota--${c}" style="--d:${(.6 + i * .35).toFixed(2)}s"></i>`).join('');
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
    nav.hidden = false; openBtn.hidden = true; more.hidden = false;
    paint(); checkEnd();
    if (hasMusic) { musicBtn.hidden = false; if (!instant) playMusic(); }
    if (!instant) { burst($('[data-petals]', gate)); flowerRain(); }
    swagHosts.forEach(buildSwags);
    if (!instant) setTimeout(showWelcome, reduced ? 0 : 900);
  }
  openBtn.addEventListener('click', () => open(false));
  paint();
  const startIdx = location.hash ? pages.findIndex((p) => '#' + p.id === location.hash) : -1;
  if (startIdx > 0) { open(true); go(startIdx, true); }

  /* ───── Keep the clock right when the tab returns ───── */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
})();
