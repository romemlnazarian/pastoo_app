import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { CreditHistoryProps } from '../../PropsType/PropsType';
import { CreditHistoryModel } from '../../Model/CreditModel/CreditHistoryModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';

export const CreditHistoryLogic = () => {
  const navigation = useNavigation();
  const { lang, Apitoken, Userphone, dispatch } = useRedux();
  const [item, setitem] = useState<CreditHistoryProps[]>()

  useEffect(() => {
    dispatch(LoadingAction(true))
    CreditHistoryModel(Apitoken, Userphone, (success) => {
      setitem(success)
      dispatch(LoadingAction(false))
    })
  }, [])

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
  }

  return {
    lang,
    item
  };
};
