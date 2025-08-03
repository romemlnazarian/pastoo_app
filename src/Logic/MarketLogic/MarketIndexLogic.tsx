import React, { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import Icon from 'react-native-vector-icons/AntDesign';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { marketTabProps, MarketplaceElasticProps } from '../../PropsType/PropsType';
import { MarketSearchModel } from '../../Model/marketModel/MarketSearchModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { StyleComponent, Height } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { GetSearchTokenModel } from '../../Model/GetSearchTokenModel/GetSearchTokenModel';

export const MarketIndexLogic = (route: any) => {
  const { Styles } = StyleComponent();
  const { Direction, lang, Apitoken, Userphone, AccessKey, SecretKey, SessionToken, dispatch } = useRedux();
  const navigation = useNavigation();
  const datafilter: MarketplaceElasticProps[] | undefined = route?.route?.params?.dataitemMarket;
  const [dataTab, setdataTab] = useState<marketTabProps[]>(route?.route?.params?.item,);
  const [valtab, setvaltab] = useState<string>('all');
  const [id, setid] = useState<number>(0);
  const [datamarket, setdatamarket] = useState<MarketplaceElasticProps[] | null | undefined>();
  const [hide, sethide] = useState<boolean>(false);
  const [text, setText] = useState<string>('');
  const [withinput, setwithinput] = useState<string>('100%');

  useEffect(() => {
    navigation.setOptions({
      title: false,
      pervious: (
        <Icon
          name="filter"
          size={26}
          color={color.black}
        />
      ),
      onClick: () => filterbtn(),
      arrowright: true,
      badge: false,
      Addtext: Language.market,
    });
  }, []);



  useEffect(() => {

    let isMounted = true;
    if (isMounted) {
      dispatch(LoadingAction(true));
      if (text != '') {
        MarketSearchModel(
          AccessKey,
          SecretKey,
          SessionToken,
          text,
          Marketplace => {
            setdatamarket(Marketplace);
            return;
          },
          error => {
            console.error(error);
            try {
              if (error?.message == "The security token included in the request is invalid.") {
                GetSearchTokenModel(Apitoken, Userphone, token => {
                  MarketSearchModel(
                    token.access_key,
                    token.secret_key,
                    token.session_token,
                    text,
                    Marketplace => {
                      setdatamarket(Marketplace);
                      console.log('Marketplace Index Logic in line 74 Marketplace >> ', Marketplace);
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
        console.log('Market Index Logic line 91  valtab >>> ', valtab);
        MarketSearchModel(
          AccessKey,
          SecretKey,
          SessionToken,
          valtab,
          Marketplace => {
            setdatamarket(Marketplace);
            console.log('Market Index Logic line 98 Market search data >>> ', Marketplace);
          },
          error => {
            console.error(error);
            try {
              if (error?.message == "The security token included in the request is invalid.") {
                GetSearchTokenModel(Apitoken, Userphone, token => {
                  MarketSearchModel(
                    token.access_key,
                    token.secret_key,
                    token.session_token,
                    valtab,
                    Marketplace => {
                      setdatamarket(Marketplace);
                      console.log('Marketplace Index Logic in line 112 Marketplace >> ', Marketplace);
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
    return () => { isMounted = false; };
  }, [text, valtab]);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const sobmitTab = (val: marketTabProps) => {
    setid(val.id ? val.id : 0);
    setvaltab(val.name);
  };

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

  const filterbtn = () => {
    navigation.navigate('marketfilter');
  };

  const Sobmit = useCallback((item: MarketplaceElasticProps) => {
    navigation.navigate('marketdetail', { itemMarket: item });
  }, []);

  const onSobmit = () => {
    navigation.navigate('marketregister');
  };
  return {
    Direction,
    lang,
    dataTab,
    id,
    sobmitTab,
    Sobmit,
    onSobmit,
    datamarket,
    datafilter,
    inputbtn,
    hide,
    withinput,
    text,
    cleanbtn,
    Styles,
    Height,
    KeboardDismis,
  };
};
