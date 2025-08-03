import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import Shareicon from 'react-native-vector-icons/Ionicons'
import Share from 'react-native-share';
import color from '../../Utils/Color';
import { MyAdsDeleteModel } from '../../Model/MyAdsModel/MyAdsDeleteModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import RNFetchBlob from 'rn-fetch-blob';

const fs = RNFetchBlob.fs;

export const MyAdsDetailLogic = (route: any) => {
  const { lang, Apitoken, Userphone, dispatch } = useRedux()
  const item = route?.route.params.item
  const navigation = useNavigation();
  const [modalVisible, setmodalVisible] = useState<boolean>(false)
  const [successvisible, setsuccessvisible] = useState<boolean>(false);

  let x = Number(item.creation_date)
  const time = new Date(x).getMinutes()
  useEffect(() => {
    navigation.setOptions({
      pervious: item.status == 'active' ? <Shareicon name='ios-share-social' size={25} color={color.darkGray} /> : null,
      arrowright: true,
      title: false,
      onClick: () => sharebtn(),
    });
  }, []);
  const img: any = []
  for (let i = 0; i < item?.image?.length; i++) {
    img.push(item.image[i].url)

  }
  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  const sharebtn = async () => {
    let imagePath: any = null;
    RNFetchBlob.config({
      fileCache: true,
    })
      .fetch('GET', item.image[0].url)
      .then((resp: any) => {
        // console.log(resp)
        imagePath = resp.path();
        return resp.readFile('base64');
      })
      .then((base64Data: string) => {
        // here's base64 encoded image
        console.log('base', base64Data);
        console.log('imagepath', imagePath);
        var imageUrl = 'data:image/png;base64,' + base64Data;
        let shareImage = {
          title: 'salam', //string
          message: `${item?.title},https://www.myapp.com/marketplace/${item.id}`,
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

  const Sobmit = () => {
    navigation.navigate('myeditAds', { item: item })
  }

  const closemodal = () => {
    setmodalVisible(!modalVisible)
  }

  const Sobmitdelete = () => {
    setmodalVisible(!modalVisible)
    dispatch(LoadingAction(true));
    MyAdsDeleteModel(item.id, Apitoken, Userphone, (success) => {
      setsuccessvisible(!successvisible);
      dispatch(LoadingAction(false));
    })
  }

  return {
    lang,
    Sobmit,
    item,
    closemodal,
    modalVisible,
    setmodalVisible,
    time,
    img,
    Sobmitdelete,
    successvisible
  };
};
