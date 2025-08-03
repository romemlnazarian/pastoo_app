import { persistCombineReducers } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Auth } from './AuthReducer';
import { Init } from './InitReducer';
import { Load } from './LoadingReducer';
import { Lang } from './LanguageReducer';
import { SearchToken } from './SearchTokenReducer';
import { UserProfile } from './UserProfileReducer'
import { CreditReducer } from './CreditReducer'
import { Other } from './OtherReducer'
import { Notif } from './NotificationReducer';
import { BookMarkReducer } from './BookMarkReducer';
import { Global } from './GlobalReducer';
import { Business } from './BusinessReducer';
import { Job } from './JobReducer';
import { Marketplace } from './MarketplaceReducer';
const persistconfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['Auth', 'Init', 'Lang', 'UserProfile', 'BookMarkReducer', 'Notif', 'Global', 'Business', 'Job', 'Marketplace'],
};

const AppReduser = persistCombineReducers(persistconfig, {
  Init,
  Auth,
  Lang,
  Load,
  SearchToken,
  UserProfile,
  CreditReducer,
  Other,
  Notif,
  BookMarkReducer,
  Global,
  Business,
  Job,
  Marketplace,
});

export default AppReduser;
