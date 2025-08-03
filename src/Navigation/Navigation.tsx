import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import color from '../Utils/Color';
import Icon from 'react-native-vector-icons/FontAwesome';
import Search from 'react-native-vector-icons/AntDesign';
import Chat from 'react-native-vector-icons/Ionicons';
import Homeicon from 'react-native-vector-icons/Foundation';
import { Language } from '../Utils/Language/i18n';
import { useNetInfo } from '@react-native-community/netinfo';
import { store } from '../Redux/store/Store';
import { View, Text } from 'react-native';

export type TabParamList = {
  NotiScreen?: undefined;
  home?: undefined;
  discover?: undefined;
  chat?: undefined;
  profile?: undefined;
  news?: undefined;
};
export type StachParams = {
  otp: undefined;
  Login: undefined;
  Splash: undefined;
  BottomTab: undefined;
  news: undefined;
  discover: undefined;
  chat: undefined;
  profile: undefined;
  favorites: undefined;
  home: undefined;
  business: undefined;
  businessDetail: undefined;
  findjob: undefined;
  findjobDetail: undefined;
  findejobSearch: undefined;
  market: undefined;
  marketfilter: undefined;
  marketregister: undefined;
  businessinformation: undefined;
  businessfilter: undefined;
  marketdetail: undefined;
  notification: undefined;
  myads: undefined;
  myadsdetail: undefined;
  resoume: undefined;
  favoriteslist: undefined;
  DrawerTab: undefined;
  podcastdetail: undefined;
  podcastindex: undefined;
  resoumejob: undefined;
  resoumeskills: undefined;
  resoumediscription: undefined;
  resoumelist: undefined;
  resoumedetail: undefined;
  resoumeinformation: undefined;
  resoumeexperiences: undefined;
  resoumeskillsinfo: undefined;
  movieindex: undefined;
  moviedetail: undefined;
  videoandroid: undefined;
  videoios: undefined;
  register: undefined;
  creditgift: undefined;
  favoriteindex: undefined;
  creditindex: undefined;
  credit: undefined;
  routingcomponent: undefined;
  other: undefined;
  citics: undefined;
  ads: undefined;
  fave: undefined;
  publicfilter: undefined;
  livescore: undefined;
  movie: undefined;
  podcastepisode: undefined;
  podcastfilter: undefined;
  setting: undefined;
  rules: undefined;
  backgroundDiplink: undefined;
  myeditAds: undefined;
  notificationdetail: undefined;
  businesscreate: undefined;
  businessfurtherinformation: undefined;
  businessconfirm: undefined;
  findjobcreate: undefined;
  furtherinformationjob: undefined;
  findjobconfirm: undefined;
};
const Stack = createStackNavigator<StachParams>();
const Drawer = createDrawerNavigator();

// -----------------Drawer-------------------//
import Drawers from './Drawer';
// -----------------login-------------------//
import Splash from '../Screen/splash/Splash';
import Login from '../Screen/Auth/login';
import Otpscreen from '../Screen/Auth/otpscreen';
import Register from '../Screen/Auth/Register';
//-----------------Home-------------------//
import HomeIndex from '../Screen/Home/HomeIndex';
//-----------------Discover-------------------//
import DiscoverIndex from '../Screen/Discover/DiscoverIndex';
//-----------------Chat-------------------//
import ChatIndex from '../Screen/Chat/ChatIndex';
//-----------------Profile-------------------//
import ProfileIndex from '../Screen/Profile/ProfileIndex';
//-----------------favoritepage-------------------//
import FavoritesIndex from '../Screen/Favorites/FavoritesIndex';
import FavoritesList from '../Screen/FavoritesList/FavoritesList';
//-----------------notification-------------------//
import NotificationIndex from '../Screen/Notification/NotificationIndex';
import NotificationDetail from '../Screen/Notification/NotificationDetail';

//-----------------MyAds-------------------//
import MyAdsIndex from '../Screen/MyAds/MyAdsIndex';
import MyAdsDetail from '../Screen/MyAds/MyAdsDetail';
import MyEditAds from '../Screen/MyAds/MyEditAds';
//-----------------Business-------------------//
import BusinessIndex from '../Screen/Business/BusinessIndex';
import BusinessDetail from '../Screen/Business/BusinessDetail';
import BusinessInformation from '../Screen/Business/BusinessInformation';
import BusinessCreate from '../Screen/Business/BusinessCreate';
import BusinessConfirm from '../Screen/Business/BusinessConfirm';
import BusinessFurtherInformation from '../Screen/Business/BusinessFurtherInformation';
import BusinessFilter from '../Components/Filter/BusinessFilter/BusinessFilter';

