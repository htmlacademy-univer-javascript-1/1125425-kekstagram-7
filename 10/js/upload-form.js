const MAX_HASHTAGS = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const editor = form.querySelector('.img-upload__overlay');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');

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
  editor.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
});

form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
    return;
  }

  hashtagsInput.value = splitHashtags(hashtagsInput.value).join(' ');
});
