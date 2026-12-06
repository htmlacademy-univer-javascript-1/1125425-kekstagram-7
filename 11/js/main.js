/* eslint-disable no-console */
import { getPhotoDescriptions } from './data.js';
import { drawMiniatures } from './draw.js';
import './upload-form.js';
import './image-editor.js';
console.log(getPhotoDescriptions());
drawMiniatures();
