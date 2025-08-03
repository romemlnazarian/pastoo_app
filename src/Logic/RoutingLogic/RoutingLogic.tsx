import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';

export const RoutingLogic = (route: any) => {
  const { lang } = useRedux()
  const navigation = useNavigation();
  const item = route?.route?.params.item


  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      badge: false,
      Addtext: Language.routing,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  return {
    lang,
    item
  };
};
