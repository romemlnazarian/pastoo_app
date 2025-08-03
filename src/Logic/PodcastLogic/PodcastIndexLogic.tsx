import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { PodCastRenderProps } from '../../Components/RenderComponent/PodCastRender/PodCastRenderProps';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { PodcastGetListModel } from '../../Model/PodcastModel/PodcastGetListModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { Route } from '../../Api/Route';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';

export const PodcastIndexLogic = (route: any) => {
  const { lang, dispatch } = useRedux();
  const bestpodcast = route?.route?.params.DataBestPodcast;
  const PodcastToken = 'f86f7b3495e24a0091c9d9b05096663c';
  const navigation = useNavigation();
  const [Data, setData] = useState<any>();
  const [countPage, setcountPage] = useState<number>(0);
  const [active, setactive] = useState<boolean>(false);
  const [text, setText] = useState<string>('');
  const [hide, sethide] = useState<boolean>(false);
  const [scroll, setscroll] = useState<number>();
  const [withinput, setwithinput] = useState<string>('100%');
  const [b, setb] = useState<any>();
  const [refreshin, setrefreshin] = useState<boolean>(false);
  const [doaction, setdo_action] = useState<boolean>(false);
  const [Data2, setData2] = useState<any>();

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      // pervious: <Icon name="filter" size={26} />,
      Addtext: Language.podcastlist,
      // onClick:()=>filter(),
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  useEffect(() => {
    console.log('firstarray');
    dispatch(LoadingAction(true));
    PodcastGetListModel(
      Route.best_podcast,
      PodcastToken,
      `page=${0}`,
      result => {
        setData(result.podcasts);
        dispatch(LoadingAction(false));
      },
    );
  }, []);

  const sobmitTab = (item: PodCastRenderProps) => {
    // navigation.navigate('podcastdetail', {podcastItem: item});
    navigation.navigate('podcastepisode', {
      podcastepisodeItem: item,
      token: PodcastToken,
    });
  };

  const refreshpodcastlist = async () => {
    // console.log('salam')
    if (Data.length < 5) {
      setrefreshin(false);
    } else {
      console.log('do_action', doaction);
      if (doaction == false) {
        setactive(true);
        // console.log('salam')
        setrefreshin(true);
        await setcountPage(countPage + 1);
        const finaldata: any = [];
        const finaldata2: any = [];
        await PodcastGetListModel(
          Route.best_podcast,
          PodcastToken,
          `page=${countPage == 0 ? 10 : countPage}`,
          result => {
            console.log('result===>', result.podcasts);
            // setData(result.podcasts);
            for (let i = 0; i < Data.length; i++) {
              finaldata.push(Data[i]);
            }

            for (let i = 0; i < result.podcasts.length; i++) {
              finaldata.push(result.podcasts[i]);
            }

            for (let i = 0; i < 10; i++) {
              finaldata2.push(finaldata[i]);
            }

            if (finaldata.length >= 40) {
              // setData2([...finaldata.length <= 10])
              finaldata.splice(0, 10);
            }
            console.log('finaldata', finaldata);
            setactive(false);
            const uniqe = [...new Set(finaldata)];
            setData(uniqe);
            setData2(finaldata2)
            // setdo_action(false)
          },
        );
      }
    }
  };

  const ScrollToTop = () => {
    console.log('salam')
  }

  const inputbtn = (val: string) => {
    if (val.length > 0) {
      setwithinput('85%');
      setText(val);
      sethide(true);
    } else {
      setText('');
      setwithinput('100%');
      sethide(false);
    }
  };
  const searchbtn = async () => {
    setText('');
    sethide(false);
    setwithinput('100%');
    setData('');
    dispatch(LoadingAction(true));
    PodcastGetListModel(Route.search_podcast, PodcastToken, `q=all`, result => {
      setData(result.results);
      dispatch(LoadingAction(false));
    });
  };

  return {
    lang,
    sobmitTab,
    PodcastToken,
    Data,
    refreshpodcastlist,
    active,
    setText,
    bestpodcast,
    withinput,
    hide,
    searchbtn,
    inputbtn,
    text,
    KeboardDismis,
    b,
    scroll,
    refreshin,
    doaction,
    setdo_action,
    ScrollToTop,
    Data2,
  };
};
