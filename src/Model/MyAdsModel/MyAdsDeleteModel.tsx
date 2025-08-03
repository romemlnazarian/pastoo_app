import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';

export const MyAdsDeleteModel = (
  id: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: registerProps) => void
) => {
  const api = new API();
  return api.deleteMarketplace(
    id,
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