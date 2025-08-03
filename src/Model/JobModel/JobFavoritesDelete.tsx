import API from '../../Api/Api';
import { registerProps } from '../../PropsType/PropsType';

export const JobFavoritesDelete = (id: string, Apitoken: string, Userphone: string, callback_success: (data: registerProps) => void,callback_error: (error: any) => void) => {
  const api = new API();
  api.deleteUserFavoriteJob(id, Apitoken, Userphone, (result) => {
    callback_success(result)
  }, (error) => {
    console.error(error)
    callback_error(error);
  })
};

