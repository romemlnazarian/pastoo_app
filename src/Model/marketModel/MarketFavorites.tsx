import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';

export const MarketFavorites = (
  id: string,
  title: string,
  state: string,
  city: string,
  price: string,
  creation_date: string,
  image: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (Data: registerProps) => void) => {
  const api = new API();
  api.setUserFavoriteMarketplace(
    id,
    title,
    state,
    city,
    price,
    creation_date,
    image,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    })
};
