import { isEscapeKey } from './util.js';

const COMMENTS_PER_PAGE = 5;
const COMMENT_AVATAR_SIZE = 35;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsList = bigPicture.querySelector('.social__comments');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const shownCommentsCount = commentCounter.querySelector('.social__comment-shown-count');
const totalCommentsCount = commentCounter.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];

const createComment = ({avatar, name, message}) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const avatarImage = document.createElement('img');
  avatarImage.classList.add('social__picture');
  avatarImage.src = avatar;
  avatarImage.alt = name;
  avatarImage.width = COMMENT_AVATAR_SIZE;
  avatarImage.height = COMMENT_AVATAR_SIZE;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  comment.append(avatarImage, text);
  return comment;
};

const showNextComments = () => {
  const start = commentsList.childElementCount;
  const nextComments = currentComments.slice(start, start + COMMENTS_PER_PAGE);
  commentsList.append(...nextComments.map(createComment));

  const shownCount = start + nextComments.length;
  shownCommentsCount.textContent = shownCount;
  commentsLoader.classList.toggle('hidden', shownCount === currentComments.length);
};

const onCommentsLoaderClick = () => showNextComments();

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  closeButton.removeEventListener('click', onCloseButtonClick);
};

function onCloseButtonClick () {
  closeBigPicture();
}

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  image.src = photo.url;
  image.alt = photo.description;
  caption.textContent = photo.description;
  likesCount.textContent = photo.likes;
  currentComments = photo.comments;
  commentsList.replaceChildren();
  totalCommentsCount.textContent = currentComments.length;
  showNextComments();

  document.body.classList.add('modal-open');
  bigPicture.classList.remove('hidden');
  document.addEventListener('keydown', onDocumentKeydown);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  closeButton.addEventListener('click', onCloseButtonClick);
};

export { openBigPicture };
