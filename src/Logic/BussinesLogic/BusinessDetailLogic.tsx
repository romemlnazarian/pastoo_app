import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import Share from 'react-native-share';
import { BusinessComment } from '../../PropsType/PropsType';
import { BusinessRatemodel } from '../../Model/BusinessModel/BusinessRatemodel';
import { BusinessCommentModel } from '../../Model/BusinessModel/BusinessCommentModel';
import color from '../../Utils/Color';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { BussinesFavoritesModel } from '../../Model/BusinessModel/BussinesFavoritesModel';
import { BusinessDeleteFavoritesModel } from '../../Model/BusinessModel/BusinessDeleteFavoritesModel';
import { UserFavorites } from '../../Model/FavoritesModel/UserFavorites';
import { BookMarkAction } from '../../Redux/Action/BookMarkAction';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
const fs = RNFetchBlob.fs;
import RNFetchBlob from 'rn-fetch-blob';

export const BusinessDetailLogic = (route: any) => {
  const { Direction, lang, Apitoken, Userphone, backHandle, profile, Bookmark, dispatch } = useRedux();
  const navigation = useNavigation();
  const { Styles, Height } = StyleComponent();
  const item = route?.route?.params.businessItem;
  const [hide, sethide] = useState<boolean>(false);
  const [rate, setrate] = useState<number>(0);
  const [textcomment, setcomment] = useState<string>('');
  const [Color, setColor] = useState<string>('white');
  const [likeCount, setlikeCount] = useState<number>(0);
  const [dislikeCount, setdisikeCount] = useState<number>(0);
  const [base, setbase] = useState<string>('');
  const [showAllComent, setShowAllComent] = useState<boolean>(false);
  const [comentdata, setcomentdata] = useState<any[]>([]);
  const [Onecomentdata, setOnecomentdata] = useState<any[]>([]);
  const [datafave, setdatafave] = useState<string>('');
  useBackHandler(onBackPress);
  function onBackPress() {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    }
    if (hide) {
      sethide(false);
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  }

  const img: any = [];
  for (let i = 0; i < item?._source?.image?.L?.length; i++) {
    img.push(item._source?.image.L[i].M.url.S);
  }
  useEffect(() => {
    console.log("businessDetaillogic in line 58 >> ", Bookmark?.business[0].id)
    let isMounted = true;
    if (isMounted) {
      for (let index = 0; index < Bookmark?.business?.length; index++) {
        if (Bookmark?.business[index].id == item?._source?.id?.S) {
          setdatafave(Bookmark?.business[index].id);
          setColor(color.blue);
        }
      }
    }
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    
    let isMounted = true;
    if (isMounted) {
      const comentdatas = [];
      const Onecoment = [];
      for (let i = 0; i < item?._source?.user_comment?.L.length; i++) {
        item._source.user_comment.L[i].M.id = i;
        let itemComment = {
          ...item._source.user_comment.L[i].M,
          like: 'none',
          countLike: 0,
          countdisLike: 0,
        };
        comentdatas.push(itemComment);

        if (i == 0) {
          Onecoment.push(itemComment);
        }
      }
      setcomentdata(comentdatas);
      setOnecomentdata(Onecoment);
    }
    return () => {
      isMounted = false;
    };
  }, []);

  const Sobmit = () => {
    navigation.navigate('businessinformation', { information: item });
  };

  const sharebtn = async () => {
    console.log("BusinessDetailLogic in line 104 logo >> ", item?._source?.logo);
    let imagePath: any = null;
    RNFetchBlob.config({
      fileCache: true,
    })
   
      .fetch('GET', item?._source?.logo?.S)
      .then((resp: any) => {
        // console.log(resp)
        imagePath = resp.path();
        return resp.readFile('base64');
      })
      .then((base64Data: string) => {
        // here's base64 encoded image
        setbase(base64Data);
        var imageUrl = 'data:image/png;base64,' + base64Data;
        let shareImage = {
          title: item?._source?.name?.M[lang]?.S,
          message: `${item?._source?.name?.M[lang]?.S},https://www.myapp.com/bussiness/${item?._source?.id?.S}`,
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

  const favebtn = () => {
    if (datafave != '') {
      setColor(color.white);
      BusinessDeleteFavoritesModel(datafave, Apitoken, Userphone, () => {
        UserFavorites(Apitoken, Userphone, result => {
          console.log("Business Detail Logic >> ", result);
          dispatch(BookMarkAction(result));
        });
      });
      return;
    } else {
      try {
        setColor(color.blue);

        BussinesFavoritesModel(
          item?._source?.id?.S,
          item?._source?.name?.M[lang]?.S,
          item?._source?.state?.M[lang]?.S,
          item?._source?.city?.M[lang]?.S,
          item?._source?.rank?.N,
          item?._source?.logo?.S,
          Apitoken,
          Userphone,
          result => {
            UserFavorites(Apitoken, Userphone, result => {
              console.log("Business Detail Logic >> ", result);
              dispatch(BookMarkAction(result));
            });
          },
        );
      } catch (error) {
        console.error("BusinessDetailLogic in line 169 error >> ", error)
      }
    }
  };

  const ratebusines = async (val: number) => {
    const rate: number = await Math.ceil(val);
    setrate(rate);
  };

  const btncoment = async () => {
    dispatch(LoadingAction(true));
    if (rate == 0) {
      ToastFunction(Language.error, Language.rankeror, 'error');
    } else if (textcomment == '' && rate !== 0) {
      BusinessRatemodel(
        Apitoken,
        Userphone,
        rate,
        item?._source?.id?.S,
        item?._source?.user?.S,
        success => {
          dispatch(LoadingAction(false));
          ToastFunction('', Language.success, 'success');
        },
      );
    } else {
      const coment: BusinessComment = {
        user: Userphone,
        name: profile.name == '' ? Language.unknown : profile.name,
        Last_name: profile.lastname == '' ? '' : profile.lastname,
        date_time: 11,
        avatar:
          'https://secure.gravatar.com/avatar/3ffa7eff379afa789357e2ca7bddc2e7?d=https://app.zeplin.io/img/emotars/emotarHamster.png',
        rank: rate,
        text: textcomment,
      };

      await BusinessCommentModel(
        lang,
        Apitoken,
        Userphone,
        coment,
        item?._source?.id?.S,
        item?._source?.user?.S,
        success => {
          dispatch(LoadingAction(false));
          ToastFunction(Language.success, Language.successcomment, 'success');
          sethide(false);
        },
      );
    }
  };

  const likebtnsobmit = (index: number) => {
    let comentdatas = [...comentdata];
    let Onecoment = [...Onecomentdata];
    if (index == 0 && showAllComent === true) {
      if (comentdatas[index].like === 'none') {
        comentdatas[index].like = 'like';
        comentdatas[index].countLike = comentdatas[index].countLike + 1;

        Onecoment[index].like = 'like';
        Onecoment[index].countLike = Onecoment[index].countLike + 1;
      }
      if (comentdatas[index].like === 'dislike') {
        comentdatas[index].like = 'like';
        comentdatas[index].countLike = comentdatas[index].countLike + 1;
        comentdatas[index].countdisLike = comentdatas[index].countdisLike - 1;

        Onecoment[index].like = 'like';
        Onecoment[index].countLike = Onecoment[index].countLike + 1;
        Onecoment[index].countdisLike = Onecoment[index].countdisLike - 1;
      }
    } else {
      if (comentdatas[index].like === 'none') {
        comentdatas[index].like = 'like';
        comentdatas[index].countLike = comentdatas[index].countLike + 1;
      }
      if (comentdatas[index].like === 'dislike') {
        comentdatas[index].like = 'like';
        comentdatas[index].countLike = comentdatas[index].countLike + 1;
        comentdatas[index].countdisLike = comentdatas[index].countdisLike - 1;
      }
    }
    setcomentdata([...comentdatas]);
    setOnecomentdata([...Onecoment]);

  };

  const dislikebtnsobmit = (index: number) => {
    let comentdatas = [...comentdata];
    let Onecoment = [...Onecomentdata];
    if (index == 0 && showAllComent === true) {
      if (comentdatas[index].like === 'none') {
        comentdatas[index].like = 'dislike';
        comentdatas[index].countdisLike = comentdatas[index].countdisLike + 1;

        Onecoment[index].like = 'dislike';
        Onecoment[index].countdisLike = Onecoment[index].countdisLike + 1;
      }
      if (comentdatas[index].like === 'like') {
        comentdatas[index].like = 'dislike';
        comentdatas[index].countdisLike = comentdatas[index].countdisLike + 1;
        comentdatas[index].countLike = comentdatas[index].countLike - 1;

        Onecoment[index].like = 'dislike';
        Onecoment[index].countdisLike = Onecoment[index].countdisLike + 1;
        Onecoment[index].countLike = Onecoment[index].countLike - 1;
      }
    } else {
      if (comentdatas[index].like === 'none') {
        comentdatas[index].like = 'dislike';
        comentdatas[index].countLike = comentdatas[index].countdisLike + 1;
      }
      if (comentdatas[index].like === 'like') {
        comentdatas[index].like = 'dislike';
        comentdatas[index].countdisLike = comentdatas[index].countdisLike + 1;
        comentdatas[index].countLike = comentdatas[index].countLike - 1;
      }
    }
    setcomentdata([...comentdatas]);
    setOnecomentdata([...Onecoment]);
  };

  return {
    Direction,
    lang,
    Sobmit,
    item,
    hide,
    sethide,
    sharebtn,
    ratebusines,
    setcomment,
    btncoment,
    favebtn,
    Color,
    comentdata,
    Onecomentdata,
    showAllComent,
    setShowAllComent,
    likebtnsobmit,
    dislikebtnsobmit,
    likeCount,
    dislikeCount,
    Styles,
    backHandle,
    profile,
    img,
    Height
  };
};
