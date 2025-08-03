import API from '../../Api/Api';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { store } from '../../Redux/store/Store';
import { LoadingAction, TochDesableAction } from '../../Redux/Action/LoadingAction';
import { UserAction } from '../../Redux/Action/AuthAction';

export const OtpModal = (phone: string, code: string, callback_success: (secret: string) => void) => {
  const api = new API();
  const lang = store.getState()['Lang'].Language;
  const dispatch: any = store.dispatch;

  api.VerifyRegCode(
    phone,
    code,
    async result => {
      if (
        result.user !== undefined ||
        result.user !== null ||
        result.user !== null ||
        result.secret !== undefined ||
        result.secret !== null ||
        result.secret !== ''
      ) {
        await dispatch(UserAction(result.secret, result.user,))
        callback_success(result.secret)
      } else {
        ToastFunction(
          Language.server_error,
          Language.server,
          'error',
        )
        dispatch(LoadingAction(false));
        dispatch(TochDesableAction(false))
      }
    },
    error => {
      ToastFunction(
        Language.error,
        Language.invalidcode,
        'error',
      );
      dispatch(LoadingAction(false));
      dispatch(TochDesableAction(false))
    },
  );
};
