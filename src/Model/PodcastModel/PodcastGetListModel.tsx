import Podchaser from '../../Api/podchaser';

export const PodcastGetListModel = (
  url: string,
  token: string,
  params: string,
  callback_success: (data: any) => void,
) => {
  const podcast = new Podchaser();
  return podcast.GET(
    url,
    token,
    params,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );
};