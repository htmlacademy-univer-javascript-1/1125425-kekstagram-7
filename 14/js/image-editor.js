const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''},
};

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const preview = form.querySelector('.img-upload__preview img');
const defaultPreview = preview.getAttribute('src');
const scaleInput = form.querySelector('.scale__control--value');
const decreaseScale = form.querySelector('.scale__control--smaller');
const increaseScale = form.querySelector('.scale__control--bigger');
const effects = form.querySelector('.img-upload__effects');
const effectPreviews = effects.querySelectorAll('.effects__preview');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectInput = effectLevel.querySelector('.effect-level__value');
const sliderElement = effectLevel.querySelector('.effect-level__slider');

let activeEffect = null;
let previewUrl = '';

const setPreviewImage = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = file ? URL.createObjectURL(file) : '';
  preview.src = previewUrl || defaultPreview;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = previewUrl ? `url("${previewUrl}")` : '';
  });
};

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

const slider = noUiSlider.create(sliderElement, {
  range: {min: 0, max: 100},
  start: 100,
  step: 1,
  connect: 'lower',
  animate: false,
  handleAttributes: [{'aria-label': 'Уровень эффекта'}],
});

slider.on('update', ([value]) => {
  if (activeEffect) {
    const level = Number(value);
    effectInput.value = level;
    preview.style.filter = `${activeEffect.filter}(${level}${activeEffect.unit})`;
  }
});

const setEffect = (name) => {
  activeEffect = EFFECTS[name];
  effectLevel.classList.toggle('hidden', !activeEffect);

  if (!activeEffect) {
    effectInput.value = '';
    preview.style.filter = '';
    return;
  }

  const {min, max, step} = activeEffect;
  slider.updateOptions({range: {min, max}, start: max, step});
};

const resetEditor = () => {
  setPreviewImage();
  setScale(MAX_SCALE);
  setEffect('none');
};

fileInput.addEventListener('change', () => {
  setPreviewImage(fileInput.files[0]);
});

decreaseScale.addEventListener('click', () => {
  setScale(Number.parseInt(scaleInput.value, 10) - SCALE_STEP);
});

increaseScale.addEventListener('click', () => {
  setScale(Number.parseInt(scaleInput.value, 10) + SCALE_STEP);
});

effects.addEventListener('change', (evt) => {
  setEffect(evt.target.value);
});

form.addEventListener('reset', resetEditor);
resetEditor();
