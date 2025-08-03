import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';

export const FilterPublicLogic = (route: any) => {
  const { lang, Apitoken, Userphone } = useRedux();
  const item = route?.route?.params?.publicitem
  const navigation = useNavigation();
  const [selectedValue, setSelectedValue] = useState<any>('');

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.filter,
    });
  }, []);

  function onSubmit(el) {
    setSelectedValue(el);
  }

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const Sobmit = () => {
    navigation.navigate('movieindex', { screen: 'movieindex' })
  }
  return {
    lang,
    item,
    onSubmit,
    selectedValue,
    Sobmit
  };
};
