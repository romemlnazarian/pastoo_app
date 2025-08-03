import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { GetofferProps } from '../../PropsType/PropsType';

export const CreditAwardsLogic = (props: any) => {
  const navigation = useNavigation();
  const { Direction, lang } = useRedux();
  const [dataDetail, setdataDetail] = useState<object>();
  const [hide, sethide] = useState<boolean>(false);
  const [item, setitem] = useState<GetofferProps[]>(props.item)

  useBackHandler(onBackPress);
  async function onBackPress() {
    if (hide == true) {
      sethide(false);
      return;
    } else {
      navigation.goBack();
      return true;
    }
  }

  const onSobmit = (item: any) => {
    setdataDetail(item);
    sethide(true);
  };
  const sobmitCode = (item: any) => {
    navigation.navigate('other', {
      screen: 'routingcomponent',
      params: { item: item },
    });
  };

  return {
    Direction,
    lang,
    onSobmit,
    dataDetail,
    hide,
    sobmitCode,
    item,
  };
};
