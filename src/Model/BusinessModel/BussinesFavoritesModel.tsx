import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';
export const BussinesFavoritesModel = (id: string,
  name: string,
  state: string,
  city: string,
  rank: string,
  image: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (Data: registerProps) => void) => {
  const api = new API();
  api.setUserFavoriteBusiness(
    id,
    name,
    state,
    city,
    rank,
    image,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result);
    },
    error => {
      console.error(error);
    })
};
