import API from '../../Api/Api';
import { marketregisterProps } from '../../PropsType/PropsType';

export const MarketRegisterModel = (
  secretkey: string,
  user_pastoo: string,
  country: string,
  state: string,
  city: string,
  phone: string,
  address: string,
  lat: string,
  long: string,
  condition: string,
  description: string,
  price: string,
  title: string,
  callback_success: (Data: marketregisterProps) => void) => {
  const api = new API();
  api.marketplace_register(
    secretkey,
    user_pastoo,
    country,
    state,
    city,
    phone,
    address,
    lat,
    long,
    condition,
    description,
    price,
    title,
    el => {
      callback_success(el);
    }, error => {
      console.error(error);
    })
};
