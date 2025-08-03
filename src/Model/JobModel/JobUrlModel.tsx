import API from '../../Api/Api';

export const JobUrlModel = (
  lang: string,
  apitoken: string,
  phone: string,
  callback_success: (data: string) => void,
  callback_error: (error: any) => void
) => {
  const api = new API();
  api.url_create_job(
    lang,
    apitoken,
    phone,
    url => {
      callback_success(url);
    },
    error => {
      console.error(error);
      callback_error(error);
    },
  );
};
