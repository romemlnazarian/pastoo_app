import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
export const CreditIndex = () => {
  const { Direction, lang, Getoffer } = useRedux()
  const navigation = useNavigation();
  const [changepage, setchangepage] = useState<string>('awards')

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.my_credit,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const changepagebtn = (item: string) => {
    setchangepage(item)

  }

  return {
    Direction,
    lang,
    changepagebtn,
    changepage,
    Getoffer
  };
};
