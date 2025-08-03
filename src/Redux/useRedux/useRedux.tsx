import { useSelector, useDispatch } from 'react-redux';
export const useRedux = () => {
  const dispatch = useDispatch();
  const lang = useSelector((state: any) => state?.Lang?.Language);
  const Direction = useSelector((state: any) => state?.Lang?.Direction);
  const Apitoken = useSelector((state: any) => state?.Auth?.token);
  const Userphone = useSelector((state: any) => state?.Auth?.userPhone);
  const AccessKey = useSelector((state: any) => state?.SearchToken?.access_key);
  const SecretKey = useSelector((state: any) => state?.SearchToken?.secret_key);
  const SessionToken = useSelector((state: any) => state?.SearchToken?.session_token);
  const statedata = useSelector((state: any) => state?.Init?.state);
  const citydata = useSelector((state: any) => state?.Init?.city);
  const agedata = useSelector((state: any) => state?.Init?.age);
  const backHandle = useSelector((state: any) => state?.Init?.backHandle);
  const loadingForLink = useSelector((state: any) => state?.Init?.loadingForLink);
  const login = useSelector((state: any) => state?.Auth?.islogin);
  const profile = useSelector((state: any) => state?.UserProfile?.userProfile);
  const Getoffer = useSelector((state: any) => state?.CreditReducer?.getoffer);
  const VisibleModal = useSelector((state: any) => state?.Other?.visiblemodal);
  const VisibleCount = useSelector((state: any) => state?.Other?.visiblecount);
  const Notifdata = useSelector((state: any) => state?.Notif?.notifdata);
  const Bookmark = useSelector((state: any) => state?.BookMarkReducer?.bookmark);
  const Global = useSelector((state: any) => state?.Global?.global);
  const Country = useSelector((state: any) => state?.Global?.country);
  const BusinessCategories = useSelector((state: any) => state?.Business?.BusinessCategories);
  const JobCategories = useSelector((state: any) => state?.Job?.JobCategories);
  const MarketplaceCategories = useSelector((state: any) => state?.Marketplace?.MarketplaceCategories);


  return {
    lang,
    Direction,
    Country,
    Apitoken,
    Userphone,
    AccessKey,
    SecretKey,
    SessionToken,
    statedata,
    citydata,
    agedata,
    backHandle,
    loadingForLink,
    login,
    profile,
    Getoffer,
    VisibleModal,
    VisibleCount,
    Notifdata,
    Bookmark,
    Global,
    BusinessCategories,
    JobCategories,
    MarketplaceCategories,
    dispatch,
  };
};
