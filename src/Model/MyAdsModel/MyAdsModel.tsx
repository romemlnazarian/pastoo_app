import API from '../../Api/Api';
import { MyAdsProps } from '../../PropsType/PropsType';

export const MyAdsModel = (
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: MyAdsProps) => void
) => {
  const api = new API();
  return api.getUserAds(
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