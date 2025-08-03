import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import Toast from 'react-native-toast-message';
import { ListStateModel, ListCityModel, MobileRegisterModel, } from '../../Model/AuthModel/RegisterModel';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { refralcodeModel } from '../../Model/AuthModel/RegisterModel';

export const RegisterLogic = (route: any) => {

  const { Apitoken, Userphone, lang, Global, Country, Direction, dispatch } = useRedux();

  const navigation = useNavigation();
  const [exit, setexit] = useState<boolean>(false);
  const [disable, setdisable] = useState<boolean>(false);

  //___________________ data from server
  const [ageData, setageData] = useState<ageProps[]>([]);
  const [stateData, setStateData] = useState<stateProps[]>([]);
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [city, setcity] = useState<string>('');
  const [ageValue, setageValue] = useState<any>('');
  const [stateValue, setstateValue] = useState<any>('');
  const [cityValue, setcityValue] = useState<any>('');
  const [giftcode, setgiftcode] = useState<string>('');
  const [CountryName, setCountryName] = useState<string>('');

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.navigate('Login', { screen: 'Login' });
    return true;
  }
  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      badge: false,
      Addtext: Language.register,
      costumeBack: backHandler,
    });
  }, []);

  const backHandler = () => {
    navigation.navigate('Login', { screen: 'Login' });
  };

  useEffect(() => {
    let isMounted = true;
    if (isMounted) {
      dispatch(LoadingAction(true));
      setdisable(true);

      console.log("RegisterLogic in line 58 Direction >> ", Direction);
      console.log("RegisterLogic in line 58 Country >> ", Country);
      setCountryName(Country); 
      ListStateModel(lang, '', Country, state => {

        console.log("RegisterLogic in line 58 state >> ", state);
        state.sort((a: { rank: number }, b: { rank: number }) => {
          return b.rank - a.rank;
        });
        console.log("RegisterLogic in line 62 state >> ", state);
        setStateData(state);
      });
      const ageGroup = Global.const.age_groups;
      console.log("RegisterLogic in line 66 ageGroup >> ", ageGroup)
      ageGroup.sort((a: { rank: number }, b: { rank: number }) => {
        return b.rank - a.rank;
      });
      console.log("RegisterLogic in line 70 ageGroup >> ", ageGroup)
      setageData(ageGroup);

      dispatch(LoadingAction(false));
      setdisable(false);
    }
    return () => {
      isMounted = false;
    };
  }, []);



  const selectCity = (val: string) => {
    dispatch(LoadingAction(true));

    setstateValue(val);
    setcityValue("");
    console.log("RegisterLogic in line 91 cityValue >> ", cityValue);
    ListCityModel(lang, val, city => {
      console.log("RegisterLogic in line 91 city >> ", city);
      if (city.length > 0) {
        city.sort((a: { rank: number }, b: { rank: number }) => {
          return b.rank - a.rank;
        });
        setDatacity(city);
      }

    });
    dispatch(LoadingAction(false));
  };

  const onSobmit = () => {
    dispatch(LoadingAction(true));

    console.log("RegisterLogic in line 91 ageValue >> ", ageValue);
    console.log("RegisterLogic in line 91 stateValue >> ", stateValue);
    console.log("RegisterLogic in line 91 cityValue >> ", cityValue);

    if (ageValue == '' || ageValue == null || ageValue == undefined) {
      dispatch(LoadingAction(false));
      Toast.show({
        text1: Language.error,
        text2: Language.select_age_group,
        type: 'error',
      });
      return;
    }
    if (stateValue == '' || stateValue == null || stateValue == undefined) {
      dispatch(LoadingAction(false));
      Toast.show({
        text1: Language.error,
        text2: Language.select_state,
        type: 'error',
      });
      return;
    }
    if (cityValue == '' || cityValue == null || cityValue == undefined) {
      dispatch(LoadingAction(false));
      Toast.show({
        text1: Language.error,
        text2: Language.select_city,
        type: 'error',
      });
      return;
    }
    

    refralcodeModel(
      giftcode,
      Apitoken,
      Userphone,
      success => {
        console.log("RegisterLogic in line 143 Country >> ", CountryName);
        MobileRegisterModel(
          lang,
          ageValue,
          CountryName,
          stateValue,
          cityValue,
          giftcode,
          Apitoken,
          Userphone,
          success => {
            dispatch(LoadingAction(false));

            navigation.navigate('fave', { screen: 'favorites' });
          },
        );
      },
      (error: any) => {
        dispatch(LoadingAction(false));
        console.error("RegisterLogic in line 91 ageValue >> ", error);
        switch (error.Message.toLowerCase().trim()) {
          case "forbidden":
            navigation.navigate('Login', { screen: 'Login' });
            break;
          case "opse! the referral not found.":
            Toast.show({ text1: Language.error, text2: Language.referral_not_found, type: 'error' });
            break;
          default:
            Toast.show({ text1: Language.error, text2: error.Message, type: 'error' });
            break;
        }

      },
    );

    dispatch(LoadingAction(false));
  };

  return {
    Direction,
    lang,
    exit,
    ageData,
    stateData,
    disable,
    cityData,
    city,
    onSobmit,
    setexit,
    selectCity,
    setcity,
    setgiftcode,
    ageValue,
    setageValue,
    stateValue,
    setcityValue,
    cityValue,
  };
};
