import { useEffect, useState } from 'react';
import { Language } from '../../Utils/Language/i18n';
import { ToastFunction } from '../../Components/Toast/toast';
import { LoginModel } from '../../Model/AuthModel/LoginModel';
import { LanguageDirectionAction, ListLanguageAction } from '../../Redux/Action/AuthAction';
import { LoadingAction, TochDesableAction, } from '../../Redux/Action/LoadingAction';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { useNavigation } from '@react-navigation/native';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { RegxMobile } from '../../Model/DataValidation/DataVaidationRegx';
import { GlobalModel } from '../../Model/GlobalModel/GlobalModel';
import { language_base } from '../../PropsType/PropsType';

export const loginLogic = () => {
  const navigation = useNavigation();
  //__________ Select from Redux
  const {lang,Global,dispatch} = useRedux();
  const [Phone, setPhone] = useState<string>('');
  const [addlang, setaddlang] = useState<string>(lang);
  const [HideAddlangModal, sethdie] = useState<boolean>(false);
  const [direction, setdirection] = useState<string>('left');
  const [data, setData] = useState<any>([]);

  const selectlang = () => {
    sethdie(!HideAddlangModal);
  };

  useEffect(() => {

   
    


    let isMounted = true;
    if (isMounted) {
      // _______________ show spiner for load screen
      dispatch(LoadingAction(true));

      setPhone('');

      if (Global != undefined) {
        console.log("LoginLogic in line 43 Global >> ", Global);
        const langdata = Global?.global?.languages;
        //_______________ sort object by rank (DESC)
        langdata?.sort((a: { rank: number }, b: { rank: number }) => {
          return b.rank - a.rank;
        });
        console.log("LoginLogic in line 49 langdata >> ", langdata);
        setData(langdata);
      } else {
        GlobalModel((global_setting) => {
          console.log("LoginLogic in line 53 global_setting >> ", global_setting);
          const langdata: language_base[] = global_setting?.global?.languages;
          // _______________ sort object by rank (DESC)
          langdata.sort((a: { rank: number }, b: { rank: number }) => {
            return b.rank - a.rank;
          });
          console.log("LoginLogic in line 59 langdata >> ", langdata);
          setData(langdata);
        }, error => {
          console.error("LoginLogic in line 62 error >> ", error);
        })

      }

      // _______________ hiden spiner after load screen
      dispatch(LoadingAction(false));
    }
    return () => {
      isMounted = false;
    };
  }, []);

  const addingbtn = () => {
    dispatch(TochDesableAction(true));
    dispatch(LoadingAction(true));
    sethdie(!HideAddlangModal);

    if (addlang == data[0].name) {
      setdirection(data[1].direction);
      Language.setLanguage(data[1].name);
      setaddlang(data[1].name);
      dispatch(ListLanguageAction(data[1].name));
      dispatch(LanguageDirectionAction(data[1].direction));
    } else {
      setdirection(data[1].direction);
      Language.setLanguage(data[0].name);
      setaddlang(data[0].name);
      dispatch(ListLanguageAction(data[0].name));
    }

    dispatch(LoadingAction(false));
    dispatch(TochDesableAction(false));
  };

  const onSobmit = () => {
    dispatch(LoadingAction(true));
    dispatch(TochDesableAction(true));
    const mobile = "61-" + Phone;
    console.log("LoginLogic in line 100 mobile  >> ", mobile);
    if (!RegxMobile.au.en.test(mobile)) {
      ToastFunction(Language.error, Language.enter_phone_error, 'error');
    } else {
      LoginModel(mobile, success => {
        navigation.navigate('otp', {
          phone: success.user,
          sms: success.sms_code.toString(),
          loginphone: Phone,
        });
      });
    }
    dispatch(LoadingAction(false));
    dispatch(TochDesableAction(false));
  };

  const btn = async (val: string) => {
    setPhone(val);
  };

  return {
    direction,
    Phone,
    HideAddlangModal,
    sethdie,
    setaddlang,
    onSobmit,
    selectlang,
    addingbtn,
    data,
    addlang,
    KeboardDismis,
    btn,
  };
};
