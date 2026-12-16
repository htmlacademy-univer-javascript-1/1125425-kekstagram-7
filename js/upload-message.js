import { isEscapeKey } from './util.js';

const messageTemplates = {
  success: document.querySelector('#success').content.firstElementChild,
  error: document.querySelector('#error').content.firstElementChild,
};

const showUploadMessage = (type, onClose) => {
  const message = messageTemplates[type].cloneNode(true);
  const closeButton = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.removeEventListener('click', onMessageClick);
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
    onClose();
  };

  function onMessageKeydown (evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onMessageClick (evt) {
    if (evt.target === message || closeButton.contains(evt.target)) {
      closeMessage();
    }
  }

  message.addEventListener('click', onMessageClick);
  document.body.append(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  closeButton.focus();
};

export {showUploadMessage};
