import API from '../../Api/Api';

export const UserFavorites = (Apitoken: string, Userphone: string, callback_success: (data: any) => void) => {
  const api = new API();
  api.getUserFavorite(Apitoken, Userphone, favorite => {
    callback_success(favorite)
  }, error => {
    console.error(error);
  });
};

