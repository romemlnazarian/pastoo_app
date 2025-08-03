import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { sotioalinput } from '../../PropsType/PropsType';

export const BusinessFurtherInformationLogic = (route: any) => {
  const { Direction, lang, backHandle, dispatch } = useRedux();
  const navigation = useNavigation();
  const itemdata = route?.route?.params?.item
  const image = route?.route?.params?.image
  const logo = route?.route?.params?.logo
  const adsitem = route?.route?.params?.adsitem

  const { Styles } = StyleComponent();
  const [sotial, setsotial] = useState<sotioalinput>({
    email: adsitem?.email == undefined ? '' : adsitem?.email,
    site: adsitem?.website == undefined ? '' : adsitem?.website,
    linkdin: adsitem?.linkedin == undefined ? '' : adsitem?.linkedin,
    instagram: adsitem?.instagram == undefined ? '' : adsitem?.instagram,
    telegram: adsitem?.telegram == undefined ? '' : adsitem?.telegram,
  });

  useBackHandler(onBackPress);
  
  function onBackPress() {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  }

  const inputbtn = (key: string, value: any) => {
    setsotial((e: any) => {
      return { ...e, [key]: value };
    });
  };

  const sobmit = () => {
    navigation.navigate('businessconfirm', { item: itemdata, image: image, sotial: sotial, logo: logo })
  }

  return {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    sobmit,
    inputbtn,
    sotial
  };
};
