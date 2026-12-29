import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CLUBS, OFFERS, T, CLASSES, AQUA } from '../src/content.mjs'
import { quote, app } from '../src/template.mjs'
import { parsePlans, compare } from './check-prices.mjs'

const men = CLUBS.find((c) => c.id === 'men'), village = CLUBS.find((c) => c.id === 'village')
const card = (title, now, was) => `<div class="membership_container"><h3>${title}</h3>${was ? `<div class="old_price"><span><p>${was}.00</p></span></div>` : ''}<div class="price"><span><p>${now}.00</p></span></div></div>`
const official = (club) => ['any', 'morning'].flatMap((shift) => (club[shift] || []).flatMap((r) => {
  const t = `اشتراك ${r.m === 1 ? 'شهر' : `${r.m} أشهر`}`, am = shift === 'morning' ? ' (صباح)' : ''
  return [card(t + am, r.price), r.offer && card(`${t}${r.offer.free ? ` + ${r.offer.free} يوم مجاني` : ''}`, r.offer.price, r.price)].filter(Boolean)
})).join('')

test('an active offer sets the price, the free days and the monthly cost', () => {
  assert.deepEqual(quote(men, 'any', 12), { now: 2800, was: 4312, free: 90, span: 15, monthly: 187, offer: OFFERS.yearEnd.name })
})
test('plans without an offer keep the regular price', () => {
  assert.deepEqual(quote(men, 'any', 1), { now: 690, was: null, free: 0, span: 1, monthly: 690, offer: null })
  assert.equal(quote(men, 'morning', 6).now, 1523)
})
test('switching an offer off brings back the regular price', () => {
  OFFERS.yearEnd.active = false
  try { assert.deepEqual(quote(men, 'any', 12), { now: 4312, was: null, free: 0, span: 12, monthly: 359, offer: null }) } finally { OFFERS.yearEnd.active = true }
})
test('plans a club does not sell return nothing', () => {
  assert.equal(quote(village, 'any', 1), null)
  assert.equal(quote(village, 'morning', 3), null)
})
test('every span that can be shown has a label in both languages', () => {
  for (const club of CLUBS) for (const shift of ['any', 'morning']) for (const r of club[shift] || []) for (const l of ['ar', 'en']) assert.ok(T[l].months[quote(club, shift, r.m).span], `${club.id} ${r.m} ${l}`)
})
test('both languages render with nothing missing, and the class counts in the headings are right', () => {
  for (const l of ['ar', 'en']) assert.doesNotMatch(app(l), /undefined|NaN|\[object/)
  assert.deepEqual(Object.keys(T.ar).sort(), Object.keys(T.en).sort())
  assert.equal(AQUA.length, 7)
  assert.equal(CLASSES.flatMap((g) => g.list).length, 30)
})
test('the checker accepts matching prices and reports what moved', () => {
  for (const club of CLUBS) assert.deepEqual(compare(club, parsePlans(official(club))), [])
  const moved = parsePlans(official(men).replace('2800.00', '2900.00'))
  assert.deepEqual(compare(men, moved), ['MAX men, Obhur, 12 months: offer price is 2,900, we show 2,800'])
  const ended = parsePlans(official(men)).filter((p) => !p.was)
  assert.equal(compare(men, ended).length, 3)
  assert.match(compare(men, ended)[0], /offer has ended/)
})
