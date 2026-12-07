// webshft CRM: meniu pe tot ecranul, refresh (buton + tragere în jos pe telefon), notificare la cereri noi,
// schimbare rapidă de status, pipeline cu drag & drop, copiere în clipboard.
(() => {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const csrf = document.body.dataset.csrf
  const toastEl = $('#toast')
  let toastTimer

  function toast(html, ms = 3200) {
    if (!toastEl) return
    toastEl.innerHTML = html
    toastEl.classList.add('show')
    clearTimeout(toastTimer)
    if (ms) toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms)
  }

  // ---------- meniu pe tot ecranul (telefon) ----------
  const mm = $('#mm')
  const burger = $('.js-menu')
  const openMenu = () => {
    mm.hidden = false
    requestAnimationFrame(() => mm.classList.add('open'))
    document.documentElement.classList.add('lock')
    burger?.setAttribute('aria-expanded', 'true')
  }
  const closeMenu = () => {
    mm.classList.remove('open')
    document.documentElement.classList.remove('lock')
    burger?.setAttribute('aria-expanded', 'false')
    setTimeout(() => { mm.hidden = true }, 350)
  }
  burger?.addEventListener('click', openMenu)
  $('.js-menu-close')?.addEventListener('click', closeMenu)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mm && !mm.hidden) closeMenu() })

  // ---------- refresh ----------
  const refresh = () => {
    document.body.classList.add('refreshing')
    location.reload()
  }
  $$('.js-refresh').forEach((b) => b.addEventListener('click', refresh))

  // tragere în jos din vârful paginii (pull-to-refresh) pe ecrane tactile
  const ptr = $('.ptr')
  if (ptr && 'ontouchstart' in window) {
    let startY = null
    let dy = 0
    const LIMIT = 80
    window.addEventListener('touchstart', (e) => {
      if (window.scrollY <= 0 && !document.documentElement.classList.contains('lock')) startY = e.touches[0].clientY
    }, { passive: true })
    window.addEventListener('touchmove', (e) => {
      if (startY === null) return
      dy = Math.max(0, e.touches[0].clientY - startY)
      if (dy > 0 && window.scrollY <= 0) {
        const p = Math.min(dy, LIMIT * 1.6)
        ptr.style.setProperty('--y', `${p * 0.6}px`)
        ptr.style.setProperty('--r', `${p * 3}deg`)
        ptr.classList.toggle('ready', dy > LIMIT)
        ptr.classList.add('pulling')
      }
    }, { passive: true })
    window.addEventListener('touchend', () => {
      if (startY === null) return
      if (dy > LIMIT) {
        ptr.classList.add('spin')
        refresh()
      } else {
        ptr.classList.remove('pulling', 'ready')
        ptr.style.setProperty('--y', '0px')
      }
      startY = null
      dy = 0
    })
  }

  // ---------- cereri noi: verifică la 45 s și anunță ----------
  let maxId = Number(document.body.dataset.maxId || 0)
  const baseTitle = document.title.replace(/^\(\d+\)\s*/, '')
  async function poll() {
    if (document.hidden) return
    try {
      const r = await fetch(`api.php?a=poll&since=${maxId}`, { cache: 'no-store' })
      if (!r.ok) return
      const d = await r.json()
      document.title = (d.new ? `(${d.new}) ` : '') + baseTitle
      $$('.nav-a .count, .mm-a .count').forEach((c) => { c.textContent = d.new })
      if (d.count > 0) {
        maxId = d.max
        const who = d.names.join(', ')
        toast(`<span class="t-dot"></span><span><b>${d.count === 1 ? 'Cerere nouă' : `${d.count} cereri noi`}</b>${escapeHtml(who)}</span><button type="button" class="t-btn">Vezi</button>`, 0)
        $('.t-btn', toastEl)?.addEventListener('click', () => { location.href = './?p=leads&s=nou' })
        if (navigator.vibrate) navigator.vibrate(60)
      }
    } catch { /* fără rețea: încercăm din nou la următorul interval */ }
  }
  setInterval(poll, 45000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll() })

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  }

  // ---------- schimbare de status (lista și pipeline-ul) ----------
  async function setStatus(id, status) {
    const r = await fetch('api.php?a=status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF': csrf },
      body: JSON.stringify({ id, status }),
    })
    if (!r.ok) throw new Error('status')
    return r.json()
  }

  $$('.js-status').forEach((sel) => {
    sel.addEventListener('click', (e) => e.stopPropagation())
    sel.addEventListener('change', async () => {
      const id = Number(sel.dataset.id)
      try {
        const d = await setStatus(id, sel.value)
        sel.className = sel.className.replace(/\bs-\w+/, `s-${sel.value}`)
        toast(`<span class="t-dot"></span><span>Mutat în <b>${escapeHtml(d.label)}</b></span>`)
        // în pipeline, mută cardul în coloana nouă
        const card = sel.closest('.kcard')
        if (card) moveCard(card, sel.value)
      } catch {
        toast('<span>Nu s-a putut salva. Reîncarcă pagina.</span>')
      }
    })
  })

  // ---------- pipeline: drag & drop ----------
  function recount() {
    $$('.board .col').forEach((col) => {
      const cards = $$('.kcard', col)
      $('.col-n', col).textContent = cards.length
      const empty = $('.col-empty', col)
      if (empty) empty.hidden = cards.length > 0
    })
  }
  function moveCard(card, status) {
    const col = $(`.board .col[data-status="${status}"] .col-body`)
    if (!col) return
    col.prepend(card)
    const sel = $('.js-status', card)
    if (sel) sel.value = status
    card.classList.add('landed')
    setTimeout(() => card.classList.remove('landed'), 500)
    recount()
  }
  let dragged = null
  $$('.kcard').forEach((card) => {
    card.addEventListener('dragstart', (e) => {
      dragged = card
      card.classList.add('dragging')
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', card.dataset.id)
    })
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging')
      $$('.col.over').forEach((c) => c.classList.remove('over'))
      dragged = null
    })
  })
  $$('.board .col').forEach((col) => {
    col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('over') })
    col.addEventListener('dragleave', (e) => { if (!col.contains(e.relatedTarget)) col.classList.remove('over') })
    col.addEventListener('drop', async (e) => {
      e.preventDefault()
      col.classList.remove('over')
      if (!dragged) return
      const card = dragged
      const from = card.closest('.col').dataset.status
      const to = col.dataset.status
      if (from === to) return
      moveCard(card, to)
      try {
        const d = await setStatus(Number(card.dataset.id), to)
        toast(`<span class="t-dot"></span><span>Mutat în <b>${escapeHtml(d.label)}</b></span>`)
      } catch {
        moveCard(card, from)
        toast('<span>Nu s-a putut salva. Reîncarcă pagina.</span>')
      }
    })
  })

  // ---------- diverse ----------
  $$('.js-copy').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast('<span class="t-dot"></span><span>Copiat</span>', 1600) } catch { /* fără clipboard */ }
  }))
  $$('.js-date').forEach((b) => b.addEventListener('click', () => {
    const input = b.closest('form').querySelector('input[name="follow_up"]')
    if (input) input.value = b.dataset.date
  }))
  $$('.js-confirm').forEach((f) => f.addEventListener('submit', (e) => { if (!confirm(f.dataset.confirm)) e.preventDefault() }))
  $$('.js-autosubmit').forEach((s) => s.addEventListener('change', () => s.form.submit()))
  const flash = $('.flash:not(.err)')
  if (flash) setTimeout(() => flash.classList.add('hide'), 2600)
})()
