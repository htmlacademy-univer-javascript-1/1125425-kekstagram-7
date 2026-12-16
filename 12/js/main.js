import { getData } from './api.js';
import { drawMiniatures } from './draw.js';
import './upload-form.js';
import './image-editor.js';

const showDataError = () => {
  const template = document.querySelector('#data-error');
  document.body.append(template.content.cloneNode(true));
};

getData().then(drawMiniatures).catch(showDataError);
