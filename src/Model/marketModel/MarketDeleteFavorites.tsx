import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';

export const MarketDeleteFavorites = (id: string, Apitoken: string, Userphone: string, callback_success: (data: registerProps) => void) => {
  const api = new API();
  api.deleteUserFavoriteMarketplace(id, Apitoken, Userphone, result => {
    callback_success(result)
  }, (error) => {
    console.error(error);
  })
};

