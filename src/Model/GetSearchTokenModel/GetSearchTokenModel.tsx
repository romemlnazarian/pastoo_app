import API from '../../Api/Api';
import { searctokenProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store'
import { SearchTokenAction } from '../../Redux/Action/SearchTokenAction'

export const GetSearchTokenModel = (Apitoken: string, Userphone: string, callback_success: (data: any) => void, callback_error: (error: any) => void) => {
  const api = new API();
  const dispatch: any = store.dispatch

  api.GetSearchToken(Apitoken, Userphone, async (token: searctokenProps) => {
    console.log('GetSearchTokenModel Token >>', token)
    if (token != undefined) {
      dispatch(SearchTokenAction(token.access_key, token.secret_key, token.session_token))
      callback_success(token)
    }
  }, error => {
    callback_error(error)
  });
};

