import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';

export const BusinessInformationLogic = (route: any) => {
  const { Direction, lang } = useRedux();
  const navigation = useNavigation();
  const item = route?.route?.params.information;

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  return {
    Direction,
    lang,
    item,
  };
};
