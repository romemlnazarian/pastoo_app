import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';
export const JobFavoritesModel = (
  id: string,
  business: string,
  title: string,
  state: string,
  city: string,
  type_cooperation: string,
  logo: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (Data: registerProps) => void,
  callback_error: (error: any) => void,
) => {
  const api = new API();
  api.setUserFavoriteJob(
    id,
    business,
    title,
    state,
    city,
    type_cooperation,
    logo,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result);
    },
    error => {
      console.log(error);
      callback_error(error);
    })
};
