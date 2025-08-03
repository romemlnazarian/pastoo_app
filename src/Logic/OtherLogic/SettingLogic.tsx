import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';
import { LanguageDirectionAction, ListLanguageAction } from '../../Redux/Action/AuthAction';

export const SettingLogic = (props: any) => {
  const { lang, Apitoken, Userphone, dispatch } = useRedux();
  const navigation = useNavigation();
  const [swichval, setswichval] = useState<boolean>(false);

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.setting,
    });
  }, [lang]);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const swichbtn = async (val: boolean) => {
    if (lang == 'en') {
      Language.setLanguage('fa');
      dispatch(ListLanguageAction('fa'));
      dispatch(LanguageDirectionAction("right"));
      navigation.navigate('DrawerTab', { screen: 'home' })
      // RNRestart.Restart();

    } else {
      Language.setLanguage('en');
      dispatch(ListLanguageAction('en'));
      dispatch(LanguageDirectionAction("left"));
      navigation.navigate('DrawerTab', { screen: 'home' })
      // RNRestart.Restart();
    }
  };

  return {
    lang,
    swichval,
    swichbtn,
  };
};
