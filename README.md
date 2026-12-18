# Anik & Palashika — wedding invitation

Static site, no build step. Open `index.html` in a browser, or upload the folder to any static host (Netlify, GitHub Pages, Cloudflare Pages).

## Change the content
Everything (names, dates, venues, message, gallery, share text) is in `js/config.js`.

- Unknown details: leave the value as `''` and the page shows "শীঘ্রই জানানো হবে".
  Still to fill: `events.items[0].time` (লগ্ন), the reception `date` and `time`, `blessing.rsvpWhatsapp`, `blessing.shareUrl`.
- Countdown: `date.countdownTo` (ISO time with `+06:00`). Currently the start of 11 Feb 2027; set the lagna time when known.
- Photos: copy files to `assets/photos/` and set `groom.photo`, `bride.photo` and each `gallery.items[n].src`. Empty `src` keeps the decorative placeholder.
- Link preview (WhatsApp): edit the `<title>`, `description` and `og:` tags in `index.html`. Add `<meta property="og:image" content="https://your-site/preview.jpg">` with a 1200×630 JPG or PNG (WhatsApp ignores SVG).

- Song: `music` in `js/config.js`. It starts when the guest taps "নিমন্ত্রণপত্র খুলুন". Use `src: 'assets/song.mp3'` for a file you have the rights to (works offline), or a `youtubeId` (needs internet, YouTube may show ads, and its terms apply). A music button on the page mutes/unmutes it.
- Pages: the invitation is a set of pages with আগে / পরে buttons, dots, swipe and arrow keys.

## Files
- `index.html` page structure, meta tags, ornament sprite (banana tree, mango-leaf toran, hibiscus (জবা), sholapith flower, lotus, jasmine, diya, kalash, alpana)
- `css/styles.css`, `css/fonts.css` design tokens and styles; fonts self-hosted in `assets/fonts/`
- `js/app.js` renders sections from the config; gate opening, garlands, petals, countdown, lightbox
- `DESIGN.md`, `PRODUCT.md` design and product notes

## Font
Kalpurush (Tanbin Islam Siyam, SIL Open Font License) in `assets/fonts/kalpurush.ttf`.
