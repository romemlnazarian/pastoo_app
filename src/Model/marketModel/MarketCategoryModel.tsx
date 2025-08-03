import API from '../../Api/Api';
import { successProps } from '../../PropsType/PropsType';

export const MarketCategoryModel = (secretkey: string, user_pastoo: string, id: string, category: string, callback_success: (Data: successProps) => void) => {
  const api = new API();
  api.marketplace_register_category(secretkey, user_pastoo, id, category, el => {
    callback_success(el);
  }, error => {
    console.error(error);
  })
};
