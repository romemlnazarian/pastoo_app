import API from '../../Api/Api';
import { GLobalProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store'
import { GlobalAction } from '../../Redux/Action/GlobalAction';

export const GlobalModel = (success: (data: GLobalProps) => void, callback_error: (error: any) => void) => {
  const api = new API();
  const dispatch: any = store.dispatch
  api.getGlobalSettings(global_setting => {
    dispatch(GlobalAction(global_setting));
    success(global_setting);
  }, error => {
    console.error("GlobalModel in line 12 error >> ", error);
    callback_error(error);
  })

};

