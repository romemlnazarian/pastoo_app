import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ListCityModel } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { cityProps, imageuploadProps, marketTabProps, } from '../../PropsType/PropsType';
import { ToastFunction } from '../../Components/Toast/toast';
import { MyAdsEditModel } from '../../Model/MyAdsModel/MyAdsEditModel';
import { ImageUploadModel } from '../../Model/ImageUploadModel/ImageUploadModel';
import { MarketTabModel } from '../../Model/marketModel/MarketTabModel';
import { pickerData } from '../../StaticData/StaticData';
import ImageUploader from '../../Api/ImageKit';
import { MyAdsSetImageModel } from '../../Model/MyAdsModel/MyAdsSetImageModel';
import { MyEditSetCategoryModel } from '../../Model/MyAdsModel/MyEditSetCategoryModel';

const options: any = {
  fileName: 'name',
  includeBase64: true,
};

export const MyAdsEditLogic = (route: any) => {
  const { lang, Apitoken, Userphone, statedata, dispatch } = useRedux();
  const item = route?.route?.params.item
  const phonedata = item.phone.split("-")
  const { conditiontab } = pickerData();
  const navigation = useNavigation();
  const [visiblemodal, setvisiblemodal] = useState(false);
  const [visiblemodalpan, setvisiblemodalpan] = useState(false);
  const [state, setState] = useState<any>(item.image);
  const [indexval, setindexval] = useState<number | undefined>();
  const [image, setimage] = useState<string | undefined>();
  const [Title, setTitle] = useState<string>(item.title);
  const [Phone, setPhone] = useState<string>(phonedata[1]);
  const [Price, setPrice] = useState<string>(item.price);
  const [category, setcategory] = useState<string>(item.category[1]);
  const [condition, setcondition] = useState<string>(item.condition);
  const [Discription, setDiscription] = useState<string>(item.description);
  const [country, setcountry] = useState<string>(item.state);
  const [city, setcity] = useState<string>(item.city);
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [hidecity, sethidecity] = useState<boolean>(false);
  const [stateTrue, setstateTrue] = useState<string>(item.status);
  const [successvisible, setsuccessvisible] = useState<boolean>(false);
  const [imagetoken, setimagetoken] = useState<imageuploadProps | undefined>();
  const [active, setactive] = useState<boolean>(false);
  const [categorytab, setcategorytab] = useState<marketTabProps[]>([]);

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.free_ad,
      title: false,
    });
  }, []);

  useEffect(() => {
    MarketTabModel(lang, Apitoken, Userphone, async result => {
      const res = await result.filter(p => p.name != 'all');
      setcategorytab(res);
    }, error => {
      console.error(error);
    });
    ImageUploadModel(Apitoken, Userphone, result => {
      setimagetoken(result);
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const Camera = () => {
    setvisiblemodal(!visiblemodal);
    launchCamera(options, async (response: any) => {
      if (response.didCancel) {
        console.log('cancel')
      } else {
        setactive(true);
        // console.log('res====>',response?.assets[0])
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );
        await uploader.uploadFile(response?.assets[0]).then(data => {
          setactive(false);
          setState((el: any) => {
            return [...el, data];
          });
        }),
          (err: any) => {
            setactive(false);
            console.error('uploader >>>>', err);
          };
      }
    });
  };

  const Galery = () => {
    setvisiblemodal(!visiblemodal);
    launchImageLibrary(options, async (response: any) => {
      if (response.didCancel) {
        console.log('cancel')

      } else {
        setactive(true);
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );

        await uploader.uploadFile(response?.assets[0]).then(data => {
          setactive(false);
          setState((el: any) => {
            return [...el, data];
          });
        }),
          (err: any) => {
            setactive(false);
            console.error('uploader >>>>', err);
          };
      }
    });
  };
  const Sobmitcamera = () => {
    setvisiblemodal(!visiblemodal);
  };

  const Closemodal = () => {
    setvisiblemodal(!visiblemodal);
  };

  const filterdata = (val: string) => {
    // console.warn('val',val)
    const array = state?.filter((p: any) => p.fileId != val);
    setState(array);
  };

  const zoom = (val: string, index: number) => {
    setvisiblemodalpan(!visiblemodalpan);
    setimage(val);
    setindexval(index);
  };

  const selectCountry = (val: string) => {
    dispatch(LoadingAction(true));
    setcountry(val);
    ListCityModel(lang, val, success => {
      setDatacity(success);
      dispatch(LoadingAction(false));
      sethidecity(true);
    });
  };

  const cancel = () => {
    setvisiblemodalpan(false);
  };

  const onSobmit = async () => {
    dispatch(LoadingAction(true));
    // console.log(
    //   '====>',typeof([lang == 'fa' ? 'همه' : 'all',category])
    // );
    if (
      Title == '' ||
      category == '' ||
      country == '' ||
      city == '' ||
      Phone == '' ||
      condition == '' ||
      Price == '' ||
      Discription == ''
    ) {
      dispatch(LoadingAction(false));
      ToastFunction(Language.error, Language.field, 'error');
    } else if (state.length <= 1) {
      dispatch(LoadingAction(false));
      ToastFunction(Language.error, Language.imageEror, 'error');
    } else {
      const date = await Math.floor(new Date().getTime() / 1000);
      await MyAdsEditModel(
        item.id,
        stateTrue,
        statedata[1].country,
        country,
        city,
        `61-${Phone}`,
        'test',
        '0',
        '0',
        condition,
        date.toString(),
        '0',
        Discription,
        Price,
        Title,
        Apitoken,
        Userphone,
        async res => {
          console.log('resssssssssssss', res)
          await MyAdsSetImageModel(
            res.marketplaceId,
            state,
            Apitoken,
            Userphone,
            success => {
              MyEditSetCategoryModel(
                Apitoken,
                Userphone,
                res.marketplaceId,
                [lang == 'fa' ? 'همه' : 'all', category],
                success => {
                  dispatch(LoadingAction(false));
                  setsuccessvisible(!successvisible);
                },
              );
            },
          );


        },
      );
    }
  };

  return {
    lang,
    onSobmit,
    Camera,
    Galery,
    Sobmitcamera,
    Closemodal,
    visiblemodal,
    state,
    filterdata,
    zoom,
    image,
    indexval,
    visiblemodalpan,
    cancel,
    setDiscription,
    setPhone,
    setPrice,
    setTitle,
    statedata,
    selectCountry,
    cityData,
    setcity,
    setcategory,
    setcondition,
    hidecity,
    setsuccessvisible,
    successvisible,
    active,
    categorytab,
    conditiontab,
    setcountry,
    city,
    category,
    item,
    phonedata
  };
};
