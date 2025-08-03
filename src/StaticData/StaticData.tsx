import React, { FC, useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Linking } from 'react-native';
import { Language } from '../Utils/Language/i18n';
import color from '../Utils/Color';
import Icon from 'react-native-vector-icons/FontAwesome';
import Business from 'react-native-vector-icons/FontAwesome5';
import Ionic from 'react-native-vector-icons/Ionicons';
import Exit from 'react-native-vector-icons/MaterialIcons';
import Critics from 'react-native-vector-icons/MaterialCommunityIcons';
import { HomeObj } from '../PropsType/PropsType';
import {
  businessTabProps,
  marketTabProps,
  GetprofileProps,
} from '../PropsType/PropsType';
import Busines from '../assets/SVG/Busines.svg';
import Job from '../assets/SVG/job.svg';
import Myads from '../assets/SVG/myads.svg';
import Market from '../assets/SVG/market.svg';
import Bookmark from '../assets/SVG/bookmark.svg';
import Chat from '../assets/SVG/chat.svg';
import CV from '../assets/SVG/CV.svg';
import Favorites from '../assets/SVG/favorites.svg';
import Video from '../assets/SVG/video.svg';
import Podcast from '../assets/SVG/podcast.svg';
import Livescore from '../assets/SVG/livescore.svg';
import { useRedux } from '../Redux/useRedux/useRedux';
import { LogOutAction } from '../Redux/Action/AuthAction';
import { VisibleModalAction } from '../Redux/Action/OtherAction';

export interface drawerobj {
  id: string;
  title: string;
  icon: any;
  route: () => void;
}

export interface ordermodal {
  id: string;
  fa_title: string;
  en_title: string;
}
export interface gender {
  id: number;
  name: string;
  en_title: string;
}

export interface social {
  id: string;
  img: number;
  route: () => void;
}

export const DrawerScreen = () => {
  const { dispatch } = useRedux();

  const [logout, setlogout] = useState<boolean>(false);

  const logoutAccount = useCallback(() => {
    setlogout(false);
    dispatch(LogOutAction());
    navigation.navigate('Login', { screen: 'Login' });
  }, []);

  const Noexitapp = useCallback(() => {
    setlogout(false);
  }, []);

  const navigation = useNavigation();

  const Drawerdata: drawerobj[] = [
    {
      id: '3',
      title: Language.citics,
      icon: <Critics name="pencil-circle" size={22} color={color.purple} />,
      route: () => {
        navigation.navigate('other', { screen: 'citics' });
      },
    },
    {
      id: '4',
      title: Language.aboutus,
      icon: (
        <Ionic name="ios-information-circle" size={24} color={color.purple} />
      ),
      route: () => {
        dispatch(VisibleModalAction(true, 2));
      },
    },
    // {
    //   id: '5',
    //   title: 'تماس با ما',
    //   Entitle: 'About Us',
    //   icon: <Icon name="phone" size={18} color={color.purple} />,
    //   route: () => {
    //     Linking.openURL('https://www.google.com/')
    //   },
    // },
    {
      id: '5',
      title: Language.rules,
      icon: <Icon name="file-text" size={18} color={color.purple} />,
      route: () => {
        dispatch(VisibleModalAction(true, 1));
      },
    },
    {
      id: '6',
      title: Language.setting,
      icon: <Ionic name="settings" size={22} color={color.purple} />,
      route: () => {
        navigation.navigate('other', { screen: 'setting' });
      },
    },
    {
      id: '7',
      title: Language.exit,
      icon: <Exit name="exit-to-app" size={22} color={color.purple} />,
      route: () => {
        setlogout(true);
      },
    },
  ];
  return {
    Drawerdata,
    logout,
    setlogout,
    logoutAccount,
    Noexitapp,
  };
};

export const homeflatlist = (
  item: businessTabProps[],
  itemmarket: marketTabProps[],
  itemjob: businessTabProps[],
  DataBestPodcast: string,
) => {
  const navigation = useNavigation();
  const homefirstscroll: HomeObj[] = [
    {
      id: '1',
      img: <Busines />,
      title: Language.business,
      route: () => {
        navigation.navigate('business', {
          screen: 'business',
          params: { item: item },
        });
      },
    },

    {
      id: '2',
      img: <Market />,
      title: Language.market,
      route: () => {
        navigation.navigate('market', {
          screen: 'market',
          params: { item: itemmarket },
        });
      },
    },
    {
      id: '3',
      img: <Job />,
      title: Language.findjob,
      route: () => {
        navigation.navigate('findjob', {
          screen: 'findjob',
          params: { item: itemjob },
        });
      },
    },
    // {
    //   id: '4',
    //   img: <CV />,
    //   title: Language.cv,
    //   route: () => {
    //     // navigation.navigate('resoume', {screen: 'resoume'});
    //   },
    // },
  ];
  const homeSecendscroll: HomeObj[] = [
    {
      id: '1',
      img: <Myads />,
      title: Language.myadv,
      route: () => {
        navigation.navigate('myads', { screen: 'myads', params: { item: item, jobcategory: itemjob } });
      },
    },
    {
      id: '2',
      img: <Favorites />,
      title: Language.favorite,
      route: () => {
        navigation.navigate('favoriteslist', { screen: 'favoriteslist' });
      },
    },
    // {
    //   id: '3',
    //   img: <Bookmark />,
    //   title: Language.adv,
    //   route: () => {
    //     navigation.navigate('ads', {screen: 'adsindex'});
    //   },
    // },
    // {
    //   id: '3',
    //   img: <Chat />,
    //   title: Language.chat,
    //   route: () => {
    //     // navigation.navigate('chat', {screen: 'chat'});
    //   },
    // },
  ];

  const videopodcastitem: HomeObj[] = [
    {
      id: '1',
      img: <Video />,
      title: Language.movie,
      route: () => {
        navigation.navigate('movie', {
          screen: 'movielist',
        });
      },
    },
    {
      id: '2',
      img: <Livescore />,
      title: Language.livescore,
      route: () => {
        navigation.navigate('movie', {
          screen: 'livescore',
        });
      },
    },
    // {
    //   id: '3',
    //   img: <Podcast />,
    //   title: Language.podcast,
    //   route: () => {
    //     navigation.navigate('podcastindex', {
    //       screen: 'podcastindex',
    //       params: { DataBestPodcast: DataBestPodcast },
    //     });
    //   },
    // },
  ];

  return {
    homefirstscroll,
    homeSecendscroll,
    videopodcastitem,
  };
};

