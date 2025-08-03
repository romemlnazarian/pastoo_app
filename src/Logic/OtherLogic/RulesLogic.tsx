import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';

export const RulesLogic = () => {
  const { lang, Rules } = useRedux();
  const navigation = useNavigation();
  const [swichval, setswichval] = useState<boolean>(false);

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.rules,
    });
  }, [lang]);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  return {
    lang,
    Rules
  };
};
