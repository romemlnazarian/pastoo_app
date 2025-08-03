import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';
import { CiticsModel } from '../../Model/OtherModel/CiticsModel';
import { ToastFunction } from '../../Components/Toast/toast';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction'

export const CiticsLogic = () => {
  const { lang, Apitoken, Userphone, dispatch } = useRedux();
  const navigation = useNavigation();
  const [Text, setText] = useState<string>('')
  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.citics,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const Sobmit = () => {
    if (Text == '') {
      ToastFunction(
        Language.error,
        Language.enter_text,
        'error',
      );
    } else {
      dispatch(LoadingAction(true))
      CiticsModel(Text, Apitoken, Userphone, (success) => {
        dispatch(LoadingAction(false))
        ToastFunction(
          Language.success,
          '',
          'success',
        );
        navigation.navigate('home', { screen: 'home' })
      })
    }

  }

  return {
    lang,
    Sobmit,
    KeboardDismis,
    setText
  };
};
