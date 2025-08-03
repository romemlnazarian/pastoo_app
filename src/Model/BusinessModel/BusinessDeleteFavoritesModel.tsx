import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';

export const BusinessDeleteFavoritesModel = (id: string, Apitoken: string, Userphone: string, callback_success: (data: registerProps) => void) => {
  const api = new API();
  api.deleteUserFavoriteBusiness(id, Apitoken, Userphone, (result) => {
    callback_success(result)
  }, (error) => {
    console.error(error)
  }
  )
};

