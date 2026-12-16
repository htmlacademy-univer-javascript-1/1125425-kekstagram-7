const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response;
};

const getData = async () => {
  const response = await request(`${BASE_URL}/data`);
  return response.json();
};

const sendData = (body, signal) => request(BASE_URL, {method: 'POST', body, signal});

export {getData, sendData};
