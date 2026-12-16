const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const ORIGINAL_EFFECT = 'none';
const MAX_EFFECT_LEVEL = 100;
const EFFECT_UPDATE_EVENT = 'update.preview';

const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''},
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const defaultPreview = preview.getAttribute('src');
const scaleInput = form.querySelector('.scale__control--value');
const decreaseScaleButton = form.querySelector('.scale__control--smaller');
const increaseScaleButton = form.querySelector('.scale__control--bigger');
const effects = form.querySelector('.img-upload__effects');
const effectPreviews = effects.querySelectorAll('.effects__preview');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectInput = effectLevel.querySelector('.effect-level__value');
const sliderTrack = effectLevel.querySelector('.effect-level__slider');

let activeEffect = null;
let previewSource = '';

const setPreviewImage = (file) => {
  if (previewSource) {
    URL.revokeObjectURL(previewSource);
  }

  previewSource = file ? URL.createObjectURL(file) : '';
  preview.src = previewSource || defaultPreview;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = previewSource ? `url("${previewSource}")` : '';
  });
};

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

const slider = noUiSlider.create(sliderTrack, {
  range: {min: 0, max: MAX_EFFECT_LEVEL},
  start: MAX_EFFECT_LEVEL,
  step: 1,
  connect: 'lower',
  animate: false,
  handleAttributes: [{'aria-label': 'Уровень эффекта'}],
});

const onEffectLevelUpdate = ([value]) => {
  if (activeEffect) {
    const level = Number(value);
    effectInput.value = level;
    preview.style.filter = `${activeEffect.filter}(${level}${activeEffect.unit})`;
  }
};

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
  setEffect(ORIGINAL_EFFECT);
};

const onDecreaseScaleClick = () => {
  setScale(Number.parseFloat(scaleInput.value) - SCALE_STEP);
};

const onIncreaseScaleClick = () => {
  setScale(Number.parseFloat(scaleInput.value) + SCALE_STEP);
};

const onEffectsChange = (evt) => {
  setEffect(evt.target.value);
};

const openImageEditor = () => {
  decreaseScaleButton.addEventListener('click', onDecreaseScaleClick);
  increaseScaleButton.addEventListener('click', onIncreaseScaleClick);
  effects.addEventListener('change', onEffectsChange);
  slider.on(EFFECT_UPDATE_EVENT, onEffectLevelUpdate);
};

const closeImageEditor = () => {
  decreaseScaleButton.removeEventListener('click', onDecreaseScaleClick);
  increaseScaleButton.removeEventListener('click', onIncreaseScaleClick);
  effects.removeEventListener('change', onEffectsChange);
  slider.off(EFFECT_UPDATE_EVENT);
  resetEditor();
};

resetEditor();

export {openImageEditor, closeImageEditor, setPreviewImage};
