import 'normalize.css'
import 'swiper/css'
import 'swiper/css/pagination'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import '../styles/main.scss'

// переключение вкладок
const tabs = document.querySelectorAll('.tabs__btn')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('tabs__btn--active'))
    tab.classList.add('tabs__btn--active')
  })
})

// «Читать далее» (на телефоне раскрывает второй абзац)
const article = document.querySelector('.article')
const more = document.querySelector('.article__more')

more.addEventListener('click', () => {
  const isOpen = article.classList.toggle('is-open')
  more.setAttribute('aria-expanded', String(isOpen))
  // подпись меняем только на телефоне, на широком экране текст и так виден
  if (window.matchMedia('(max-width: 767px)').matches) {
    more.querySelector('span').textContent = isOpen ? 'Свернуть' : 'Читать далее'
  }
})

// ---------- бургер-меню ----------
const menuToggle = document.getElementById('menu-toggle')
const menu = document.getElementById('side-menu')
const overlay = document.querySelector('.slidebar__overlay')
const menuCloseBtn = menu.querySelector('button[data-menu-close]')

function openMenu() {
  menu.classList.add('is-open')
  overlay.classList.add('is-open')
  document.body.classList.add('menu-open')
  menuToggle.setAttribute('aria-expanded', 'true')
  menuCloseBtn.focus({ preventScroll: true })
}

function closeMenu() {
  if (!menu.classList.contains('is-open')) return
  menu.classList.remove('is-open')
  overlay.classList.remove('is-open')
  document.body.classList.remove('menu-open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.focus({ preventScroll: true })
}

menuToggle.addEventListener('click', openMenu)

// крестик и клик мимо меню
document.querySelectorAll('[data-menu-close]').forEach((el) => {
  el.addEventListener('click', closeMenu)
})

// Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu()
})

// пункты меню: отмечаем выбранный и закрываем меню
const menuLinks = menu.querySelectorAll('.slidebar__link')

menuLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault()
    menuLinks.forEach((l) => {
      l.classList.remove('slidebar__link--active')
      l.removeAttribute('aria-current')
    })
    link.classList.add('slidebar__link--active')
    link.setAttribute('aria-current', 'page')
    closeMenu()
  })
})

// переключение языка
const langs = menu.querySelectorAll('.slidebar__lang')

langs.forEach((btn) => {
  btn.addEventListener('click', () => {
    langs.forEach((b) => b.classList.remove('slidebar__lang--active'))
    btn.classList.add('slidebar__lang--active')
  })
})

const brands = document.querySelector('.brands')
const brandsToggle = brands.querySelector('.brands__toggle')
const brandsToggleText = brandsToggle.querySelector('span')

brandsToggle.addEventListener('click', () => {
  const isOpen = brands.classList.toggle('is-open')
  brandsToggle.setAttribute('aria-expanded', String(isOpen))
  brandsToggleText.textContent = isOpen ? 'Скрыть' : 'Показать все'
})

const mobileQuery = window.matchMedia('(max-width: 767px)')
let brandsSwiper = null

function toggleBrandsSwiper() {
  if (mobileQuery.matches && !brandsSwiper) {
    brandsSwiper = new Swiper('.brands__swiper', {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      observer: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        type: 'bullets',
      },
    })
  } else if (!mobileQuery.matches && brandsSwiper) {
    brandsSwiper.destroy(true, true)
    brandsSwiper = null
  }
}

toggleBrandsSwiper()
mobileQuery.addEventListener('change', toggleBrandsSwiper)
