import API from '../../Api/Api';
import { successProps } from '../../PropsType/PropsType';

export const MarketRegiserImageModel = (token: string, phone: string, id: string, image: string, callback_success: (Data: successProps) => void) => {
  const api = new API();
  api.marketplace_register_image(token, phone, id, image, el => {
    callback_success(el);
  }, error => {
    console.error(error);
  })
};
