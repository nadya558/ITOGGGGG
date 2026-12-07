document.querySelectorAll('.section__more').forEach((button) => {
  const section = button.closest('.section')
  const label = button.querySelector('.section__more-text')

  button.addEventListener('click', () => {
    const isOpen = section.classList.toggle('section--open')

    button.setAttribute('aria-expanded', String(isOpen))
    label.textContent = isOpen ? 'Скрыть' : 'Показать все'
  })
})
