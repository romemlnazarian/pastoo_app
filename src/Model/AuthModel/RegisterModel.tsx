import API from '../../Api/Api';
import { store } from '../../Redux/store/Store';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { stateProps, cityProps, registerProps, } from '../../PropsType/PropsType';
import { StateAction, } from '../../Redux/Action/InitAction';

export const ListStateModel = (
  lang: string,
  phone: string,
  country: null,
  callback_success: (data: stateProps[]) => void,
) => {
  const api = new API();
  const dispatch: any = store.dispatch;
  api.ListState(
    lang,
    phone,
    country,
    async result => {
      await dispatch(StateAction(result));
      callback_success(result);
      return;
    },
    error => {
      console.error(error);
      dispatch(LoadingAction(false));
    },
  );
};

export const ListCityModel = (
  lang: string,
  country: string,
  callback_success: (data: cityProps[]) => void,
) => {
  const api = new API();
  const dispatch: any = store.dispatch;
  api.ListCity(
    lang,
    country,
    result => {
      const CityData: cityProps[] = [];
      result.map((e: cityProps) => {
        e.id !== undefined || e.id !== null || e.id !== '' ? e.id : '';
        e.name !== undefined || e.name !== null || e.name !== '' ? e.name : '',
          e.language !== undefined || e.language !== null || e.language !== '' ? e.language : '',
          e.label !== undefined || e.label !== null || e.label !== ''
            ? e.label
            : '',
          e.state !== undefined || e.state !== null || e.state !== ''
            ? e.state
            : '',
          e.rank !== undefined || e.rank !== null || e.rank !== ''
            ? e.rank
            : '',
          CityData.push({
            id: e.id,
            name: e.name,
            state: e.state,
            rank: e.rank,
            label: e.label,
            language: e.language
          });
      });
      callback_success(CityData);
      return;
    },
    error => {
      console.error(error);
      dispatch(LoadingAction(false));
    },
  );
};

export const MobileRegisterModel = (
  lang: string,
  age: string,
  country: string,
  state: string,
  city: string,
  giftCode: string,
  Apitoken: string,
  user_pastoo: string,
  callback_success: (data: registerProps) => void,
) => {
  const api = new API();
  const dispatch: any = store.dispatch;
  console.log("MobileRegisterModel in line 88 country>> ",country);
  
  api.MobileRegister(
    lang,
    age,
    country,
    state,
    city,
    giftCode,
    Apitoken,
    user_pastoo,
    result => {
      callback_success(result);
      return;
    },
    error => {
      console.error(error);
      dispatch(LoadingAction(false));
    },
  );
};

export const refralcodeModel = (
  referral: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: string) => void,
  callback_error: (error: any) => void
) => {
  if (referral == undefined || referral == null || referral == "") {
    callback_success("");
  } else {
    const api = new API();
    api.checkUserReferral(referral, secretkey, user_pastoo, result => {
      callback_success(result)
    }, (error: any) => {
      console.error(error);
      callback_error(error)
    });
  }
};
