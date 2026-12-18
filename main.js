// Progressive enhancements. Without this file the page still shows everything;
// it only loses the filter buttons and the animations.

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------------------------------------------------------------- 1. Theme
// The script in <head> already set data-theme. The button switches it and
// remembers the choice in the browser.
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch (error) {
    // private mode: the choice is simply not remembered
  }
})

// ------------------------------------------------------ 2. Category filter
// Each project has data-category with one or more codes separated by spaces,
// e.g. data-category="data frontend". It then appears under both.
const projects = [...document.querySelectorAll('.project')]
const filters = document.getElementById('filters')
const emptyNote = document.getElementById('empty')
const categoriesOf = (project) => project.dataset.category.split(' ')

// Button text per category code; an unknown code is shown with a capital letter.
const CATEGORY_NAMES = {
  all: 'All',
  data: 'Data',
  frontend: 'Frontend',
  'end-to-end': 'End to end',
}
const categoryName = (code) => CATEGORY_NAMES[code] ?? code.charAt(0).toUpperCase() + code.slice(1)

function showCategory(category) {
  let visible = 0
  for (const project of projects) {
    const show = category === 'all' || categoriesOf(project).includes(category)
    project.hidden = !show
    if (show) {
      visible += 1
      project.classList.add('visible') // a filtered-in card must not wait for a scroll
    }
  }
  emptyNote.hidden = visible > 0
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category))
  }
}

// Filtering one project makes no sense: the buttons appear from two projects on.
if (projects.length >= 2) {
  // One button for "all", then one per category that occurs, in page order.
  const categories = ['all', ...new Set(projects.flatMap(categoriesOf))]
  for (const category of categories) {
    const count = category === 'all' ? projects.length : projects.filter((p) => categoriesOf(p).includes(category)).length
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'filter'
    button.dataset.category = category
    button.innerHTML = `${categoryName(category)}<span class="count">${count}</span>`
    button.addEventListener('click', () => showCategory(category))
    filters.append(button)
  }
  showCategory('all')
}

// ------------------------------------------------------ 3. Reveal on scroll
// Elements with class "reveal" fade in when they enter the window.
// Neighbours get a small delay each, so a row of cards appears one by one.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, index) => {
        entry.target.style.setProperty('--delay', `${index * 70}ms`)
        entry.target.classList.add('visible')
        revealObserver.unobserve(entry.target) // only once
      })
  },
  { threshold: 0.1 },
)
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))

// ------------------------------------------------------- 4. Counting numbers
// <dt data-count="91.6" data-decimals="1" data-suffix="%"> counts from 0 to 91.6%.
function countUp(element) {
  const target = Number(element.dataset.count)
  const decimals = Number(element.dataset.decimals ?? 0)
  const suffix = element.dataset.suffix ?? ''
  const duration = 1400
  const start = performance.now()
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - (1 - progress) ** 3 // fast at first, slow at the end
    element.textContent = (target * eased).toFixed(decimals) + suffix
    if (progress < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
if (!reducedMotion) {
  const countObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          countUp(entry.target)
          countObserver.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.6 },
  )
  document.querySelectorAll('[data-count]').forEach((element) => countObserver.observe(element))
}

// ------------------------------------------- 5. Light that follows the mouse
// CSS draws a soft glow at (--mx, --my) inside every ".spot" element.
for (const element of document.querySelectorAll('.spot')) {
  element.addEventListener('pointermove', (event) => {
    const box = element.getBoundingClientRect()
    element.style.setProperty('--mx', `${event.clientX - box.left}px`)
    element.style.setProperty('--my', `${event.clientY - box.top}px`)
  })
}

// ------------------------------------------------ 6. Live demo on click
// The demo is a whole web app with an in-browser database, so it is loaded only
// when the visitor asks for it: the button is replaced by an <iframe> of the app.
for (const demo of document.querySelectorAll('.demo')) {
  const stage = demo.querySelector('.demo-stage')
  const launch = demo.querySelector('.demo-launch')
  launch.addEventListener('click', () => {
    demo.classList.add('loading')
    const frame = document.createElement('iframe')
    frame.src = demo.dataset.src
    frame.title = 'Live demo'
    frame.loading = 'eager'
    frame.addEventListener('load', () => {
      launch.remove() // show the app once its page has arrived
      demo.classList.remove('loading')
    })
    stage.append(frame)
  })
}

// ------------------------------------- 7. Navigation bar and progress line
const nav = document.getElementById('nav')
const progress = document.getElementById('progress')
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 12)
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`
}
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// ------------------------------------------------------------- 8. Footer year
document.getElementById('year').textContent = new Date().getFullYear()
