import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const mobileQuery = window.matchMedia('(max-width: 767px)');

if (mobileQuery.matches) {
  new Swiper('.brands__swiper', {
    modules: [Pagination],
    slidesPerView: 'auto',
    spaceBetween: 16,
    observer: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      type: 'bullets',
    },
  });
}

const list = document.querySelector('.brands__list');
const toggle = document.querySelector('.brands__toggle');
const toggleText = document.querySelector('.brands__toggle-text');

toggle.addEventListener('click', () => {
  const isExpanded = list.classList.toggle('brands__list--expanded');

  toggle.classList.toggle('brands__toggle--active', isExpanded);
  toggle.setAttribute('aria-expanded', isExpanded);
  toggleText.textContent = isExpanded ? 'Скрыть' : 'Показать все';
});
