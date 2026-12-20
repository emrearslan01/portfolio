// Small enhancements. Without this file the page still shows everything;
// it only loses the theme switch, the filter buttons and the in-page demos.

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
  mobile: 'Mobile',
  'end-to-end': 'End to end',
}
const categoryName = (code) => CATEGORY_NAMES[code] ?? code.charAt(0).toUpperCase() + code.slice(1)

function showCategory(category) {
  let visible = 0
  for (const project of projects) {
    const show = category === 'all' || categoriesOf(project).includes(category)
    project.hidden = !show
    if (show) visible += 1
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

// ------------------------------------------------ 3. Live demo on click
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

// ------------------------------------------------------------- 4. Footer year
document.getElementById('year').textContent = new Date().getFullYear()