//-----------------Findjob-------------------//
import FindjobIndex from '../Screen/findjob/FindjobIndex';
import FindjobDetail from '../Screen/findjob/FindjobDetail';
import FindejobSearch from '../Screen/findjob/FindejobSearch';
import FindjobCreate from '../Screen/findjob/FindjobCreate';
import FurtherInformationjob from '../Screen/findjob/FurtherInformationjob';
import FindjobConfirm from '../Screen/findjob/FindjobConfirm';
//-----------------Market-------------------//
import MarketIndex from '../Screen/Market/MarketIndex';
import MarketFilter from '../Components/Filter/MarketFilter/MarketFilter';
import MarketRegister from '../Screen/Market/MarketRegister';
import MarketDetail from '../Screen/Market/MarketDetail';
//-----------------Podcast-------------------//
import PodcastDetail from '../Screen/Podcast/PodcastDetail';
import PodcastIndex from '../Screen/Podcast/PodcastIndex';
import PodcastEpisode from '../Screen/Podcast/PodcastEpisode';
import PodcastFilter from '../Components/Filter/PodcastFilter/PodcastFilter';
//-----------------Movie-------------------//
import MovieIndex from '../Screen/Movie/MovieIndex';
import MovieList from '../Screen/Movie/MovieList';
import MovieDetail from '../Screen/Movie/MovieDetail';
import VideoAndroid from '../Helpers/Videoviews/VideoPlayer.android';
import VideoIos from '../Helpers/Videoviews/VideoPlayer.ios';
import Livescore from '../Screen/Movie/LiveScore';

//-----------------Resoume-------------------//
// import ResoumeIndex from '../Screen/Resoume/ResoumeIndex';
// import ResoumeJob from '../Screen/Resoume/ResoumeJob';
// import ResoumeSkills from '../Screen/Resoume/ResoumeSkills';
// import ResoumeDiscription from '../Screen/Resoume/ResoumeDiscription';
// import ResoumeList from '../Screen/Resoume/ResoumeList';
// import ResoumeDetail from '../Screen/Resoume/ResoumeDetail';
// import ResoumeInformation from '../Screen/Resoume/ResoumeInformation';
// import ResoumeExperiences from '../Screen/Resoume/ResoumeExperiences';
// import ResoumeSkillsInfo from '../Screen/Resoume/ResoumeSkillsInfo';

//-----------------Credit-------------------//
import CreditGift from '../Screen/Credit/CreditGift';
import CreditIndex from '../Screen/Credit/CreditIndex';

//------------------Other------------------//
import RoutingComponent from '../Components/RoutingComponent/RoutingComponent';
import Citics from '../Screen/Other/Citics';
import PublicFilter from '../Components/Filter/PublicFilter/PublicFilter';
import Setting from '../Screen/Other/Setting';
import Rules from '../Screen/Other/Rules';
import { BackgroundDiplink } from '../Helpers/ِDiplink/BackgroundDiplink';

//-----------------Header-------------------//
import Headerscomponent from './Headers';
import NetworkComponent from '../Components/NetworkComponent';

export const SplashScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: props => <Headerscomponent {...props} />,
        gestureEnabled: false,
      }}>
      <Stack.Screen
        component={Splash}
        name="Splash"
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export const LoginScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: props => <Headerscomponent {...props} />,
        gestureEnabled: false,
      }}>
      <Stack.Screen
        component={Login}
        name="Login"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        component={Otpscreen}
        name="otp"
        options={{ headerShown: false }}
      />
      <Stack.Screen component={Register} name="register" />
    </Stack.Navigator>
  );
};

const HomeScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={HomeIndex} name="home" />
    </Stack.Navigator>
  );
};

const DiscoverScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        // header:props=><Headerscomponent{...props}/>
      }}>
      <Stack.Screen
        component={DiscoverIndex}
        name="discover"
        options={{
          title: 'descover',
        }}
      />
    </Stack.Navigator>
  );
};

const ChatScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
        // header:props=><Headerscomponent{...props}/>
      }}>
      <Stack.Screen
        component={ChatIndex}
        name="chat"
        options={{
          title: 'chat',
        }}
      />
    </Stack.Navigator>
  );
};

const ProfileScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen
        component={ProfileIndex}
        name="profile"
        options={{
          title: 'profile',
        }}
      />
    </Stack.Navigator>
  );
};

const FavoritesScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={FavoritesIndex} name="favorites" />
    </Stack.Navigator>
  );
};
const FavoriteListsScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={FavoritesList} name="favoriteslist" />
    </Stack.Navigator>
  );
};

const BusinessScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        headerShown: false,
      }}>
      <Stack.Screen component={BusinessIndex} name="business" />
      <Stack.Screen
        component={BusinessInformation}
        name="businessinformation"
      />
      <Stack.Screen component={BusinessDetail} name="businessDetail" />
      <Stack.Screen component={BusinessFilter} name="businessfilter" />
      <Stack.Screen component={BusinessCreate} name="businesscreate" />
      <Stack.Screen
        component={BusinessFurtherInformation}
        name="businessfurtherinformation"
      />
      <Stack.Screen component={BusinessConfirm} name="businessconfirm" />
    </Stack.Navigator>
  );
};
// const BusinessDetailScreen = () => {
//   return (
//     <Stack.Navigator
//       screenOptions={{
//         gestureEnabled: false,
//         headerShown: false,
//       }}>
//       <Stack.Screen component={BusinessDetail} name="businessDetail" />
//     </Stack.Navigator>
//   );
// };

const FindjobScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={FindjobIndex} name="findjob" />
      <Stack.Screen component={FindejobSearch} name="findejobSearch" />
      <Stack.Screen component={FindjobDetail} name="findjobDetail" />
      <Stack.Screen component={FindjobCreate} name="findjobcreate" />
      <Stack.Screen
        component={FurtherInformationjob}
        name="furtherinformationjob"
      />
      <Stack.Screen component={FindjobConfirm} name="findjobconfirm" />
    </Stack.Navigator>
  );
};

const MarketScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={MarketIndex} name="market" />
      <Stack.Screen component={MarketDetail} name="marketdetail" />
      <Stack.Screen component={MarketRegister} name="marketregister" />
      <Stack.Screen component={MarketFilter} name="marketfilter" />
    </Stack.Navigator>
  );
};

const PodcastScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={PodcastIndex} name="podcastindex" />
      <Stack.Screen
        component={PodcastDetail}
        name="podcastdetail"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        component={PodcastEpisode}
        name="podcastepisode"
        options={{ headerShown: false }}
      />
      <Stack.Screen component={PodcastFilter} name="podcastfilter" />
    </Stack.Navigator>
  );
};

const MovieScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      {/* <Stack.Screen component={MovieIndex} name="movieindex" /> */}
      {/* <Stack.Screen component={MovieList}  name ="movielist" /> */}
      {/* <Stack.Screen component={MovieDetail} name="moviedetail" /> */}
      {/* <Stack.Screen
        component={VideoAndroid}
        name="videoandroid"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        component={VideoIos}
        name="videoios"
        options={{
           headerShown: false }}
      /> */}
      <Stack.Screen
        component={MovieList}
        name="MovieList"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        component={Livescore}
        name="livescore"
        options={{ headerShown: false }}
      />
      

    </Stack.Navigator>
  );
};
const NotificationScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={NotificationIndex} name="notification" />
      <Stack.Screen component={NotificationDetail} name="notificationdetail" />
    </Stack.Navigator>
  );
};

const MyAdsScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={MyAdsIndex} name="myads" />
      <Stack.Screen component={MyAdsDetail} name="myadsdetail" />
      <Stack.Screen component={MyEditAds} name="myeditAds" />
    </Stack.Navigator>
  );
};

// const ResoumeScreen = () => {
//   return (
//     <Stack.Navigator
//       screenOptions={{
//         header: props => <Headerscomponent {...props} />,
//       }}>
//       <Stack.Screen component={ResoumeIndex} name="resoume" />
//       <Stack.Screen component={ResoumeDetail} name="resoumedetail" />
//       <Stack.Screen component={ResoumeInformation} name="resoumeinformation" />
//       <Stack.Screen component={ResoumeSkillsInfo} name="resoumeskillsinfo" />
//       <Stack.Screen component={ResoumeExperiences} name="resoumeexperiences" />
//       <Stack.Screen component={ResoumeList} name="resoumelist" />
//       <Stack.Screen component={ResoumeDiscription} name="resoumediscription" />
//       <Stack.Screen component={ResoumeSkills} name="resoumeskills" />
//       <Stack.Screen component={ResoumeJob} name="resoumejob" />
//     </Stack.Navigator>
//   );
// };

const CreditScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={CreditIndex} name="creditindex" />
      <Stack.Screen component={CreditGift} name="creditgift" />
    </Stack.Navigator>
  );
};
const OtherScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: props => <Headerscomponent {...props} />,
      }}>
      <Stack.Screen component={RoutingComponent} name="routingcomponent" />
      <Stack.Screen component={Citics} name="citics" />
      <Stack.Screen component={PublicFilter} name="publicfilter" />
      <Stack.Screen component={Setting} name="setting" />
      <Stack.Screen component={Rules} name="rules" />
    </Stack.Navigator>
  );
};
// const BottomTab = () => {
//   const lang = store.getState()['Lang'].Language;
//   return (
//     <Tabs.Navigator
//       initialRouteName="home"
//       tabBarOptions={{
//         labelStyle: {fontSize: 10, fontFamily: mediumFont},
//         activeTintColor: color.purple,
//         inactiveTintColor: color.darkGray,
//         style: {backgroundColor: color.white},
//         showLabel: true,
//       }}>
//       <Tabs.Screen
//         component={DiscoverScreen}
//         name="discover"
//         options={{
//           title: lang === 'fa' ? fa.Discover : en.Discover,
//           tabBarIcon: ({color}) => (
//             <Search name="search1" size={22} color={color} />
//           ),
//         }}
//       />
// <Tabs.Screen
//   component={ChatScreen}
//   name="chat"
//   options={{
//     title: lang === 'fa' ? fa.Chat : en.Chat,
//     tabBarIcon: ({color}) => (
//       <Chat name="chatbubble-ellipses-outline" size={24} color={color} />
//     ),
//   }}
// />
//       <Tabs.Screen
//         component={ProfileScreen}
//         name="profile"
//         options={{
//           title: lang === 'fa' ? fa.Profile : en.Profile,
//           tabBarIcon: ({color}) => (
//             <Icon name="user-o" size={22} color={color} />
//           ),
//         }}
//       />
//       <Tabs.Screen
//         component={HomeScreen}
//         name="home"
//         options={{
//           title: lang === 'fa' ? fa.News : en.News,
//           tabBarIcon: ({color}) => (
//             <Homeicon name="home" size={22} color={color} />
//           ),
//         }}
//       />
//     </Tabs.Navigator>
//   );
// };
export const DrawerTab = () => {
  const lang = store.getState()['Lang'].Language;
  return (
    <Drawer.Navigator
      drawerType="back"
      drawerContent={(props: any) => <Drawers {...props} />}
      drawerPosition={lang == 'fa' ? 'right' : 'left'}
      initialRouteName="home">
      <Stack.Screen component={HomeScreen} name="home" />
    </Drawer.Navigator>
  );
};
export const AppNavigator = () => {
  const netInfo = useNetInfo();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {netInfo.isConnected === false ? (
          <NetworkComponent />
        ) : (
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerShown: false,
                gestureEnabled: false,
              }}>
              <Stack.Screen component={SplashScreen} name="Splash" />
              <Stack.Screen component={LoginScreen} name="Login" />
              <Stack.Screen component={DrawerTab} name="DrawerTab" />
              <Stack.Screen component={HomeScreen} name="home" />
              <Stack.Screen component={FavoritesScreen} name="fave" />
              <Stack.Screen component={FindjobScreen} name="findjob" />
              <Stack.Screen component={MyAdsScreen} name="myads" />
              <Stack.Screen component={BusinessScreen} name="business" />
              {/* <Stack.Screen
                component={BusinessDetailScreen}
                name="businessDetail"
              /> */}
              <Stack.Screen component={MarketScreen} name="market" />
              <Stack.Screen component={ChatScreen} name="chat" />
              <Stack.Screen component={OtherScreen} name="other" />
              <Stack.Screen component={ProfileScreen} name="profile" />
              {/* <Stack.Screen component={ResoumeScreen} name="resoume" /> */}
              <Stack.Screen component={CreditScreen} name="credit" />
              <Stack.Screen component={MovieScreen} name="movie" />
              <Stack.Screen
                component={FavoriteListsScreen}
                name="favoriteslist"
              />
              <Stack.Screen component={PodcastScreen} name="podcastindex" />

              <Stack.Screen
                component={NotificationScreen}
                name="notification"
              />
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </View>
    </View>
  );
};
