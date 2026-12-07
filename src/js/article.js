const article = document.querySelector('.article')
const button = article.querySelector('.article__more')
const label = article.querySelector('.article__more-text')

button.addEventListener('click', () => {
  const isOpen = article.classList.toggle('article--open')

  button.setAttribute('aria-expanded', String(isOpen))
  label.textContent = isOpen ? 'Свернуть' : 'Читать далее'
})
