import { CLUBS, T } from './content.mjs'
import { quote, fmt, memberUrl } from './template.mjs'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms))
const root = document.documentElement
const asset = (p) => (window.ASSETS && window.ASSETS[p]) || p
const lang = () => root.lang

// In the single-file preview, assets are embedded once and wired up here.
const hydrate = (r) => {
  if (!window.ASSETS) return
  for (const a of ['srcset', 'src']) $$(`[data-${a}]`, r).forEach((el) => { el.setAttribute(a, asset(el.dataset[a])); el.removeAttribute(`data-${a}`) })
}

/* Hero: play the assembly once, then hand over to the sharp still. */
function hero() {
  const box = $('.hero-media')
  const done = () => root.classList.remove('anim')
  if (!root.classList.contains('anim')) return
  if (navigator.connection?.saveData) return done()
  const v = document.createElement('video')
  Object.assign(v, { muted: true, playsInline: true, autoplay: true, preload: 'auto' })
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true')
  v.src = asset(`assets/video/hero-${matchMedia('(max-aspect-ratio: 4/5)').matches ? 'tall' : 'wide'}.mp4`)
  const late = setTimeout(done, 2500)
  v.onplaying = () => clearTimeout(late)
  v.onended = done
  v.onerror = done
  box.append(v)
  const p = v.play()
  if (p) p.catch(done)
}

/* Membership machine */
const state = { club: 'men', shift: 'any', months: 12 }
let run = 0

const club = () => CLUBS.find((x) => x.id === state.club)

function plates() {
  const rows = club()[state.shift]
  return $$('.plate').filter((p) => {
    const row = rows.find((r) => r.m === +p.dataset.m)
    p.hidden = !row
    return row
  })
}

