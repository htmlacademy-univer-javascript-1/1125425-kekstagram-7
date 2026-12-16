import { sendData } from './api.js';
import { closeImageEditor, openImageEditor, setPreviewImage } from './image-editor.js';
import { showUploadMessage } from './upload-message.js';
import { isEscapeKey } from './util.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const HASHTAG_PATTERN = new RegExp(String.raw`^#[\p{L}\p{Nd}]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'u');
const ValidationPriority = {
  FORMAT: 3,
  COUNT: 2,
  UNIQUENESS: 1,
};

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const editor = form.querySelector('.img-upload__overlay');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');

let uploadController = null;
let previousHashtagsValue = '';
let hashtags = [];

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
}, false);

const getHashtags = (value) => {
  if (value !== previousHashtagsValue) {
    const trimmedValue = value.trim();
    hashtags = trimmedValue ? trimmedValue.split(/\s+/) : [];
    previousHashtagsValue = value;
  }

  return hashtags;
};

const hasValidHashtags = (value) => getHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));
const hasAllowedHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;
const hasUniqueHashtags = (value) => {
  const uniqueHashtags = new Set();
  return getHashtags(value).every((hashtag) => {
    const lowercaseHashtag = hashtag.toLowerCase();
    if (uniqueHashtags.has(lowercaseHashtag)) {
      return false;
    }

    uniqueHashtags.add(lowercaseHashtag);
    return true;
  });
};

pristine.addValidator(hashtagsInput, hasValidHashtags, `Хэштег начинается с # и содержит от 1 до ${MAX_HASHTAG_LENGTH - 1} букв или цифр.`, ValidationPriority.FORMAT, true);
pristine.addValidator(hashtagsInput, hasAllowedHashtagCount, `Можно указать не больше ${MAX_HASHTAGS} хэштегов.`, ValidationPriority.COUNT, true);
pristine.addValidator(hashtagsInput, hasUniqueHashtags, 'Хэштеги должны быть уникальными.', ValidationPriority.UNIQUENESS);

const onUploadMessageClose = () => {
  form.inert = false;
  const focusTarget = editor.classList.contains('hidden') ? fileInput : submitButton;
  focusTarget.focus();
};

const showSubmissionResult = (type) => {
  form.inert = true;
  showUploadMessage(type, onUploadMessageClose);
};

const onDocumentKeydown = (evt) => {
  const focusedElement = document.activeElement;
  if (isEscapeKey(evt) && focusedElement !== hashtagsInput && focusedElement !== descriptionInput) {
    evt.preventDefault();
    form.reset();
  }
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(form);
  formData.set('hashtags', getHashtags(hashtagsInput.value).join(' '));

  const controller = new AbortController();
  uploadController = controller;
  submitButton.disabled = true;

  try {
    await sendData(formData, controller.signal);
  } catch (error) {
    if (error.name !== 'AbortError') {
      showSubmissionResult('error');
    }
    return;
  } finally {
    if (uploadController === controller) {
      uploadController = null;
      submitButton.disabled = false;
    }
  }

  if (!controller.signal.aborted) {
    form.reset();
    showSubmissionResult('success');
  }
};

const onFileInputChange = () => {
  const [file] = fileInput.files;
  if (!file) {
    form.reset();
    return;
  }

  setPreviewImage(file);
  if (editor.classList.contains('hidden')) {
    editor.classList.remove('hidden');
    document.body.classList.add('modal-open');
    openImageEditor();
    form.addEventListener('submit', onFormSubmit);
    document.addEventListener('keydown', onDocumentKeydown);
  }
};

const onFormReset = () => {
  if (uploadController) {
    uploadController.abort();
    uploadController = null;
  }

  submitButton.disabled = false;
  closeImageEditor();
  editor.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.removeEventListener('submit', onFormSubmit);
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
};

fileInput.addEventListener('change', onFileInputChange);
form.addEventListener('reset', onFormReset);
