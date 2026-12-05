/* Case study pages: navbar, mobile menu, gallery lightbox, lazy videos */

const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30)
})

const navToggle = document.getElementById('navToggle')
const navLinks = document.getElementById('navLinks')
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open')
  navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'))
})

/* Lightbox over every [data-zoom] image (gallery + inline figures) */
const zoomables = [...document.querySelectorAll('[data-zoom]')]
const lightbox = document.getElementById('lightbox')
const lbImg = lightbox.querySelector('img')
const lbCaption = lightbox.querySelector('.lightbox-caption')
let current = 0

function openLightbox(i) {
  current = (i + zoomables.length) % zoomables.length
  const el = zoomables[current]
  lbImg.src = el.dataset.zoom
  lbImg.alt = el.dataset.caption || ''
  lbCaption.textContent = el.dataset.caption || ''
  lightbox.classList.add('open')
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightbox.classList.remove('open')
  document.body.style.overflow = ''
}

zoomables.forEach((el, i) => el.addEventListener('click', () => openLightbox(i)))
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox)
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => openLightbox(current - 1))
lightbox.querySelector('.lightbox-next').addEventListener('click', () => openLightbox(current + 1))
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox() })

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') openLightbox(current - 1)
  if (e.key === 'ArrowRight') openLightbox(current + 1)
})

/* Swipe on touch devices */
let touchX = null
lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX }, { passive: true })
lightbox.addEventListener('touchend', e => {
  if (touchX === null) return
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) openLightbox(current + (dx < 0 ? 1 : -1))
  touchX = null
})

/* Play hero video only while visible */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
document.querySelectorAll('.lazy-video').forEach(video => {
  if (reduceMotion) return
  new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? video.play().catch(() => {}) : video.pause())
  }, { threshold: 0.3 }).observe(video)
})

const yearEl = document.getElementById('year')
if (yearEl) yearEl.textContent = new Date().getFullYear()
