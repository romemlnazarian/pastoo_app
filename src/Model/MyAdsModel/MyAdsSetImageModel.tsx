import API from '../../Api/Api';
import { successProps } from '../../PropsType/PropsType';

export const MyAdsSetImageModel = (
  id: string,
  iamgeurl: [object],
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: successProps) => void
) => {
  const api = new API();
  return api.setMarketplaceImageArray(
    id,
    iamgeurl,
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