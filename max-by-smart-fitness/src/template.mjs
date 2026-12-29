import { CLUBS, ADDRESSES, AQUA, CLASSES, FAQ, SOCIAL, APPS, T, PHONE, SITE, OFFERS } from './content.mjs'

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
const phoneText = PHONE.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')

// The MAX mark, redrawn as vectors from the club's own artwork (8 strokes, copper V).
export const mark = (cls = '', label = '') => `<svg class="mark ${cls}" viewBox="115 115 1185 280" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><g fill="currentColor"><path d="M115 225l28 27v143h-28zM377 225v170h-28V252zM720 121l17 32-110 242h-33zM766 286h31l48 109h-32zM1262 115h38l-208 280h-38zM1054 115h36l54 75h-36zM1195 254l105 141h-38l-87-116z"/></g><path class="v" d="M115 121l131 132 131-132v39L246 292 115 160z"/></svg>`
const riyal = (t) => `<svg class="sar" viewBox="50 6 1124 1256" role="img" aria-label="${t.sar}"><path fill="currentColor" d="M750 1119c-20 44-34 92-39 143l425-90c20-45 33-93 38-144zM1136 901c20-44 33-92 38-143l-331 70V693l293-62c20-44 33-93 38-143l-331 70V72c-50 28-95 66-132 111v403l-132 28V6c-51 28-96 66-132 111v525l-296 63c-20 45-34 93-39 144l335-72v171L88 1024c-20 44-33 93-38 143l375-79c31-7 57-25 74-50l69-102c7-10 11-23 11-37V749l132-28v271z"/></svg>`

export const fmt = (n) => n.toLocaleString('en-US')
export const memberUrl = (club) => `${SITE}/${club.side}/memberships?branch_id=${club.branch}`

// What the visitor pays today for one plan, after applying whichever offers are active.
export function quote(club, shift, m) {
  const row = (club[shift] || []).find((r) => r.m === m)
  if (!row) return null
  const on = shift === 'any' && row.offer && OFFERS[club.offer].active
  const now = on ? row.offer.price : row.price
  const free = on ? row.offer.free || 0 : 0
  const span = m + free / 30
  return { now, was: on ? row.price : null, free, span, monthly: Math.round(now / span), offer: on ? OFFERS[club.offer].name : null }
}

const clubDoor = (club, lang, t) => `
  <a class="door" href="#membership" data-club="${club.id}" aria-label="${esc(t.door(club.name[lang]))}">
    <span class="door-light" aria-hidden="true"></span>
    <span class="door-leaf" aria-hidden="true">${mark()}<span class="door-who">${club.who[lang]}</span><span class="hole"></span></span>
  </a>`

const address = (id, lang, t) => {
  const a = ADDRESSES[id]
  return `
  <div class="address">
    <h3>${a.name[lang]}</h3>
    <p>${a.lines[lang]}</p>
    <p class="quiet">${a.note[lang]}</p>
    <p class="address-links">
      <a href="${a.map}" target="_blank" rel="noopener">${t.map}</a>
      <button type="button" data-copy="${a.code}" data-done="${t.copied}"><span>${t.copy}</span> <bdi class="code">${a.code}</bdi></button>
    </p>
  </div>`
}

const radio = (name, value, label, checked) => `<label class="pick"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span class="hole" aria-hidden="true"></span><span>${label}</span></label>`

const classRow = (x, lang) => `<li><b>${x.name[lang]}</b><span>${x.text[lang]}</span></li>`

export function priceRows(lang, t) {
  const rows = []
  for (const club of CLUBS) for (const shift of ['any', 'morning']) for (const r of club[shift] || []) {
    const q = quote(club, shift, r.m)
    rows.push(`<tr><th scope="row">${club.name[lang]}</th><td>${t[shift]}</td><td>${t.months[r.m]}</td><td>${fmt(r.price)}</td><td><b>${fmt(q.now)}</b></td><td>${q.free || t.none}</td></tr>`)
  }
  return rows.join('')
}

