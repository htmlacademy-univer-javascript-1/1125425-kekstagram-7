import { getData } from './api.js';
import { drawMiniatures } from './draw.js';
import { initFilters } from './filters.js';
import './upload-form.js';
import './image-editor.js';

const showDataError = () => {
  const template = document.querySelector('#data-error');
  document.body.append(template.content.cloneNode(true));
};

getData().then((photos) => {
  drawMiniatures(photos);
  initFilters(photos);
}).catch(showDataError);
