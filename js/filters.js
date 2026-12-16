import { drawMiniatures } from './draw.js';
import { getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, shuffledPhotos.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = getRandomInteger(i, shuffledPhotos.length - 1);
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, count);
};

const compareByCommentCount = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const initFilters = (photos) => {
  const discussedPhotos = photos.slice().sort(compareByCommentCount);
  const photoSelections = {
    'filter-default': () => photos,
    'filter-random': () => getRandomPhotos(photos),
    'filter-discussed': () => discussedPhotos,
  };
  let activeButton = filters.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
  let renderTimeout;

  const onFilterClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
    button.classList.add(ACTIVE_BUTTON_CLASS);
    activeButton = button;

    clearTimeout(renderTimeout);
    renderTimeout = setTimeout(() => {
      drawMiniatures(photoSelections[button.id]());
    }, RENDER_DELAY);
  };

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', onFilterClick);
};

export { initFilters };