export function app(lang) {
  const t = T[lang]
  const first = CLUBS[0], q = quote(first, 'any', 12)
  return `
<a class="skip" href="#main">${t.skip}</a>
<header class="top" id="top">
  <a class="brand" href="#top" aria-label="${t.home}">${mark()}</a>
  <nav aria-label="${t.menu}">${t.nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</nav>
  <a class="lang" href="${t.otherFile}" lang="${t.other}" hreflang="${t.other}" data-lang="${t.other}">${t.otherName}</a>
</header>
<main id="main">
  <section class="hero" aria-labelledby="h1">
    <h1 id="h1">${t.h1}</h1>
    <div class="hero-side">
      <p>${t.lead}</p>
      <p class="actions"><a class="btn" href="#membership">${t.choose}<span class="hole" aria-hidden="true"></span></a><a class="plain" href="${SITE}/male/contact" target="_blank" rel="noopener">${t.trial}</a></p>
    </div>
  </section>

  <section class="clubs dark" id="clubs" aria-labelledby="clubs-h">
    <h2 id="clubs-h">${t.clubsH}</h2>
    <div class="places">
      <div class="place wide"><div class="doors">${clubDoor(CLUBS[0], lang, t)}${clubDoor(CLUBS[1], lang, t)}</div>${address('obhur', lang, t)}</div>
      <div class="place"><div class="doors">${clubDoor(CLUBS[2], lang, t)}</div>${address('village', lang, t)}</div>
    </div>
  </section>

  <section class="membership" id="membership" aria-labelledby="mem-h">
    <div class="mem-head"><h2 id="mem-h">${t.memH}</h2><p>${t.memP}</p></div>
    <form class="machine" data-machine>
      <div class="options">
        <fieldset><legend>${t.club}</legend>${CLUBS.map((x, i) => radio('club', x.id, x.name[lang], i === 0)).join('')}</fieldset>
        <fieldset data-shift><legend>${t.when}</legend>${radio('shift', 'any', t.any, true)}${radio('shift', 'morning', t.morning)}</fieldset>
      </div>
      <fieldset class="stack" style="--sel:3;--n:4">
        <legend>${t.length}</legend>
        <span class="beam" aria-hidden="true"></span>
        <span class="rods" aria-hidden="true"></span>
        <div class="plates">${[1, 3, 6, 12].map((m, i) => `
          <label class="plate" data-m="${m}" style="--i:${i}"><input type="radio" name="months" value="${m}"${m === 12 ? ' checked' : ''}><span class="plate-m"><b>${t.months[m]}</b><small></small></span><span class="plate-p"></span></label>`).join('')}
        </div>
        <img class="pin" src="assets/img/pin.webp" alt="" width="240" height="240" draggable="false">
      </fieldset>
      <p class="vh" role="status" data-say></p>
      <div class="readout">
        <p class="offer" data-offer>${q.offer ? q.offer[lang] : ''}</p>
        <p class="price"><span class="now"><span data-now>${fmt(q.now)}</span> ${riyal(t)}</span> <s data-was><span class="vh">${t.was} </span><span data-was-n>${q.was ? fmt(q.was) : ''}</span></s></p>
        <p class="term" data-term>${t.months[12]} ${q.free ? t.freeDays(q.free) : ''}</p>
        <p data-monthly>${t.perMonth(fmt(q.monthly), t.months[q.span])}</p>
        <ul data-inc><li>${first.access[lang]}</li>${t.inc.map((x) => `<li>${x}</li>`).join('')}</ul>
        <p class="morning-note" data-morning hidden>${t.morningNote}</p>
        <a class="btn" data-join href="${memberUrl(first)}" target="_blank" rel="noopener">${t.join}<span class="hole" aria-hidden="true"></span></a>
        <p class="small">${t.joinNote}</p>
      </div>
    </form>
    <div class="mem-foot">
      <p class="small">${t.checked}</p>
      <details><summary>${t.allPrices}</summary><div class="table"><table><thead><tr><th scope="col">${t.thClub}</th><th scope="col">${t.thWhen}</th><th scope="col">${t.length}</th><th scope="col">${t.thReg}</th><th scope="col">${t.thNow}</th><th scope="col">${t.thFree}</th></tr></thead><tbody>${priceRows(lang, t)}</tbody></table></div></details>
    </div>
  </section>

  <section class="aqua" aria-labelledby="aqua-h">
    <img src="assets/img/aqua.webp" alt="${t.aquaAlt}" width="2000" height="1125" loading="lazy">
    <div class="aqua-text">
      <h2 id="aqua-h">${t.aquaH}</h2>
      <p>${t.aquaP}</p>
      <ul class="rows">${AQUA.map((x) => classRow(x, lang)).join('')}</ul>
    </div>
  </section>

  <section class="classes dark" id="classes" aria-labelledby="classes-h">
    <div class="classes-img">${CLASSES.map((g, i) => `<img data-img="${g.id}" class="${i ? '' : 'on'}" src="assets/img/${g.id}.webp" alt="${t.imgAlt[g.id]}" width="1120" height="1400" loading="lazy">`).join('')}</div>
    <div class="classes-text">
      <h2 id="classes-h">${t.classesH}</h2>
      <p>${t.classesP}</p>
      <div class="tabs" role="tablist" aria-label="${t.classTabs}">${CLASSES.map((g, i) => `<button type="button" role="tab" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}"><span class="hole" aria-hidden="true"></span>${g.label[lang]}</button>`).join('')}</div>
      ${CLASSES.map((g, i) => `<div class="panel" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}"${i ? ' data-off' : ''}><ul class="rows">${g.list.map((x) => classRow(x, lang)).join('')}</ul></div>`).join('')}
    </div>
  </section>

  <section class="first" id="first-visit" aria-labelledby="first-h">
    <h2 id="first-h">${t.firstH}</h2>
    <ol>${t.steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  </section>

  <section class="faq" id="questions" aria-labelledby="faq-h">
    <h2 id="faq-h">${t.faqH}</h2>
    <div>${FAQ.map(([a, b]) => `<details name="faq"><summary>${a[lang]}</summary><p>${b[lang]}</p></details>`).join('')}</div>
  </section>
</main>
<footer class="dark">
  <div class="foot-call"><h2>${t.footH}</h2><a href="tel:${PHONE}" aria-label="${t.call} ${phoneText}"><bdi dir="ltr">${phoneText}</bdi></a><p>${t.footP}</p></div>
  <div class="foot-cols">
    <div><h3>${t.visit}</h3>${Object.values(ADDRESSES).map((a) => `<a href="${a.map}" target="_blank" rel="noopener">${a.name[lang]}</a>`).join('')}<a href="${SITE}/male/contact" target="_blank" rel="noopener">${t.trial}</a></div>
    <div><h3>${t.follow}</h3>${SOCIAL.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s[lang]}</a>`).join('')}</div>
    <div><h3>${t.app}</h3>${APPS.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s[lang]}</a>`).join('')}</div>
  </div>
  <div class="foot-end">${mark('', 'MAX by Smart Fitness')}<p>${t.part}<br>${t.art}</p></div>
