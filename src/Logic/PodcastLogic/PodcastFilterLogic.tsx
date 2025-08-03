import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { PodCastRenderProps } from '../../Components/RenderComponent/PodCastRender/PodCastRenderProps';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { StyleComponent } from '../../Utils/Styles';


export const PodcastFilterLogic = () => {
  const { lang } = useRedux();
  const navigation = useNavigation();
  const { Styles } = StyleComponent()
  const [hidecategory, sethidecategory] = useState<boolean>(false)
  const [hidecategorylang, sethidecategorylang] = useState<boolean>(false)
  const [idcategory, setidcategory] = useState<number>()

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.podcastlist,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const sobmitTab = (item: PodCastRenderProps) => {
    navigation.navigate('podcastdetail', { podcastItem: item });
  };
  const btncategory = (item: number) => {
    setidcategory(item)
  };

  return {
    lang,
    sobmitTab,
    Styles,
    sethidecategory,
    sethidecategorylang,
    hidecategory,
    hidecategorylang,
    btncategory,
    idcategory,
  };
};
