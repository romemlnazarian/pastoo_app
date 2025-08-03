import API from '../../Api/Api';

export const PodcastGetToken = (
  token: string,
  phone: string,
  callback_success: (data: string) => void,
) => {
  const api = new API();
  return api.podcast_gettoken(
    token,
    phone,
    result => {
      callback_success(result);
    },
    error => {
     console.error(error);
    },
  );
};