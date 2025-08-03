import API from '../../Api/Api';

export const AboutUsModel = (
  lang: string,
  callback_success: (data: string) => void
) => {
  const api = new API();
  return api.getMobileAboutPastoo(
    lang,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );
};