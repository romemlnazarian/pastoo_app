import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { BusinessFilterModel } from '../../Model/BusinessModel/BusinessFilterModel';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { businessTabProps } from '../../PropsType/PropsType';
import { ListCityModel, } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { cityProps } from '../../PropsType/PropsType';
import { ToastFunction } from '../../Components/Toast/toast';
import { StyleComponent } from '../../Utils/Styles';
import Toast from 'react-native-toast-message';

export const BusinessFilterLogic = (route: any) => {
  const { Styles } = StyleComponent()
  const { Direction, lang, AccessKey, SecretKey, SessionToken, statedata, agedata, dispatch, } = useRedux();
  const [dataTab, setdataTab] = useState<businessTabProps[]>(
    route?.route?.params?.category,
  );
  const navigation = useNavigation();
  const [SliderNumber, setSliderNumber] = useState<number | string>('0')
  const [country, setcountry] = useState<string>('');
  const [city, setcity] = useState<string>('');
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [hidecity, sethidecity] = useState<boolean>(false);
  const [Category, setCategory] = useState<string>('');
  const [Rank, setRank] = useState<number>(0);
  console.log("BusinessFilterLogic >> ");
  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  const Cancel = () => {
    navigation.goBack()
  }
  const selectCountry = (val: string) => {
    dispatch(LoadingAction(true));
    setcountry(val);
    ListCityModel(lang, val, success => {
      setDatacity(success);
      dispatch(LoadingAction(false));
      sethidecity(true);
    });
  };

  const onSobmit = () => {
    dispatch(LoadingAction(true));
    if (Category == '' && country == '' && Rank == 0) {
      dispatch(LoadingAction(false));
      Toast.show({
        text1: Language.error,
        text2: Language.field,
        type: 'error',
      });
    } else {
      BusinessFilterModel(
        AccessKey,
        SecretKey,
        SessionToken,
        Category,
        country,
        city,
        Math.ceil(Rank),
        Math.ceil(Rank + 0.99),
        -1,
        -1,
        success => {
          dispatch(LoadingAction(false));
          if (success == null) {
            ToastFunction(
              Language.error,
              Language.no_business,
              'error',
            );
          } else {
            navigation.navigate('business', { dataitembusiness: success })
          }
        }, error => {
          console.error(error);
          
        })
    }
  }

  return {
    Direction,
    lang,
    setSliderNumber,
    SliderNumber,
    onSobmit,
    cityData,
    statedata,
    agedata,
    dataTab,
    selectCountry,
    setcity,
    hidecity,
    setCategory,
    setRank,
    Styles,
    Cancel,
  };
};
