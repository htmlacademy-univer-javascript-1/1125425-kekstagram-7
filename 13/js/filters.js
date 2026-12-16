import { drawMiniatures } from './draw.js';
import { getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, shuffledPhotos.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = getRandomInteger(i, shuffledPhotos.length - 1);
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, count);
};

const filtersById = {
  'filter-default': (photos) => photos,
  'filter-random': getRandomPhotos,
  'filter-discussed': (photos) => photos.slice().sort((first, second) => second.comments.length - first.comments.length),
};

const initFilters = (photos) => {
  const filters = document.querySelector('.img-filters');
  let activeButton = filters.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
  let timeoutId;

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
    button.classList.add(ACTIVE_BUTTON_CLASS);
    activeButton = button;

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      drawMiniatures(filtersById[button.id](photos));
    }, RENDER_DELAY);
  });
};

export { initFilters };
