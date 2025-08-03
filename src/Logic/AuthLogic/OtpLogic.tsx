import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { LoginModel } from '../../Model/AuthModel/LoginModel';
import { LoadingAction, TochDesableAction, } from '../../Redux/Action/LoadingAction';
import { ToastFunction } from '../../Components/Toast/toast';
import { OtpModal } from '../../Model/AuthModel/OtpModel';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction'
import { ProfileModel } from '../../Model/ProfileModel/ProfileModel';
export const OtpLogic = (route: any) => {

  const phoneCode = route?.route?.params?.phone;
  const { lang, dispatch } = useRedux();
  const navigation = useNavigation();
  const [code, setCode] = useState<string>('');
  const [disableBtnResendCode, setDisableBtnResendCode] = useState<boolean>(true);
  const [counter, setCounter] = useState<number>(60);
  let interval: any = null;

  useEffect(() => {
    let isMounted = true;
    if (isMounted) {
      getTime();
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const getTime = () => {

    var count = 60;
    interval = setInterval(() => {
      console.log("OtpLogic in line 37 count >> ", count);
      setCounter(--count);
      console.log("OtpLogic in line 39 count >> ", count);
      if (count <= 0) {
        setDisableBtnResendCode(false);
        clearInterval(interval);
      }
    }, 1000);

    return function cleanup() {
      console.log("OtpLogic in line 47 call cleanup()");
      clearInterval(interval);
    };

  };

  const resendVerifyCode = () => {
    dispatch(LoadingAction(true));
    dispatch(TochDesableAction(true));

    if (counter <= 0) {
      getTime();
      console.log("OtpLogic in line 58 phoneCode >> ", phoneCode);
      LoginModel(phoneCode, success => {
        console.log("OtpLogic in line 60 success >> ", success)
        //   ToastFunction(Language.info, Language.send_sms, 'info');
      });
      setDisableBtnResendCode(true);
    }

    dispatch(LoadingAction(false));
    dispatch(TochDesableAction(false));
  };

  const backpage = () => {
    navigation.goBack();
  };

  const Sobmit = () => {

    dispatch(LoadingAction(true));
    dispatch(TochDesableAction(true));

    if (code == '' || code == null || code == undefined) {
      ToastFunction(Language.error, Language.enter_code_error, 'error');
    } else {
      OtpModal(phoneCode, code, (secret) => {
        ProfileModel(secret, phoneCode,
          async success => {
            console.log("OtpLogic in line 84 success >> ", success);
            if (success?.user_type == 'mobile' && success?.user_type != undefined && success != undefined) {
              console.log("OtpLogic stop inteerval >> ");
              clearInterval(interval);
              navigation.navigate('DrawerTab');
            } else {
              console.log("OtpLogic stop inteerval >> ");
              clearInterval(interval);
              navigation.navigate('register');
            }
          },
          async error => {
            ToastFunction("error", error, 'error');
          }
        );
      });
    }

    dispatch(TochDesableAction(false));
    dispatch(LoadingAction(false));
  };

  return {
    code,
    lang,
    disableBtnResendCode,
    setCode,
    resendVerifyCode,
    Sobmit,
    backpage,
    phoneCode,
    counter,
    KeboardDismis
  };
};
