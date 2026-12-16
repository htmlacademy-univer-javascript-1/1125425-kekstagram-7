const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = async () => {
  const response = await fetch(`${BASE_URL}/data`);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить фотографии (${response.status}).`);
  }

  return response.json();
};

const sendData = async (body, signal) => {
  const response = await fetch(BASE_URL, {method: 'POST', body, signal});

  if (!response.ok) {
    throw new Error(`Не удалось отправить фотографию (${response.status}).`);
  }
};

export {getData, sendData};
