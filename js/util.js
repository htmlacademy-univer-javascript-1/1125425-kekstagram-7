const getRandomInteger = (minimum, maximum) => Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

const isEscapeKey = (evt) => evt.key === 'Escape';

export {getRandomInteger, isEscapeKey};
