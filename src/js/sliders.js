import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

const isMobile = window.matchMedia('(max-width: 767px)').matches

if (isMobile) {
  document.querySelectorAll('.section__slider').forEach((slider) => {
    new Swiper(slider, {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      observer: true,
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true,
        type: 'bullets',
      },
    })
  })
}
