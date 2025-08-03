import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import ShareIcon from 'react-native-vector-icons/Ionicons';
import Heart from 'react-native-vector-icons/AntDesign';
import color from '../../Utils/Color';
import Share from 'react-native-share';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { StyleComponent } from '../../Utils/Styles';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { JobSearchModel } from '../../Model/JobModel/JobSearchModel';
import { JobProps } from '../../PropsType/PropsType';
import { JobFavoritesModel } from '../../Model/JobModel/JobFavoritesModel';
import { JobFavoritesDelete } from '../../Model/JobModel/JobFavoritesDelete';
import { ToastFunction } from '../../Components/Toast/toast';
import { BackHandleAction } from '../../Redux/Action/InitAction';
const fs = RNFetchBlob.fs;
import RNFetchBlob from 'rn-fetch-blob';
var moment = require('moment-jalaali');
export const FindjobDetailLogic = (route: any) => {
  const { Styles } = StyleComponent();
  const { lang, AccessKey, SecretKey, SessionToken, Apitoken, Userphone, backHandle, Bookmark, dispatch } = useRedux();
  const item = route.route.params.dataitem;
  const navigation = useNavigation();

  const [changepage, setchangepage] = useState<string>('job');
  const [Color, setColor] = useState<string>('lightgray');
  const [datajob, setdatajob] = useState<JobProps[] | null>(null);
  const [datafave, setdatafave] = useState<string>('');
  const dateEnglish = moment.unix(item._source?.creation_date.S).format('DD/MM/YYYY');
  const datepersion = moment.unix(1466760005).format(' jYYYY/jMM/jD');
  const expier = item._source?.expiry_date.S;
  let x = Number(expier);
  const ExpiryDate = new Date(x).getDay();

  useEffect(() => {
    navigation.setOptions({
      title: false,
      pervious: (
        <ShareIcon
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
      costumeBack: () => back(),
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
  };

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
    // dispatch(LoadingAction(true));

    console.log("FindjobDetailLogic in line Item >> ", item._source.category);

    console.log("FindjobDetailLogic in line 28 item >>",item._source.logo.L[0].M.url.S);

    JobSearchModel(
      lang,
      AccessKey,
      SecretKey,
      SessionToken,
      item._source?.category.L[1].S, //TODO: check it 
      data => {
        dispatch(LoadingAction(false));
        setdatajob(data);
        return;
      },
      err => { },
    );
  }, []);

  useEffect(() => {
    let isMounted = true;
    if (isMounted) {
      for (let index = 0; index < Bookmark?.job.length; index++) {
        if (Bookmark?.job[index].id == item._source?.id.S) {
          setdatafave(Bookmark.job[index].id);
          setColor(color.blue);
        }
      }
    }
    return () => {
      isMounted = false;
    };
  }, []);
  const sharebtn = async () => {
    let imagePath: any = null;
    RNFetchBlob.config({
      fileCache: true,
    })
      .fetch('GET', item._source.logo.L[0].M.url.S)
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
          message: `${item?.title?.S},https://www.myapp.com/job/${item.id.S}`,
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

  const changepagebtn = (item: string) => {
    setchangepage(item);
  };

  const favebtn = () => {
    if (datafave != '') {
      JobFavoritesDelete(datafave, Apitoken, Userphone, () => {
        setColor('lightgray');
        ToastFunction(
          Language.success,
          Language.favoritebusinessdelete,
          'success',
        );
        navigation.navigate('DrawerTab', { screen: 'home' });
      },
        error => {
          console.error(error);
        }
      );
      return;
    } else {
      JobFavoritesModel(
        item._source?.id.S,
        item._source?.business.S,
        item._source?.title.S,
        item._source?.state.S,
        item._source?.city.S,
        item._source?.type_cooperation.S,
        item._source.logo.L[0].M.url.S,
        Apitoken,
        Userphone,
        result => {
          setColor(color.blue);
          ToastFunction(Language.success, Language.favoritebusiness, 'success');
          navigation.navigate('DrawerTab', { screen: 'home' });
        },
        error => {
          console.error(error);
        }
      );
    }
  };

  const Sobmit = (item: JobProps) => {
    navigation.navigate('findjobDetail', { dataitem: item });
  };

  return {
    lang,
    Sobmit,
    changepagebtn,
    item,
    changepage,
    dateEnglish,
    datepersion,
    ExpiryDate,
    datajob,
    Styles,
  };
};
