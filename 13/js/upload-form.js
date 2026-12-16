import { sendData } from './api.js';

const MAX_HASHTAGS = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const editor = form.querySelector('.img-upload__overlay');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');

let uploadController = null;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
}, false);

const splitHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);
const hasValidHashtags = (value) => splitHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));
const hasAllowedHashtagCount = (value) => splitHashtags(value).length <= MAX_HASHTAGS;
const hasUniqueHashtags = (value) => {
  const hashtags = splitHashtags(value.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(hashtagsInput, hasValidHashtags, 'Хэштег начинается с # и содержит от 1 до 19 букв или цифр.', 3, true);
pristine.addValidator(hashtagsInput, hasAllowedHashtagCount, `Можно указать не больше ${MAX_HASHTAGS} хэштегов.`, 2, true);
pristine.addValidator(hashtagsInput, hasUniqueHashtags, 'Хэштеги должны быть уникальными.', 1);

const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.querySelector(`.${type}`).cloneNode(true);
  const closeButton = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
    form.inert = false;

    if (editor.classList.contains('hidden')) {
      fileInput.focus();
    } else {
      submitButton.focus();
    }
  };

  function onMessageKeydown (evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === closeButton) {
      closeMessage();
    }
  });

  form.inert = true;
  document.body.append(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  closeButton.focus();
};

const onDocumentKeydown = (evt) => {
  const focusedElement = document.activeElement;
  if (evt.key === 'Escape' && focusedElement !== hashtagsInput && focusedElement !== descriptionInput) {
    evt.preventDefault();
    form.reset();
  }
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    editor.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
});

form.addEventListener('reset', () => {
  if (uploadController) {
    uploadController.abort();
  }

  editor.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(form);
  formData.set('hashtags', splitHashtags(hashtagsInput.value).join(' '));

  const controller = new AbortController();
  uploadController = controller;
  submitButton.disabled = true;

  try {
    await sendData(formData, controller.signal);
  } catch (error) {
    if (error.name !== 'AbortError') {
      showUploadMessage('error');
    }
    return;
  } finally {
    uploadController = null;
    submitButton.disabled = false;
  }

  form.reset();
  showUploadMessage('success');
});
