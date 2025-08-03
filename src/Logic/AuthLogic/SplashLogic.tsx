import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';
import { useNavigation } from '@react-navigation/native';
import { BackHandleAction, LoadingLinkAction, } from '../../Redux/Action/InitAction';
import { GetSearchTokenModel } from '../../Model/GetSearchTokenModel/GetSearchTokenModel';
import { BusinessByIdModel } from '../../Model/BusinessModel/BusinessByIdModel';
import { MarketByIdModel } from '../../Model/marketModel/MarketByIdModel';
import { JobByIdModel } from '../../Model/JobModel/JobByIdModel';
import { GlobalModel } from '../../Model/GlobalModel/GlobalModel';
import { CountryAction } from '../../Redux/Action/GlobalAction';
import { ProfileModel } from '../../Model/ProfileModel/ProfileModel';
import { UserProfileAction } from '../../Redux/Action/UserProfileAction';
export const SplashLogic = () => {
  const navigation = useNavigation();
  const { lang, login, Apitoken, profile, Userphone, dispatch, } = useRedux();

  useEffect(() => {
    console.log("SplashLogic in line 21 lang >> ", lang);
    console.log("SplashLogic in line 22 lang.toLowerCase() >> ", lang.toLowerCase());
    console.log("SplashLogic in line 23 login >> ", login);
    console.log("SplashLogic in line 23 profile >> ", profile);
    Language.setLanguage(lang.toLowerCase());

    // TODO: select country from UI
    dispatch(CountryAction('AU'));

    const getUrl = async () => {
      const url = await Linking.getInitialURL();
      console.log("SplashLogic in line 44 url >> ", url);
      //_____________ Run Normal APP
      if (url == null) {
        GlobalModel((global_setting) => {
          console.log("SplashLogic in line 32 result >> ", global_setting);
        }, error => {
          console.error("SplashLogic in line 34 result >> ", error);
        })
        ProfileModel(Apitoken, Userphone,
          userprofile => {
            UserProfileAction(userprofile);
            console.log("SplashLogic in line 42 profile >> ", profile);
          },
          error => {
            console.error(error);

          }
        );
        GetSearchTokenModel(Apitoken, Userphone, (search_token) => {
          console.log("SplashLogic in line 37 result >> ", search_token);
          navigation.navigate(login == false || login == undefined ? 'Login' : 'DrawerTab');
        }, (eror) => {
          navigation.navigate('Login')
        });

      } else {
        //______________ Open APP by Share link 
        if (login == false) {
          navigation.navigate('Login');
        } else {
          if (url.includes('myapp')) {
            const text: any = url.split('/');
            switch (text[3]) {
              case 'bussiness':
                return await GetSearchTokenModel(Apitoken, Userphone, result => {
                  dispatch(LoadingLinkAction(true));
                  BusinessByIdModel(
                    result.access_key,
                    result.secret_key,
                    result.session_token,
                    text[4],
                    result => {
                      console.log('SplashLogic in line 60 resualt >> ', result);
                      dispatch(BackHandleAction(true));
                      dispatch(LoadingLinkAction(false));
                      navigation.navigate('business', {
                        screen: 'businessDetail',
                        params: { businessItem: result },
                      });
                    },
                    error => {
                      console.error('SplashLogic in line 69 error >> ', error);
                    },
                  );
                }, () => { });
              case 'marketplace':
                return await GetSearchTokenModel(Apitoken, Userphone, result => {

                  dispatch(LoadingLinkAction(true));
                  MarketByIdModel(
                    result.access_key,
                    result.secret_key,
                    result.session_token,
                    text[4],
                    result => {
                      dispatch(BackHandleAction(true));
                      dispatch(LoadingLinkAction(false));
                      navigation.navigate('market', {
                        screen: 'marketdetail',
                        params: { itemMarket: result._source },
                      });
                    },
                    error => {
                      console.error("SplashLogic in line 91 error >> ", error);
                    },
                  );
                }, () => { });
              case 'job':
                return await GetSearchTokenModel(Apitoken, Userphone, result => {
                  console.log("SplashLogic in line 97 result >> ", result);
                  dispatch(LoadingLinkAction(true));
                  JobByIdModel(
                    result.access_key,
                    result.secret_key,
                    result.session_token,
                    text[4],
                    result => {
                      dispatch(BackHandleAction(true));
                      dispatch(LoadingLinkAction(false));
                      navigation.navigate('findjob', {
                        screen: 'findjobDetail',
                        params: { dataitem: result },
                      });
                    },
                    error => {
                      console.error("SplashLogic in line 113 error >> ", error);
                    },
                  );
                }, () => { });

              default:
                console.log("SplashLogic in line 119 text[3] >>", text[3]);
            }
          }
          return true;
        }
      }
    };

    Linking.addEventListener('url', e => {

      if (e.url != null) {
        if (login == false || login == undefined) {
          console.warn('enter44');
          navigation.navigate('Login');
        } else {
          if (e.url.includes('myapp')) {
            const text: any = e.url.split('/');
            switch (text[3]) {
              case 'bussiness':
                return GetSearchTokenModel(Apitoken, Userphone, result => {
                  dispatch(LoadingLinkAction(true));
                  BusinessByIdModel(
                    result.access_key,
                    result.secret_key,
                    result.session_token,
                    text[4],
                    result => {
                      console.log("SplashLogic in line 146 result >>", result);
                      dispatch(BackHandleAction(true));
                      navigation.navigate('businessDetail', {
                        screen: 'businessDetail',
                        params: { businessItem: result },
                      });
                      dispatch(LoadingLinkAction(false));
                    },
                    error => {
                      console.log("SplashLogic in line 155 error >>", error);
                    },
                  );
                }, () => { });

              default:
                console.log("SplashLogic in line 161 text[3] >>", text[3]);
            }
          }
          return true;
        }
      }
    });
    getUrl();

  }, []);

};
