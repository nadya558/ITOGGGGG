const tabs = document.querySelectorAll('.tabs__btn')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('tabs__btn--active')
      item.setAttribute('aria-selected', 'false')
    })

    tab.classList.add('tabs__btn--active')
    tab.setAttribute('aria-selected', 'true')
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  })
})
