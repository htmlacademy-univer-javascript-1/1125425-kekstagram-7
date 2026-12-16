import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const gallery = document.querySelector('.pictures');

let pictures = [];

const createPicture = (photo) => {
  const picture = pictureTemplate.cloneNode(true);
  const image = picture.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;
  picture.querySelector('.picture__likes').textContent = photo.likes;
  picture.querySelector('.picture__comments').textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };
  picture.addEventListener('click', onPictureClick);
  return picture;
};

const drawMiniatures = (photos) => {
  const nextPictures = photos.map(createPicture);
  pictures.forEach((picture) => picture.remove());
  gallery.append(...nextPictures);
  pictures = nextPictures;
};

export { drawMiniatures };
