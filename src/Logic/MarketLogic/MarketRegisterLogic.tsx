import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ListCityModel, ListStateModel } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { cityProps, imageuploadProps, marketTabProps, marketplaceObjectProps, conditionProps, stateProps } from '../../PropsType/PropsType';
import { ImageUploadModel } from '../../Model/ImageUploadModel/ImageUploadModel';
import { MarketTabModel } from '../../Model/marketModel/MarketTabModel';
import ImageUploader from '../../Api/ImageKit';
import { ToastFunction } from '../../Components/Toast/toast';
import { MarketRegisterModel } from '../../Model/marketModel/MarketRegisterModel';
import { MarketRegiserImageModel } from '../../Model/marketModel/MarketRegiserImageModel';
import { MarketCategoryModel } from '../../Model/marketModel/MarketCategoryModel';
import { RegxMobile, RegxName } from '../../Model/DataValidation/DataVaidationRegx';


const options: any = {
  fileName: 'name',
  includeBase64: true,
};

export const MarketRegisterLogic = (route: any) => {

  const { Direction, lang, Apitoken, Userphone, Country, Global, dispatch } = useRedux();
  const navigation = useNavigation();
  const [visiblemodal, setvisiblemodal] = useState(false);
  const [visiblemodalpan, setvisiblemodalpan] = useState(false);
  const [indexval, setindexval] = useState<number | undefined>();
  const [image, setimage] = useState<any[]>([]);
  const [category, setcategory] = useState<[]>([]);
  const [condition, setcondition] = useState<conditionProps[]>([]);
  const [StateData, setStateData] = useState<stateProps[]>([]);
  const [city, setcity] = useState<string>('');
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [successvisible, setsuccessvisible] = useState<boolean>(false);
  const [imagetoken, setimagetoken] = useState<imageuploadProps | undefined>();
  const [active, setactive] = useState<boolean>(false);
  const [categorytab, setcategorytab] = useState<marketTabProps[]>([]);

  const [stateValue, setstateValue] = useState<any>('');
  const [cityValue, setcityValue] = useState<any>('');
  const [statusValue, setstatusValue] = useState<any>('');
  const [categoryValue, setcategoryValue] = useState<any>('');


  const [Textinput, setTextinput] = useState<marketplaceObjectProps>({
    title: '',
    category: [],
    condition: '',
    price: '',
    phone: '',
    state: '',
    state_fa: '',
    city: '',
    city_fa: '',
    discription: '',
    address: '',
    lat: '',
    lng: ''
  });

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.free_ad,
      title: false,
    });
  }, []);


  const inputbtn = (key: string, value: any) => {
    setTextinput((e: any) => {
      return { ...e, [key]: value };
    });
  };

  const selectcateory = (val: any) => {
    console.log('register Marketplace in line 78 categorybtn >> ', val);
    const catarray = ['all', val.name];
    setcategoryValue(val.label);
    inputbtn('category', catarray);
  }


  useEffect(() => {

    let isMounted = true;
    if (isMounted) {

      MarketTabModel(lang, Apitoken, Userphone, async category_list => {
        const res = category_list.filter(p => p.name != 'all');

        setcategorytab(res);
      }, error => {
        console.error(error);
      });

      //TODO:  stateList 
      ListStateModel(lang, '', Country, state => {
        setStateData(state);
        console.log('marketplace register in line 92 StateData>>', StateData);
      });

      setcondition(Global.const.market_condition.sort((a: { rank: number }, b: { rank: number }) => {
        return b.rank - a.rank;
      }));

      ImageUploadModel(Apitoken, Userphone, image_token => {
        setimagetoken(image_token);
      });
    }
    return () => { isMounted = false }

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
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );
        await uploader.uploadFile(response?.assets[0]).then(data => {
          setactive(false);
          setimage((el: any) => {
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
        // insert code
        //TODO: check this code
      } else {
        setactive(true);
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );

        await uploader.uploadFile(response?.assets[0]).then(data => {
          setactive(false);
          setimage((el: any) => {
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
    const array = image?.filter(p => p.fileId != val);
    setimage(array);
  };

  const zoom = (val: string, index: number) => {
    setvisiblemodalpan(!visiblemodalpan);
    setimage(val);
    setindexval(index);
  };

  const selectState = (val: any) => {

    dispatch(LoadingAction(true));

    inputbtn('state', val.name);
    setstateValue(val.label);

    setcityValue("");
    ListCityModel(lang, val.name, city => {
      if (city.length > 0) {
        city.sort((a: { rank: number }, b: { rank: number }) => {
          return b.rank - a.rank;
        });
        setDatacity(city);
      }

    });
    dispatch(LoadingAction(false));
  }

  const selectstatus = (val: any) => {
    console.log("selectstatus val >>", val);
    console.log("selectstatus val[lang] >>", val[lang]);

    setstatusValue(val[lang]);

    inputbtn('condition', val.name);
  }
  const selectcity = (val: any) => {
    dispatch(LoadingAction(true));
    setcityValue(val.label);
    inputbtn('city', val.name);
    dispatch(LoadingAction(false));
  };

  const locationbtn = (val: any) => {
    const loc = JSON.parse(val)
    inputbtn('lat', loc.lat)
    inputbtn('lng', loc.lng)
  }

  const cancel = () => {
    setvisiblemodalpan(false);
  };

  const onSobmit = async () => {
    dispatch(LoadingAction(true));

    if (!RegxName.fa.test(Textinput.title) && !RegxName.en.test(Textinput.title)) {
      ToastFunction(
        Language.error,
        Language.persion_name_reg,
        'error',
      );
      return;
    }
    if (image.length <= 0) {
      ToastFunction(
        Language.error,
        Language.imageEror,
        'error',
      );
      return;
    }
    if (Textinput.category.length <= 0) {
      ToastFunction(
        Language.error,
        Language.select_category,
        'error',
      );
      return;
    }
    if (Textinput.condition == "") {
      ToastFunction(
        Language.error,
        Language.select_condition,
        'error',
      );
      return;
    }
    if (Textinput.price == "") {
      ToastFunction(
        Language.error,
        Language.price_reg,
        'error',
      );
      return;
    }
    if (!RegxMobile.au.en.test("61-" + Textinput.phone)) { //TODO: peyman check country var 
      ToastFunction(
        Language.error,
        Language.enter_phone_length,
        'error',
      );
      return;
    }
    if (Textinput.state == "") {
      ToastFunction(
        Language.error,
        Language.select_state,
        'error',
      );
      return;
    }
    if (Textinput.city == "") {
      ToastFunction(
        Language.error,
        Language.select_city,
        'error',
      );
      return;
    }

    if (Textinput.address == "") {
      ToastFunction(
        Language.error,
        Language.address_reg,
        'error',
      );
      return;
    }
    if (Textinput.discription == "") {
      ToastFunction(
        Language.error,
        Language.discription_eror,
        'error',
      );
      return;
    }

    await MarketRegisterModel(
      Apitoken,
      Userphone,
      Country,
      Textinput.state,
      Textinput.city,
      "61-" + Textinput.phone,
      Textinput.address,
      Textinput.lat,
      Textinput.lng,
      Textinput.condition,
      Textinput.discription,
      Textinput.price,
      Textinput.title,
      async res => {
        for (let index = 0; index < image.length; index++) {
          await MarketRegiserImageModel(
            Apitoken,
            Userphone,
            res.marketplaceId,
            image[index],
            success => { },
          );
        }
        await MarketCategoryModel(
          Apitoken,
          Userphone,
          res.marketplaceId,
          Textinput.category[1],
          success => { },
        );
        await MarketCategoryModel(
          Apitoken,
          Userphone,
          res.marketplaceId,
          'all',
          success => {
            dispatch(LoadingAction(false));
            setsuccessvisible(!successvisible);
          },
        );
      },
    );

  };

  return {
    Direction,
    lang,
    onSobmit,
    Camera,
    Galery,
    Sobmitcamera,
    Closemodal,
    visiblemodal,
    filterdata,
    zoom,
    image,
    indexval,
    visiblemodalpan,
    cancel,
    cityData,
    setcity,
    setcategory,
    setsuccessvisible,
    successvisible,
    active,
    categorytab,
    city,
    category,
    inputbtn,
    Textinput,
    Global,
    condition,
    locationbtn,
    StateData,
    stateValue,
    cityValue,
    statusValue,
    categoryValue,
    selectState,
    selectcity,
    selectstatus,
    selectcateory
  };
};
