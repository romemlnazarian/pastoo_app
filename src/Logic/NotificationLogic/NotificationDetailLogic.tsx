import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';

var moment = require('moment-jalaali');

export const NotificationDetailLogic = (route: any) => {
  const { lang, Notifdata } = useRedux()
  const navigation = useNavigation();
  const item = route?.route?.params?.item
  const dateEnglish = moment(item.date).format('DD/MM/YYYY');

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.notification,
      title: false
    });
  }, []);


  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.navigate('notification')
    return true;
  }

  return {
    lang,
    Notifdata,
    item,
    dateEnglish
  };
};