</footer>
<div class="bar" data-bar inert><p><span data-bar-plan></span><b data-bar-price></b></p><a class="btn" data-join href="${memberUrl(first)}" target="_blank" rel="noopener" aria-label="${t.join}">${t.joinShort}</a></div>`
}

export function jsonld() {
  return CLUBS.map((club) => {
    const a = ADDRESSES[club.site]
    return {
      '@context': 'https://schema.org', '@type': 'ExerciseGym', name: club.name.en, alternateName: club.name.ar,
      parentOrganization: { '@type': 'Organization', name: 'Smart Fitness', url: SITE }, telephone: PHONE,
      address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: 'Jeddah', postalCode: a.zip, addressCountry: 'SA' },
      hasMap: a.map, url: memberUrl(club), currenciesAccepted: 'SAR',
      amenityFeature: ['Swimming pool', 'Group classes', 'Changing rooms', 'Parking'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    }
  })
}

export function page(lang, { css, js, version = '' }) {
  const t = T[lang], o = T[t.other]
  const v = version ? `?v=${version}` : ''
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta name="theme-color" content="#e1bc9a">
<link rel="icon" href="assets/img/icon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="ar" href="index.html"><link rel="alternate" hreflang="en" href="en.html">
<meta property="og:type" content="website"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}"><meta property="og:image" content="assets/img/share.jpg">
<link rel="preload" href="assets/fonts/kufam-${lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!location.hash)document.documentElement.classList.add('anim')</script>
${css ? `<style>${css}</style>` : `<link rel="stylesheet" href="styles.css${v}">`}
<script type="application/ld+json">${JSON.stringify(jsonld())}</script>
</head>
<body>
<div class="hero-media"><picture><source media="(max-aspect-ratio: 4/5)" srcset="assets/img/hero-tall.webp" width="1170" height="2080"><img src="assets/img/hero-wide.webp" alt="${t.heroAlt}" width="2560" height="1440" fetchpriority="high"></picture></div>
<div id="app">${app(lang)}</div>
<template id="alt" data-lang="${t.other}" data-dir="${o.dir}" data-title="${esc(o.title)}" data-hero="${esc(o.heroAlt)}">${app(t.other)}</template>
${js ? `<script>${js}</script>` : `<script src="app.js${v}"></script>`}
</body>
</html>
`
}
