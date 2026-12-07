import { setMenuOpen } from './menu.js'

document.querySelectorAll('[data-modal-open]').forEach((button) => {
  button.addEventListener('click', () => {
    setMenuOpen(false)
    document.getElementById(button.dataset.modalOpen).showModal()
    document.body.classList.add('page--modal-open')
  })
})

document.querySelectorAll('.modal').forEach((modal) => {
  modal.querySelector('.modal__close').addEventListener('click', () => modal.close())

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close()
    }
  })

  modal.addEventListener('close', () => {
    document.body.classList.remove('page--modal-open')
  })

  modal.querySelector('.modal__form').addEventListener('submit', (event) => {
    event.preventDefault()
    event.target.reset()
    modal.close()
  })
})
