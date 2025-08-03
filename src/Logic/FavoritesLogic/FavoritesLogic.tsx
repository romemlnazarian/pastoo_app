import { useState, useEffect, useCallback } from 'react';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { Language } from '../../Utils/Language/i18n';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ToastFunction } from '../../Components/Toast/toast';
import { LoadingAction, TochDesableAction, } from '../../Redux/Action/LoadingAction';
import { LoginAction } from '../../Redux/Action/AuthAction';
import { FavoritesModel } from '../../Model/FavoritesModel/FavoritesModel';
import { FavoritesSetModel } from '../../Model/FavoritesModel/FavoritesModel';
import { favoritesProps } from '../../PropsType/PropsType';
import { useNavigation } from '@react-navigation/native';

export const FavoritesLogic = () => {
  const { lang, dispatch, Apitoken, Userphone } = useRedux();
  const navigation = useNavigation()
  const [data, setdata] = useState<favoritesProps[]>([]);
  const [dataid, setdataid] = useState<string[]>([]);
  const [faveData, setfaveData] = useState<favoritesProps[]>([]);
  const [checkData, setcheckData] = useState<string>('false');
  const [hide, sethide] = useState<boolean>(false);

  const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: true,
  };

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: '',
    });
  }, []);


  useEffect(() => {
    dispatch(LoadingAction(true));
    dispatch(TochDesableAction(true));
    FavoritesModel(lang,interest_list => {
      setcheckData("true")

      interest_list.sort((a: { rank: number }, b: { rank: number }) => {
        return b.rank - a.rank;
      });
      setfaveData(interest_list);

    });

    dispatch(LoadingAction(false));
    dispatch(TochDesableAction(false));
  }, []);

  const SobmitItem = useCallback(
    (value: favoritesProps) => {
      ReactNativeHapticFeedback.trigger('impactMedium', options);
      console.log("FavoritesLogic in line 66 value >> ", value);
      console.log("FavoritesLogic in line 57 dataid >> ", dataid);
      if (dataid.includes(value.id)) {
        for (let i = 0; i <= dataid.length; i++) {
          if (dataid[i] === value.id) {
            dataid.splice(i, 1);
            console.log("FavoritesLogic in line 61 dataid >> ", dataid);
            console.log("FavoritesLogic in line 63 value >> ", value);

            setdataid([...dataid]);
          }
        }
      } else {
        setdataid([...dataid, value.id]);
        console.log("FavoritesLogic in line 70 dataid >> ", dataid);
        console.log("FavoritesLogic in line 71 value >> ", value);

      }
      if (data.includes(value)) {
        for (let i = 0; i <= data.length; i++) {
          if (data[i] === value) {
            data.splice(i, 1);
          }
        }
      } else {
        setdata([...data, value]);
      }
    },
    [dataid],
  );

  const sobmitbtn = async () => {
    sethide(true)
    dispatch(LoadingAction(true))
    if (data.length == 0) {
      sethide(false)
      dispatch(LoadingAction(false))
      ToastFunction(
        Language.error,
        Language.enter_interest_error,
        'error',
      );
    } else {
      const result: object[] = []
      await data.forEach((element, index) => {
        result.push({ id: element.id, name: element.name })
      })
      FavoritesSetModel(lang, result, Apitoken, Userphone, success => {
        sethide(false)
        dispatch(LoginAction(true))
        dispatch(LoadingAction(false))
        navigation.navigate('DrawerTab', { screen: 'home' })
      })

    }
  };

  return {
    lang,
    data,
    dataid,
    faveData,
    setdata,
    SobmitItem,
    sobmitbtn,
    setdataid,
    checkData,
    hide
  };
};
