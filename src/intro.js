import logo from './intro.svg?raw'
import './intro.css'

const key = 'mo-intro-seen'
let show = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
try {
  show = show && !sessionStorage.getItem(key)
  if (show) sessionStorage.setItem(key, '1')
} catch {
  // Storage can be disabled in private browsing.
}

if (show) {
  const intro = document.createElement('div')
  intro.className = 'brand-intro'
  intro.setAttribute('aria-hidden', 'true')
  intro.innerHTML = logo
  document.body.append(intro)

  let target
  const dismiss = () => {
    if (target) target.style.opacity = ''
    intro.remove()
    window.removeEventListener('keydown', dismiss)
    clearTimeout(timer)
  }
  const timer = setTimeout(dismiss, 5200)
  window.addEventListener('keydown', dismiss)
  intro.addEventListener('click', dismiss)
  const flyToHeader = () => {
    target = document.querySelector('.nav__logo img')
    if (!target?.naturalWidth || !target.animate) return dismiss()

    // Measure the drawn monogram, excluding the name and tagline.
    const [m, o] = [...intro.querySelectorAll('path[mask]')].map(path => path.getBoundingClientRect())
    const end = target.getBoundingClientRect()
    if (!end.width) return dismiss()
    const dx = (m.left + o.right - end.left - end.right) / 2
    const dy = (o.top + o.bottom - end.top - end.bottom) / 2
    // The supplied icon has 111 units of padding on each side.
    const scale = (o.right - m.left) / (end.width * (2155 - 222) / 2155)
    const mark = target.cloneNode()
    Object.assign(mark.style, {
      left: end.left + 'px', top: end.top + 'px',
      width: end.width + 'px', height: end.height + 'px',
    })
    intro.append(mark)
    target.style.opacity = '0'
    intro.classList.add('is-leaving')
    mark.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      { transform: `translate(${dx * .52}px, ${dy * .72}px) scale(${(scale + 1) / 2})`, offset: .5 },
      { transform: 'translate(0, 0) scale(1)' },
    ], { duration: 1240, delay: 174, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' })
      .onfinish = dismiss
  }
  intro.querySelector('.role').addEventListener('animationend', flyToHeader, { once: true })
}