function count(el, to) {
  const from = +el.textContent.replace(/\D/g, '') || to
  if (calm.matches || from === to || document.hidden) { el.textContent = fmt(to); return }
  const t0 = performance.now(), id = run
  const step = (t) => {
    if (id !== run) return
    const k = Math.min(1, (t - t0) / 420), e = 1 - (1 - k) ** 3
    el.textContent = fmt(Math.round(from + (to - from) * e))
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function readout(spoken) {
  const t = T[lang()], l = lang(), x = club(), q = quote(x, state.shift, state.months)
  const box = $('.readout')
  $('[data-offer]', box).textContent = q.offer ? q.offer[l] : ''
  $('[data-was]', box).hidden = !q.was
  $('[data-was-n]', box).textContent = q.was ? fmt(q.was) : ''
  const term = [t.months[state.months], q.free ? t.freeDays(q.free) : ''].filter(Boolean).join(' ')
  $('[data-term]', box).textContent = term
  if (spoken) $('[data-say]').textContent = [x.name[l], term, t.barPrice(fmt(q.now))].join(l === 'ar' ? '، ' : ', ')
  const monthly = $('[data-monthly]', box)
  monthly.hidden = state.months === 1
  monthly.textContent = t.perMonth(fmt(q.monthly), t.months[q.span])
  $('[data-inc]', box).replaceChildren(...[x.access[l], ...(state.months === 1 ? t.incMonth : t.inc)].map((s) => Object.assign(document.createElement('li'), { textContent: s })))
  $('[data-morning]', box).hidden = state.shift !== 'morning'
  $$('[data-join]').forEach((a) => { a.href = memberUrl(x) })
  $('[data-bar-plan]').textContent = x.name[l] + (l === 'ar' ? '، ' : ', ') + t.months[state.months]
  $('[data-bar-price]').textContent = t.barPrice(fmt(q.now))
  count($('[data-now]', box), q.now)
}

function labels() {
  const t = T[lang()]
  $$('.plate').forEach((p) => {
    const q = quote(club(), state.shift, +p.dataset.m)
    if (!q) return
    $('small', p).textContent = q.free ? t.freeDays(q.free) : ''
    $('.plate-p', p).textContent = fmt(q.now)
  })
}

// Set the stack down, move the pin, lift. Heavier choices lift more slowly.
async function machine(animate = true) {
  const id = ++run, stack = $('.stack')
  if (!club()[state.shift]) state.shift = 'any'
  if (!club()[state.shift].some((r) => r.m === state.months)) state.months = 3
  $(`input[name=club][value=${state.club}]`).checked = true
  $(`input[name=shift][value=${state.shift}]`).checked = true
  $(`input[name=months][value="${state.months}"]`).checked = true
  const shift = $('[data-shift]')
  shift.disabled = !club().morning
  shift.hidden = !club().morning
  readout(animate)
  const place = () => {
    const list = plates(), sel = list.findIndex((p) => +p.dataset.m === state.months)
    list.forEach((p, i) => { p.style.setProperty('--i', i); p.classList.toggle('up', i <= sel) })
    stack.style.setProperty('--n', list.length)
    stack.style.setProperty('--sel', sel)
    stack.style.setProperty('--heavy', `${380 + sel * 130}ms`)
    labels()
  }
  if (!animate) { place(); stack.classList.add('lifted'); return }
  stack.classList.remove('lifted')
  await wait(260); if (id !== run) return
  stack.classList.add('pulled')
  await wait(130); if (id !== run) return
  place()
  await wait(300); if (id !== run) return
  stack.classList.remove('pulled')
  await wait(150); if (id !== run) return
  stack.classList.add('lifted')
}

document.addEventListener('change', (e) => {
  const { name, value } = e.target
  if (!['club', 'shift', 'months'].includes(name)) return
  state[name] = name === 'months' ? +value : value
  machine()
})
document.addEventListener('submit', (e) => e.preventDefault())

// The pin can be dragged as well.
document.addEventListener('pointerdown', (e) => {
  const pin = e.target.closest('.pin')
  if (!pin) return
  e.preventDefault()
  const stack = $('.stack'), id = ++run
  stack.classList.remove('lifted'); stack.classList.add('pulled', 'dragging')
  pin.setPointerCapture(e.pointerId)
  const list = $$('.plate').filter((p) => !p.hidden)
  // The stack settles as the pin comes out, so follow how far the pointer has moved, not where it is.
  const mid = (p) => p.offsetTop + p.offsetHeight / 2
  const y0 = e.clientY, from = mid(list.find((p) => +p.dataset.m === state.months))
  const near = (y) => list.reduce((a, p) => (Math.abs(mid(p) - from - y + y0) < Math.abs(mid(a) - from - y + y0) ? p : a))
  const move = (ev) => { if (id === run) stack.style.setProperty('--sel', list.indexOf(near(ev.clientY))) }
  const up = (ev) => {
    pin.removeEventListener('pointermove', move); pin.removeEventListener('pointerup', up); pin.removeEventListener('pointercancel', up)
    stack.classList.remove('dragging')
    if (id !== run) return
    if (ev.type === 'pointerup') state.months = +near(ev.clientY).dataset.m
    machine()
  }
  pin.addEventListener('pointermove', move); pin.addEventListener('pointerup', up); pin.addEventListener('pointercancel', up)
})

/* Class tabs */
function tab(btn, focus) {
  $$('[role=tab]').forEach((b) => {
    const on = b === btn, id = b.id.slice(4)
    b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1
    $(`#panel-${id}`).toggleAttribute('data-off', !on)
    $(`[data-img=${id}]`).classList.toggle('on', on)
  })
  if (focus) btn.focus()
}
document.addEventListener('keydown', (e) => {
  if (!e.target.matches?.('[role=tab]')) return
  const all = $$('[role=tab]'), i = all.indexOf(e.target), next = root.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight', prev = root.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
  const to = { [next]: i + 1, [prev]: i - 1, Home: 0, End: all.length - 1 }[e.key]
  if (to === undefined) return
  e.preventDefault(); tab(all[(to + all.length) % all.length], true)
})

document.addEventListener('click', async (e) => {
  const t = e.target.closest('[role=tab]')
  if (t) return tab(t)
  const door = e.target.closest('.door')
  if (door) { state.club = door.dataset.club; machine(); return }
  const copy = e.target.closest('[data-copy]')
  if (copy) {
    try { await navigator.clipboard.writeText(copy.dataset.copy) } catch { return }
    const s = $('span', copy), old = s.textContent
    if (old === copy.dataset.done) return
    s.textContent = copy.dataset.done; setTimeout(() => { s.textContent = old }, 1800); return
  }
  const l = e.target.closest('a[data-lang]')
  if (l && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); swap() }
})

/* Language: both versions ship in the page, so switching keeps your place and your plan. */
function swap() {
  const alt = $('#alt'), box = $('#app'), t = T[alt.dataset.lang]
  const y = scrollY / (document.body.scrollHeight - innerHeight || 1)
  const back = document.createElement('template')
  back.innerHTML = box.innerHTML; back.id = 'alt'
  Object.assign(back.dataset, { lang: root.lang, dir: root.dir, title: document.title, hero: $('.hero-media img').alt })
  box.replaceChildren(alt.content)
  document.title = alt.dataset.title; root.lang = alt.dataset.lang; root.dir = alt.dataset.dir; $('.hero-media img').alt = alt.dataset.hero
  alt.replaceWith(back)
  if (location.protocol.startsWith('http')) history.replaceState(null, '', t.file + location.hash)
  mount()
  scrollTo({ top: y * (document.body.scrollHeight - innerHeight), behavior: 'instant' })
  $('a[data-lang]').focus({ preventScroll: true })
}

/* Header and phone bar follow the scroll position. */
let seen
function mount() {
  hydrate($('#app'))
  machine(false)
  seen?.disconnect()
  const hide = new Set(), bar = $('[data-bar]'), top = $('.top')
  seen = new IntersectionObserver((list) => {
    for (const { target, isIntersecting: on } of list) {
      if (target.matches('.hero')) top.classList.toggle('solid', !on)
      on ? hide.add(target) : hide.delete(target)
    }
    bar.classList.toggle('show', !hide.size); bar.inert = !!hide.size
  }, { rootMargin: '-72px 0px 0px' })
  ;[$('.hero'), $('.machine'), $('footer')].forEach((el) => seen.observe(el))
}

hydrate(document)
mount()
hero()
