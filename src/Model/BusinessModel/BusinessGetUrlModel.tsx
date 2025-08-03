import API from '../../Api/Api';

export const BusinessGetUrlModel = (
  lang: string,
  apitoken: string,
  phone: string,
  callback_success: (data: string) => void,
) => {
  const api = new API();
  api.url_create_business(
    lang,
    apitoken,
    phone,
    url => {
      callback_success(url);
    },
    error => {
      console.error(error);
    },
  );
};
