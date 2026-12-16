import { getData } from './api.js';
import { drawMiniatures } from './draw.js';
import { initFilters } from './filters.js';
import './upload-form.js';

const dataErrorTemplate = document.querySelector('#data-error');

const showDataError = () => {
  document.body.append(dataErrorTemplate.content.cloneNode(true));
};

const showGallery = (photos) => {
  drawMiniatures(photos);
  initFilters(photos);
};

getData().then(showGallery).catch(showDataError);
