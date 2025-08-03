import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { PodcastGetListModel } from '../../Model/PodcastModel/PodcastGetListModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { Route } from '../../Api/Route';
import { StyleComponent } from '../../Utils/Styles';

export const PodcastEpisodeLogic = (route: any) => {
  const { lang, dispatch } = useRedux();
  const { Styles, Height } = StyleComponent();

  const item = route?.route?.params.podcastepisodeItem;
  const podcastToken = route?.route?.params.token;
  const navigation = useNavigation();
  const [Data, setData] = useState<any>();
  const [changepage, setchangepage] = useState<string>('episode');
  const [Color, setColor] = useState<string>('white');

  useEffect(() => {
    dispatch(LoadingAction(true));
    PodcastGetListModel(
      Route.search_podcast,
      podcastToken,
      `q=${item.title}`,
      result => {
        setData(result);
        console.log('Podcast Episode Logic in line 32 result >>> ', result);
        dispatch(LoadingAction(false));
      },
    );
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const sobmit = (item: any) => {
    navigation.navigate('podcastdetail', { podcastItem: item });
  };

  const changepagebtn = (item: string) => {
    setchangepage(item);
  };

  const share = () => {
    console.log(1);
  };

  const faveorite = () => { };

  return {
    lang,
    sobmit,
    item,
    changepagebtn,
    changepage,
    Styles,
    Height,
    Color,
    share,
    faveorite,
    Data,
  };
};
