// Compares the prices in src/content.mjs with the official Smart Fitness site.
// npm run check-prices   exits 0 when everything matches, 1 when something moved, 2 when a page could not be read.
import { pathToFileURL } from 'node:url'
import { CLUBS, OFFERS } from '../src/content.mjs'
import { memberUrl, fmt } from '../src/template.mjs'

const num = (s) => (s ? Math.round(+s.replace(/,/g, '')) : null)

// One entry per plan card on an official membership page.
export function parsePlans(html) {
  return html.split('membership_container').slice(1).map((card) => {
    const title = card.match(/<h3>([\s\S]*?)<\/h3>/)?.[1].replace(/\s+/g, ' ').trim()
    if (!title) return null
    const length = title.match(/اشتراك\s+(\d+)?\s*(?:شهر|[أا]شهر)/)
    const now = num(card.match(/class="price"[\s\S]*?<p>([\d.,]+)/)?.[1])
    if (!length || !now) return null
    return {
      title, m: +(length[1] || 1), shift: /صباح/.test(title) ? 'morning' : 'any',
      now, was: num(card.match(/class="old_price"[\s\S]*?<p>([\d.,]+)/)?.[1]), free: +(title.match(/\+\s*(\d+)\s*يوم/)?.[1] || 0),
    }
  }).filter(Boolean)
}

// Lists every difference between one club in content.mjs and the plans on its official page.
export function compare(club, plans, offers = OFFERS) {
  const out = []
  const say = (shift, m, text) => out.push(`${club.name.en}, ${m} month${m > 1 ? 's' : ''}${shift === 'morning' ? ', mornings' : ''}: ${text}`)
  const active = offers[club.offer].active
  for (const shift of ['any', 'morning']) {
    for (const row of club[shift] || []) {
      const cards = plans.filter((p) => p.shift === shift && p.m === row.m)
      const deal = cards.find((p) => p.was), plain = cards.find((p) => !p.was)
      const regular = plain?.now ?? deal?.was
      if (!regular) { say(shift, row.m, 'no longer listed'); continue }
      if (regular !== row.price) say(shift, row.m, `regular price is ${fmt(regular)}, we show ${fmt(row.price)}`)
      const ours = active && row.offer
      if (ours && !deal) say(shift, row.m, `the offer has ended, set OFFERS.${club.offer}.active to false`)
      else if (!ours && deal) say(shift, row.m, `there is an offer at ${fmt(deal.now)} that we do not show`)
      else if (ours) {
        if (deal.now !== row.offer.price) say(shift, row.m, `offer price is ${fmt(deal.now)}, we show ${fmt(row.offer.price)}`)
        if (deal.free !== (row.offer.free || 0)) say(shift, row.m, `offer adds ${deal.free} free days, we show ${row.offer.free || 0}`)
      }
    }
    for (const m of new Set(plans.filter((p) => p.shift === shift).map((p) => p.m))) {
      if (!(club[shift] || []).some((r) => r.m === m)) say(shift, m, 'is on the official site but not here')
    }
  }
  return out
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  let code = 0
  for (const club of CLUBS) {
    try {
      const res = await fetch(memberUrl(club), { headers: { 'accept-language': 'ar' }, signal: AbortSignal.timeout(30000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const plans = parsePlans(await res.text())
      if (!plans.length) throw new Error('no plans found, the page layout may have changed')
      const diff = compare(club, plans)
      console.log(diff.length ? diff.join('\n') : `${club.name.en}: all ${plans.length} official plans match`)
      if (diff.length) code = Math.max(code, 1)
    } catch (e) { console.error(`${club.name.en}: could not check (${e.cause?.code || e.message})`); code = 2 }
  }
  process.exitCode = code
}
