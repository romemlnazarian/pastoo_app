import API from '../../Api/Api';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { store } from '../../Redux/store/Store';
import { LoadingAction, TochDesableAction } from '../../Redux/Action/LoadingAction';
import { loginProps } from '../../PropsType/PropsType'

export const LoginModel = (phone: string, callback_success: (data: loginProps) => void) => {
  const api = new API();
  const lang = store.getState()['Lang'].Language
  const dispatch: any = store.dispatch
  api.GetRegCode(
    phone,
    result => {
      if (result.phone !== '') {
        callback_success(result)
        return;
      } else {
        ToastFunction(
          Language.server_error,
          Language.server,
          'error',
        );
        dispatch(TochDesableAction(false))
        dispatch(LoadingAction(false))
        return;
      }
    },
    error => {
      console.error(error);
      dispatch(TochDesableAction(false))
      dispatch(LoadingAction(false))
    },
  );
};

