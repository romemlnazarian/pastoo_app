import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { SliderAdsModel } from '../../Model/HomeModel/HomeModel';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { BusinessTabModel } from '../../Model/BusinessModel/BusinessTabModel';
import { businessTabProps, marketTabProps, } from '../../PropsType/PropsType';
import { MarketTabModel } from '../../Model/marketModel/MarketTabModel';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Bell from 'react-native-vector-icons/FontAwesome';
import { GetCreditModel } from '../../Model/CreditModel/GetCreditModel';
import { GetofferAction } from '../../Redux/Action/CreditAction';
import PushNotification from 'react-native-push-notification';
import Socket from '../../Api/Socket';
import { ToastFunction } from '../../Components/Toast/toast';
import { NotificationAction } from '../../Redux/Action/NotificationAction';
import { JobTabModel } from '../../Model/JobModel/JobTabModel';


export const homeLogic = () => {
  const navigation = useNavigation();
  const { Styles } = StyleComponent();
  const { lang, dispatch, Apitoken, Userphone, profile, Notifdata, BusinessCategories, JobCategories, MarketplaceCategories } = useRedux();
  const [SliderData, setSliderData] = useState<string[]>([]);
  const [hide, sethide] = useState<string>('false');
  const [dataTab, setdataTab] = useState<businessTabProps[]>([]);
  const [dataMarketTab, setdataMarketTab] = useState<marketTabProps[]>([]);
  const [dataJobTab, setdataJobTab] = useState<businessTabProps[]>([]);
  const [DataBestPodcast, setDataBestPodcast] = useState<any>();
  const [romel, setromel] = useState<object[]>(Notifdata);


  useEffect(() => {
    navigation.setOptions({
      pervious: (
        <Bell
          name="bell-o"
          size={22}
          color={color.black}
        />
      ),
      // badge: true,
      menu: true,
      title: Language.Home,
      onClick: () => notibtn(),
    });
  }, [lang]);

  const on_notification = async (type: string, data: any) => {
    console.log('on Notification (date) >>> ', data);


    if (type === 'normal') {
    } else if (type === 'push') {
      const createchanell = () => {
        PushNotification.createChannel(
          { channelId: 'test', channelName: 'test-name' },
          e => {
            console.log('notification ====>>>>>', e);
          },
        );
      };
      createchanell();
      PushNotification.localNotification({
        channelId: 'test',
        title: data.data.title,
        message: data.data.summary,
      });
    } else {
      ToastFunction(data.data.title, data.data.summary, 'info');
    }
    return setromel(e => {
      return [...e, data]
    });
  };
  const on_more = (data: any) => {
    console.log('On web socket receive any message >>> ', data);
  };

  const on_chat = (
    type: string,
    date: number,
    title: string,
    summary: string,
    message: string,
  ) => {
    console.log('on Chat (type) >>> ', type);
    console.log('on Chat (date) >>> ', date);
    console.log('on Chat (tile) >>> ', title);
    console.log('on Chat (message) >>> ', message);
  };
  useEffect(() => {
    var baseURL =
      'wss://inyfaamsjb.execute-api.ap-southeast-2.amazonaws.com/tester';
    console.log('ws connection');
    const ws = new Socket(
      Userphone,
      baseURL,
      on_notification,
      on_chat,
      on_more,
    );
    const setconn = ws.set_connection(true);
    const getconn = ws.get_connection();
  }, []);
  useEffect(() => {
    dispatch(NotificationAction(romel));
    console.log('notifdata', Notifdata)
  }, [romel])

  useEffect(() => {

    dispatch(LoadingAction(true));

    console.log('HomeLogic in line 116 AWS user token data >> ', Userphone, Apitoken);
    console.log("HomeLogic line 125 profile >> ", profile);


    GetCreditModel(lang, Apitoken, Userphone, credit => {
      console.log("HomeLogic line 125 credit >> ", credit);
      dispatch(GetofferAction(credit));
    });

    SliderAdsModel(lang, Apitoken, Userphone, success => {
      setSliderData(success);
      sethide('true');
    });


    console.log("HomeLogic line 125 BusinessCategories >> ", BusinessCategories);
    if (BusinessCategories == undefined) {
      BusinessTabModel(lang, Apitoken, Userphone, Business_Categories => {
        console.log('HomeLogic line 131 BusinessTabModel >> ', Business_Categories);
        setdataTab(Business_Categories);
      }, error => {
        console.error(error);
      });
    } else {
      setdataTab(BusinessCategories);
    }

    console.log("HomeLogic line 125 JobCategories >> ", JobCategories);
    if (JobCategories == undefined) {
      JobTabModel(lang, Apitoken, Userphone, Job_Categories => {
        console.log('HomeLogic line 135 JobTabModel >> ', Job_Categories);
        setdataJobTab(Job_Categories);
      }, error => {
        console.error(error);
      });
    } else {
      setdataJobTab(JobCategories);
    }

    console.log("HomeLogic line 125 MarketplaceCategories >> ", MarketplaceCategories);
    if (MarketplaceCategories == undefined) {
      MarketTabModel(lang, Apitoken, Userphone, Marketplace_Categories => {
        console.log('HomeLogic line 135 MarketTabModel >> ', Marketplace_Categories);
        setdataMarketTab(Marketplace_Categories);
      }, error => {
        console.error(error);
      });
    } else {
      setdataMarketTab(MarketplaceCategories);
    }

    dispatch(LoadingAction(false));
  }, [lang, Apitoken]);

  const notibtn = () => {
    // TODO: notification screen 
    // navigation.navigate('notification');
  };

  return {
    lang,
    SliderData,
    hide,
    dataTab,
    navigation,
    dataMarketTab,
    dataJobTab,
    Styles,
    DataBestPodcast,
    romel,
    Notifdata
  };
};
