import React, { useState, useEffect, useCallback } from 'react';
import { Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { BusinessSearchModel } from '../../Model/BusinessModel/BusinessSearchModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { businessTabProps, BusinessElasticProps, } from '../../PropsType/PropsType';
import { StyleComponent, Height } from '../../Utils/Styles';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { GetSearchTokenModel } from '../../Model/GetSearchTokenModel/GetSearchTokenModel';

export const BussinesLogic = (route: any) => {
  const { Styles } = StyleComponent();
  const { Direction, lang, AccessKey, SecretKey, SessionToken, Apitoken, Userphone, dispatch, } = useRedux();
  const navigation = useNavigation();
  const [dataTab, setdataTab] = useState<businessTabProps[]>(route?.route?.params?.item,);
  const datafilter: BusinessElasticProps[] | undefined = route?.route?.params?.dataitembusiness;
  const [id, setid] = useState<number>(0);
  const [valtab, setvaltab] = useState<string>('all');
  const [text, setText] = useState<string>('');
  const [databusiness, setdatabusiness] = useState<BusinessElasticProps[] | null | undefined>();
  const [successemploy, setsuccessemploy] = useState<boolean>(false);
  const [erordatasearch, seterordatasearch] = useState<string>(Language.erorsearchbusiness,);
  const [url, seturl] = useState<string>('');
  const [hide, sethide] = useState<boolean>(false);
  const [withinput, setwithinput] = useState<string>('100%');

  useEffect(() => {

    let isMounted = true;
    if (isMounted) {
      dispatch(LoadingAction(true));
      if (text != '') {
        BusinessSearchModel(
          lang,
          AccessKey,
          SecretKey,
          SessionToken,
          text,
          Business => {
            setdatabusiness(Business);
            console.log('Business Logic in line 59 Business >> ', Business);
            return;
          },
          error => {
            console.error(error);
            try {
              if (error?.message == "The security token included in the request is invalid.") {
                GetSearchTokenModel(Apitoken, Userphone, token => {
                  BusinessSearchModel(
                    lang,
                    token.access_key,
                    token.secret_key,
                    token.session_token,
                    text,
                    Business => {
                      setdatabusiness(Business);
                      console.log('Business Logic in line 59 Business >> ', Business);
                      return;
                    },
                    error => {
                      console.error(error);
                    });
                },
                  error => {
                    console.error(error);
                  });
              }
            } catch (err) {
              console.error(err);
            }
          },
        );
      } else {
        BusinessSearchModel(
          lang,
          AccessKey,
          SecretKey,
          SessionToken,
          valtab,
          Business => {
            setdatabusiness(Business);
            console.log('Business Logic in line 71 Business >> ', Business);
          },
          error => {
            console.error(error);
            try {
              if (error?.message == "The security token included in the request is invalid.") {
                GetSearchTokenModel(Apitoken, Userphone, token => {
                  BusinessSearchModel(
                    lang,
                    token.access_key,
                    token.secret_key,
                    token.session_token,
                    valtab,
                    Business => {
                      setdatabusiness(Business);
                      console.log('Business Logic in line 59 Business >> ', Business);
                      return;
                    },
                    error => {
                      console.error(error);
                    });
                },
                  error => {
                    console.error(error);
                  });
              }
            } catch (err) {
              console.error(err);
            }
          },
        );
      }
      dispatch(LoadingAction(false));
    }
    return () => { isMounted = false };

  }, [text, valtab]);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const sobmitTab = (id: number, name: string) => {
    setid(id);
    setvaltab(name);
  };

  const Filter = useCallback(() => {
    navigation.navigate('businessfilter', { category: dataTab });
  }, []);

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

  const cleanbtn = () => {
    sethide(false);
    setwithinput('100%');
    setText('');
  };

  const Sobmit = (item: BusinessElasticProps) => {
    navigation.navigate('businessDetail', { businessItem: item });
  };
  const businessModalNavigation = () => {
    Linking.openURL(url);
  };

  const businessModalbtn = () => {
    navigation.navigate('businesscreate', { category: dataTab })
  };

  return {
    Direction,
    lang,
    dataTab,
    id,
    AccessKey,
    sobmitTab,
    Sobmit,
    setText,
    databusiness,
    successemploy,
    erordatasearch,
    businessModalbtn,
    businessModalNavigation,
    text,
    inputbtn,
    hide,
    sethide,
    withinput,
    cleanbtn,
    datafilter,
    Styles,
    Height,
    KeboardDismis,
    Filter,
  };
};
