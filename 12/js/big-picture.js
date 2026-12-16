const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsList = bigPicture.querySelector('.social__comments');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const shownCommentsText = commentCounter.firstChild;
const totalCommentsCount = commentCounter.querySelector('.comments-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];

const appendComments = (comments) => {
  const fragment = document.createDocumentFragment();

  for (const {avatar, name, message} of comments) {
    const comment = document.createElement('li');
    comment.classList.add('social__comment');

    const avatarImage = document.createElement('img');
    avatarImage.classList.add('social__picture');
    avatarImage.src = avatar;
    avatarImage.alt = name;
    avatarImage.width = 35;
    avatarImage.height = 35;

    const text = document.createElement('p');
    text.classList.add('social__text');
    text.textContent = message;

    comment.append(avatarImage, text);
    fragment.appendChild(comment);
  }

  commentsList.appendChild(fragment);
};

const showNextComments = () => {
  const start = commentsList.childElementCount;
  const nextComments = currentComments.slice(start, start + COMMENTS_PER_PAGE);
  appendComments(nextComments);

  const shownCount = commentsList.childElementCount;
  shownCommentsText.textContent = `${shownCount} из `;
  commentsLoader.classList.toggle('hidden', shownCount === currentComments.length);
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown (evt) {
  if (evt.key === 'Escape') {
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

  commentCounter.classList.remove('hidden');
  document.body.classList.add('modal-open');
  bigPicture.classList.remove('hidden');
  document.addEventListener('keydown', onDocumentKeydown);
};

commentsLoader.addEventListener('click', showNextComments);
closeButton.addEventListener('click', closeBigPicture);

export { openBigPicture };
