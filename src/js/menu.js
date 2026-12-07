const menu = document.querySelector('.menu')
const burger = document.querySelector('.header__burger')
const closeButton = menu.querySelector('.menu__close')
const links = menu.querySelectorAll('.menu__link')
const langs = menu.querySelectorAll('.menu__lang')

export function setMenuOpen(isOpen) {
  menu.classList.toggle('menu--open', isOpen)
  document.body.classList.toggle('page--menu-open', isOpen)
  burger.setAttribute('aria-expanded', String(isOpen))
}

burger.addEventListener('click', () => {
  setMenuOpen(!menu.classList.contains('menu--open'))
})

closeButton.addEventListener('click', () => setMenuOpen(false))

document.addEventListener('click', (event) => {
  const isOutside = !menu.contains(event.target) && !burger.contains(event.target)

  if (menu.classList.contains('menu--open') && isOutside) {
    setMenuOpen(false)
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false)
  }
})

links.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault()

    links.forEach((item) => {
      item.classList.remove('menu__link--active')
      item.removeAttribute('aria-current')
    })

    link.classList.add('menu__link--active')
    link.setAttribute('aria-current', 'page')
  })
})

langs.forEach((lang) => {
  lang.addEventListener('click', () => {
    langs.forEach((item) => {
      const isActive = item === lang

      item.classList.toggle('menu__lang--active', isActive)
      item.setAttribute('aria-pressed', String(isActive))
    })
  })
})
