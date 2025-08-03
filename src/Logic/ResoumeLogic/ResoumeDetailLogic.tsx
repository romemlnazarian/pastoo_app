import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import Share from 'react-native-vector-icons/Ionicons'
import color from '../../Utils/Color'

export const ResoumeDetailLogic = () => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const navigation = useNavigation();
  const [changepage, setchangepage] = useState<string>('information')

  useEffect(() => {
    navigation.setOptions({
      pervious: <Share name='ios-share-social' size={22} color={color.darkGray} />,
      arrowright: true,
      Addtext: Language.details,
      title: false,
      onClick: () => sharebtn(),
    });

  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  const changepagebtn = (item: string) => {
    setchangepage(item)

  }
  const sharebtn = () => {

  }

  return {
    lang,
    changepagebtn,
    changepage
  };
};
