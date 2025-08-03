import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import Icon from 'react-native-vector-icons/AntDesign';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { cityProps } from '../../PropsType/PropsType';
import { ListCityModel } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { MarketFilterModel } from '../../Model/marketModel/MarketFilterModel';
import { ToastFunction } from '../../Components/Toast/toast';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';

export const MarketFilterLogic = () => {
  const { Styles } = StyleComponent()
  const { lang, AccessKey, SecretKey, SessionToken, statedata, dispatch } = useRedux();
  const navigation = useNavigation();
  const [SliderNumber, setSliderNumber] = useState<number>(0);
  const [country, setcountry] = useState<string>('');
  const [city, setcity] = useState<string>('');
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [hidecity, sethidecity] = useState<boolean>(false);
  const [price, setprice] = useState<number>(0);
  const [val, setval] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: false,
      pervious: <Icon name="close" size={26} color={color.black} />,
      onClick: () => Cancel(),
      badge: false,
      Addtext: Language.filter,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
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

  const Cancel = () => {
    navigation.goBack();
  };

  const onSobmit = () => {
    dispatch(LoadingAction(true));
    MarketFilterModel(
      AccessKey,
      SecretKey,
      SessionToken,
      val == false ? 1 : 0,
      val == false ? price : 0,
      val,
      statedata[1],
      country,
      city,
      0,
      0,
      0,
      0,
      success => {
        if (success == null) {
          ToastFunction(
            Language.error,
            Language.no_ads,
            'error',
          );
        } else {
          navigation.navigate('market', { dataitemMarket: success });
        }
      },
      error => {
        console.error(error);
      },
    );
    dispatch(LoadingAction(false));
  };

  return {
    lang,
    setSliderNumber,
    SliderNumber,
    onSobmit,
    statedata,
    selectCountry,
    setcity,
    cityData,
    hidecity,
    setprice,
    setval,
    val,
    Styles,
    price
  };
};
