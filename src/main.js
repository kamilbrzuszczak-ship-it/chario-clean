/**
 * Chario — warstwa interakcji.
 *
 * Strona jest w pełni czytelna bez JavaScriptu; ten plik wyłącznie
 * wzbogaca gotowy, statyczny dokument:
 *   1. odsłanianie sekcji przy przewijaniu,
 *   2. stan przyklejonego nagłówka,
 *   3. nawigacja mobilna,
 *   4. podświetlenie aktywnej sekcji w menu.
 */

const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ── 1. Odsłanianie przy przewijaniu ────────────────────────────────── */
function initReveal() {
  const targets = document.querySelectorAll('.reveal')
  if (!targets.length) return

  // Brak IntersectionObserver albo wyłączone animacje → pokaż od razu.
  if (!('IntersectionObserver' in window) || !motionOK) {
    targets.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target) // jednorazowo — bez migotania
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  )

  targets.forEach((el) => observer.observe(el))
}

/* ── 2. Nagłówek: tło po oderwaniu się od góry ──────────────────────── */
function initHeader() {
  const header = document.getElementById('siteHeader')
  if (!header) return

  const sentinel = document.createElement('div')
  sentinel.setAttribute('aria-hidden', 'true')
  sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;'
  document.body.prepend(sentinel)

  new IntersectionObserver(
    ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
    { threshold: 0 }
  ).observe(sentinel)
}

/* ── 3. Nawigacja mobilna ───────────────────────────────────────────── */
function initNav() {
  const toggle = document.getElementById('navToggle')
  const nav = document.getElementById('primaryNav')
  if (!toggle || !nav) return

  const desktop = window.matchMedia('(min-width: 901px)')

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu')
    nav.classList.toggle('is-open', open)
    document.body.style.overflow = open ? 'hidden' : ''
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true')
  })

  // Wybór pozycji menu zamyka nakładkę i pozwala przewinąć do kotwicy.
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false)
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false)
      toggle.focus()
    }
  })

  // Powrót na desktop przy otwartym menu nie może zablokować przewijania.
  desktop.addEventListener('change', (e) => {
    if (e.matches) setOpen(false)
  })
}

/* ── 4. Aktywna sekcja w menu ───────────────────────────────────────── */
function initActiveSection() {
  const links = [...document.querySelectorAll('.nav__list a[href^="#"]')]
  const byId = new Map()

  for (const link of links) {
    const section = document.querySelector(link.getAttribute('href'))
    if (section) byId.set(section, link)
  }
  if (!byId.size) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = byId.get(entry.target)
        if (!link) continue
        // Sekcja liczy się jako aktywna, gdy przecina górną trzecią ekranu.
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-active'))
          link.classList.add('is-active')
        }
      }
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  )

  byId.forEach((_, section) => observer.observe(section))
}

/* ── Start ──────────────────────────────────────────────────────────── */
initReveal()
initHeader()
initNav()
initActiveSection()
