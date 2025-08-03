import API from '../../Api/Api';
import { MyAdsEditProps } from '../../PropsType/PropsType';

export const MyAdsEditModel = (
  id: string,
  status: string,
  country: string,
  state: string,
  city: string,
  phone: string,
  address: string,
  lat: string,
  long: string,
  condition: string,
  creation_date: string,
  expiry_date: string,
  description: string,
  price: string,
  title: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: MyAdsEditProps) => void
) => {
  const api = new API();
  return api.marketplace_edit(
    id,
    status,
    country,
    state,
    city,
    phone,
    address,
    lat,
    long,
    condition,
    creation_date,
    expiry_date,
    description,
    price,
    title,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );
};