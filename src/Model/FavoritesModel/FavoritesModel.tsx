import API from '../../Api/Api';
import { favoritesProps, successProps } from '../../PropsType/PropsType';

export const FavoritesModel = (lang: string, callback_success: (Data: favoritesProps[]) => void) => {
  const api = new API();
  api.ListInterest(lang, interest => {
    callback_success(interest);
  }, error => {
    console.error(error);
  });
};

export const FavoritesSetModel = (lang: string, favoriteList: any, Apitoken: string, Userphone: string, callback_success: (data: successProps) => void) => {
  const api = new API();
  api.SetInterest(lang, favoriteList, Apitoken, Userphone, interest => {
    callback_success(interest)
  }, error => {
    console.error(error);
  });
};

