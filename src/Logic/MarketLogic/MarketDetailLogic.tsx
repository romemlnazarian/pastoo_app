import React, { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import Shareicon from 'react-native-vector-icons/Ionicons';
import Heart from 'react-native-vector-icons/AntDesign';
import color from '../../Utils/Color';
import { useRedux } from '../../Redux/useRedux/useRedux';
import Share from 'react-native-share';
import { MarketSearchModel } from '../../Model/marketModel/MarketSearchModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { MarketplaceProps } from '../../PropsType/PropsType';
import { Linking, Platform } from 'react-native';
import { ToastFunction } from '../../Components/Toast/toast';
import { UserFavorites } from '../../Model/FavoritesModel/UserFavorites';
import { MarketFavorites } from '../../Model/marketModel/MarketFavorites';
import { MarketDeleteFavorites } from '../../Model/marketModel/MarketDeleteFavorites';
import { Language } from '../../Utils/Language/i18n';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { StyleComponent } from '../../Utils/Styles';
import RNFetchBlob from 'rn-fetch-blob';

const fs = RNFetchBlob.fs;

export const MarketDetailLogic = (route: any) => {
  const { Styles } = StyleComponent();
  const { Direction, lang, AccessKey, SecretKey, SessionToken, Apitoken, Userphone, backHandle, dispatch } = useRedux();
  const item = route?.route?.params?.itemMarket;
  const navigation = useNavigation();
  const [success, setsuccess] = useState<boolean>(false);
  const [check, setcheck] = useState<boolean>(false);
  const [Eror, setEror] = useState<boolean>(false);
  const [Color, setColor] = useState<string>(color.lightgray);
  const [datamarket, setdatamarket] = useState<MarketplaceProps[] | null>(null);
  const [datafave, setdatafave] = useState<string>('');
  const creation = item?._source?.creation_date?.S;
  const date = new Date(creation * 1000);
  const day = date.getDay();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const img: any = [];

  for (let i = 0; i < item?._source?.image?.L?.length; i++) {
    img.push(item._source?.image.L[i].M.url.S);
  }
  useEffect(() => {
    navigation.setOptions({
      title: false,
      pervious: (
        <Shareicon
          name="ios-share-social"
          size={25}
          color={color.darkGray}
        />
      ),
      icon: <Heart name="heart" size={25} color={Color} />,
      arrowright: true,
      badge: false,
      onClick: () => sharebtn(),
      onClicktwo: () => favebtn(),
      costumeBack: () => back()
    });
  }, [Color]);

  const back = () => {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  }

  useBackHandler(onBackPress);
  function onBackPress() {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    } else {
      navigation.goBack();
      return true;
    }

  }

  useEffect(() => {
    let isMounted = true
    if (isMounted) {
      UserFavorites(Apitoken, Userphone, result => {
        console.log('MarketDetailLogic in line 101 result  >> ', result);
        for (let index = 0; index < result?.marketplace.length; index++) {
          if (result?.marketplace[index].id == item._source?.id.S) {
            setdatafave(result.marketplace[index].id);
            setColor(color.blue);
          }
        }
      });
    }
    return () => { isMounted = false }
  }, [datafave]);

  useEffect(() => {
    let isMounted = true
    if (isMounted) {

      dispatch(LoadingAction(true));
      MarketSearchModel(
        AccessKey,
        SecretKey,
        SessionToken,
        item._source?.category?.L[0]?.S,
        data => {
          dispatch(LoadingAction(false));
          setdatamarket(data);
          console.log('Market Detail Logic line 127 Market search data >> ', data);
        },
        err => {

        },
      );
    }
    return () => { isMounted = false }
  }, []);

  const sharebtn = async () => {
    let imagePath: any = null;
    RNFetchBlob.config({
      fileCache: true,
    })
      .fetch('GET', img[0])
      .then((resp: any) => {
        imagePath = resp.path();
        return resp.readFile('base64');
      })
      .then((base64Data: string) => {
        // here's base64 encoded image
        var imageUrl = 'data:image/png;base64,' + base64Data;
        let shareImage = {
          title: '', //string
          message: `${item?.title?.S},https://www.myapp.com/marketplace/${item.id.S}`,
          url: imageUrl,
        };
        Share.open(shareImage)
          .then(res => {
            console.log(res);
          })
          .catch(err => {
            err && console.log(err);
          });
        // remove the file from storage
        return fs.unlink(imagePath);
      });
  };

  const favebtn = async () => {
    if (datafave != '') {
      MarketDeleteFavorites(datafave, Apitoken, Userphone, () => {
        setColor('lightgray');
        ToastFunction(
          Language.success,
          Language.favoritebusinessdelete,
          'success',
        );
        navigation.navigate('DrawerTab', { screen: 'home' });
      });
      return;
    } else {
      MarketFavorites(
        item._source?.id.S,
        item._source?.title.S,
        item._source?.state.S,
        item._source?.city.S,
        item._source?.price.S,
        item._source?.creation_date.S,
        item._source?.image.L,
        Apitoken,
        Userphone,
        result => {
          setColor(color.blue);
        },
      );
    }
  };

  const sobmitcheck = useCallback(() => {
    setcheck(!check);
  }, [check]);

  const Sobmit = () => {
    let phonenumber = '';
    if (Platform.OS === 'android') {
      phonenumber = 'tel:${111222333}';
    } else {
      phonenumber = 'telprompt:${111222333}';
    }
    Linking.openURL(phonenumber);
  };

  const sendSobmit = useCallback(() => {
    if (check == false) {
      setEror(true);
    } else {
      setEror(false);
      navigation.navigate('chat', { screen: 'chat' });
    }
  }, [check]);

  return {
    Direction,
    lang,
    Sobmit,
    item,
    success,
    check,
    sobmitcheck,
    sendSobmit,
    Eror,
    hours,
    minutes,
    day,
    datamarket,
    img,
    Styles,
  };
};