export const OrderModalData: ordermodal[] = [
  { id: '1', fa_title: 'جدیترین ها', en_title: 'Newest' },
  { id: '2', fa_title: 'قدیمی ترین ها', en_title: 'Oldest' },
];

export const pickerData = () => {
  const genderstaticdata = [
    { id: 1, name: Language.men, label: Language.men },
    { id: 2, name: Language.women, label: Language.women },
  ];

  const salerydata = [
    { rank: 5, name: Language.hourly, label: Language.hourly },
    { rank: 4, name: Language.daily, label: Language.daily },
    { rank: 3, name: Language.weekly, label: Language.weekly },
    { rank: 2, name: Language.monthly, label: Language.monthly },
    { rank: 1, name: Language.yearly, label: Language.yearly },
  ];

  // const starting_time = [
  //   {id: 1, name: '1 am', label: '1 am'},
  //   {id: 2, name: '2 am', label: '2 am'},
  //   {id: 3, name: '3 am', label: '3 am'},
  //   {id: 4, name: '4 am', label: '4 am'},
  //   {id: 5, name: '5 am', label: '5 am'},
  //   {id: 6, name: '6 am', label: '6 am'},
  //   {id: 7, name: '7 am', label: '7 am'},
  //   {id: 8, name: '8 am', label: '8 am'},
  //   {id: 9, name: '9 am', label: '9 am'},
  //   {id: 10, name: '10 am', label: '10 am'},
  //   {id: 11, name: '11 am', label: '11 am'},
  //   {id: 12, name: '12 am', label: '12 am'},
  //   {id: 13, name: '1 pm', label: '1 pm'},
  //   {id: 14, name: '2 pm', label: '2 pm'},
  //   {id: 15, name: '3 pm', label: '3 pm'},
  //   {id: 16, name: '4 pm', label: '4 pm'},
  //   {id: 17, name: '5 pm', label: '5 pm'},
  //   {id: 18, name: '6 pm', label: '6 pm'},
  //   {id: 19, name: '7 pm', label: '7 pm'},
  //   {id: 20, name: '8 pm', label: '8 pm'},
  //   {id: 21, name: '9 pm', label: '9 pm'},
  //   {id: 22, name: '10 pm', label: '10 pm'},
  //   {id: 23, name: '11 pm', label: '11 pm'},
  //   {id: 24, name: '12 pm', label: '12 pm'},
  // ];
  // const ending_time = [
  //   {id: 1, name: '1 am', label: '1 am'},
  //   {id: 2, name: '2 am', label: '2 am'},
  //   {id: 3, name: '3 am', label: '3 am'},
  //   {id: 4, name: '4 am', label: '4 am'},
  //   {id: 5, name: '5 am', label: '5 am'},
  //   {id: 6, name: '6 am', label: '6 am'},
  //   {id: 7, name: '7 am', label: '7 am'},
  //   {id: 8, name: '8 am', label: '8 am'},
  //   {id: 9, name: '9 am', label: '9 am'},
  //   {id: 10, name: '10 am', label: '10 am'},
  //   {id: 11, name: '11 am', label: '11 am'},
  //   {id: 12, name: '12 am', label: '12 am'},
  //   {id: 13, name: '1 pm', label: '1 pm'},
  //   {id: 14, name: '2 pm', label: '2 pm'},
  //   {id: 15, name: '3 pm', label: '3 pm'},
  //   {id: 16, name: '4 pm', label: '4 pm'},
  //   {id: 17, name: '5 pm', label: '5 pm'},
  //   {id: 18, name: '6 pm', label: '6 pm'},
  //   {id: 19, name: '7 pm', label: '7 pm'},
  //   {id: 20, name: '8 pm', label: '8 pm'},
  //   {id: 21, name: '9 pm', label: '9 pm'},
  //   {id: 22, name: '10 pm', label: '10 pm'},
  //   {id: 23, name: '11 pm', label: '11 pm'},
  //   {id: 24, name: '12 pm', label: '12 pm'},
  // ];
  return {
    genderstaticdata,
    salerydata,
    // starting_time,
    // ending_time
  };
};

export const SocialNetwork = () => {
  const navigation = useNavigation();
  const socialData: social[] = [
    {
      id: '1',
      img: require('../assets/image/instagram.png'),
      route: () => {
        navigation.navigate('favorites', { screen: 'favoriteslist' });
      },
    },
    {
      id: '2',
      img: require('../assets/image/telegram.png'),
      route: () => {
        navigation.navigate('profile');
      },
    },
    {
      id: '3',
      img: require('../assets/image/linkdin.png'),
      route: () => {
        navigation.navigate('resoume', { screen: 'resoume' });
      },
    },
    {
      id: '4',
      img: require('../assets/image/whatsup.webp'),
      route: () => {
        navigation.navigate('profile');
      },
    },
  ];

  return {
    socialData,
  };
};
