import API from '../../Api/Api';
import { successProps } from '../../PropsType/PropsType';

export const MyEditSetCategoryModel = (
  secretkey: string,
  user_pastoo: string,
  id: string,
  category: any,
  callback_success: (data: successProps) => void
) => {
  const api = new API();
  return api.setMarketplaceCategoryArray(
    id,
    category,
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