import { useState, useEffect, useCallback } from 'react';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { Language } from '../../Utils/Language/i18n';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ToastFunction } from '../../Components/Toast/toast';
import { LoadingAction, TochDesableAction, } from '../../Redux/Action/LoadingAction';
import { FavoritesModel } from '../../Model/FavoritesModel/FavoritesModel';
import { FavoritesSetModel } from '../../Model/FavoritesModel/FavoritesModel';
import { favoritesProps } from '../../PropsType/PropsType';
import { useNavigation } from '@react-navigation/native';
import { UserProfileAction } from '../../Redux/Action/UserProfileAction'
import { ProfileModel } from '../../Model/ProfileModel/ProfileModel';

export const ProfilefavoriteLogic = (UserProfileProps: any) => {
  const { lang, dispatch, Apitoken, Userphone } = useRedux();
  const navigation = useNavigation()
  const [data, setdata] = useState<favoritesProps[]>([]);
  const [dataid, setdataid] = useState<string[]>([]);
  const [faveData, setfaveData] = useState<favoritesProps[]>([]);
  const [checkData, setcheckData] = useState<string>('false');
  const [hide, sethide] = useState<boolean>(false);
  console.log("ProfilefavoriteLogic line 23 UserProfileProps.item >> ", UserProfileProps.item);
  const [getfavorite, setgetfavorite] = useState<favoritesProps[]>(UserProfileProps.item.user_interest);

  const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: true,
  };

  useEffect(() => {
    const test = []
    const test2 = []
    for (let index = 0; index < UserProfileProps?.item?.user_interest?.length; index++) {
      test.push(UserProfileProps.item?.user_interest[index].id)
      test2.push(UserProfileProps.item?.user_interest[index])

    }
    console.log("ProfilefavoriteLogic line 39 test >>", test);
    setdataid(test)
    setdata(test2)
  }, [])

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
    FavoritesModel(lang, success => {
      setcheckData("true")
      const finaldata: favoritesProps[] = success.sort((a, b) => (a.rank > b.rank) ? -1 : 1)
      setfaveData(finaldata);
      dispatch(LoadingAction(false));
      dispatch(TochDesableAction(false));

    });

  }, []);

  const SobmitItem = useCallback(
    (value: favoritesProps) => {
      ReactNativeHapticFeedback.trigger('impactMedium', options);
      if (dataid.includes(value.id)) {
        for (let i = 0; i <= dataid.length; i++) {
          if (dataid[i] === value.id) {
            dataid.splice(i, 1);
            setdataid([...dataid]);
            data.splice(i, 1);
            setdata([...data]);
          }
        }
      } else {
        setdataid([...dataid, value.id]);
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
        Language.enter_phone_error,
        'error',
      );
    } else {
      const result: object[] = []
      await data.forEach((element, index) => {
        result.push({ id: element.id, name: element.name })
      })
      FavoritesSetModel(lang, result, Apitoken, Userphone, success => {
        ProfileModel(Apitoken, Userphone, async (profile) => {
          sethide(false)
          dispatch(UserProfileAction(profile))
          navigation.navigate('DrawerTab', { screen: 'home' })
        },
          error => {
            console.error(error);
          });
      });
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
    hide,
    getfavorite,
  };
};
