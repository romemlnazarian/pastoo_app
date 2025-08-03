import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { ListCityModel, ListStateModel } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { stateProps, imageuploadProps, cityProps, objectinput, } from '../../PropsType/PropsType';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import ImageUploader from '../../Api/ImageKit';
import { RegxName, RegxMobile, RegxAddress, RegxDiscription } from '../../Model/DataValidation/DataVaidationRegx';
const options: any = {
  fileName: 'name',
  includeBase64: true,
};

export const BusinessCreateLogic = (route: any) => {
  const { Direction, lang, backHandle, Country, dispatch } = useRedux();
  const navigation = useNavigation();
  const { Styles } = StyleComponent();
  const categorydata = route?.route?.params?.category;
  const adsitem = route?.route?.params?.item
  const catdata = categorydata?.slice(1);
  const [Textinput, setTextinput] = useState<objectinput>({

    id: adsitem?.id == undefined ? '' : adsitem?.id,
    name_fa: adsitem?.name_fa == undefined ? '' : adsitem?.name_fa,
    name: adsitem?.name == undefined ? '' : adsitem?.name,
    manager: adsitem?.manager == undefined ? '' : adsitem?.manager,
    staff: adsitem?.staff == undefined ? '' : adsitem?.staff,
    phone: adsitem?.phone == undefined ? '' : adsitem?.phone,
    address: adsitem?.address == undefined ? '' : adsitem?.address,
    abn: adsitem?.abn == undefined ? '' : adsitem?.abn,
    acn: adsitem?.acn == undefined ? '' : adsitem?.acn,
    state: adsitem?.state == undefined ? '' : adsitem?.state,
    state_fa: adsitem?.state_fa == undefined ? '' : adsitem?.state_fa,
    city: adsitem?.city == undefined ? '' : adsitem?.city,
    city_fa: adsitem?.city_fa == undefined ? '' : adsitem?.city_fa,
    category: adsitem?.category[1] == undefined ? '' : adsitem?.category[1],
    discription: adsitem?.description == undefined ? '' : adsitem?.description,
    discription_fa: adsitem?.description_fa == undefined ? '' : adsitem?.description_fa,
    lat: adsitem?.lat == undefined ? '' : adsitem?.lat,
    lng: adsitem?.long == undefined ? '' : adsitem?.long

  });

  const [StateData, setStateData] = useState<stateProps[]>([]);
  const [StateAllData, setStateAllData] = useState<stateProps[]>([]);
  const [totalcity, settotalcity] = useState<cityProps[]>([]);
  const [disable, setdisable] = useState<boolean>(false);
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [visiblemodal, setvisiblemodal] = useState(false);
  const [visiblemodalpan, setvisiblemodalpan] = useState(false);
  const [state, setState] = useState<any[]>(adsitem?.image == undefined ? [] : adsitem?.image);
  const [logo, setlogo] = useState<any[]>(adsitem?.logo == undefined ? [] : adsitem?.logo);
  const [indexval, setindexval] = useState<number | undefined>();
  const [image, setimage] = useState<string | undefined>();
  const [imagetoken, setimagetoken] = useState<imageuploadProps | undefined>();
  const [active, setactive] = useState<boolean>(false);
  const [activelogo, setactivelogo] = useState<boolean>(false);

  const [count, setcount] = useState<number>();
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
    console.log("Business logic in line 81 Textinput >> ", Textinput);
    console.log("Business logic in line 81 Country >> ", Country);

    ListStateModel("all", '', Country, state => {

      console.log("RegisterBusinessLogic in line 58 state >> ", state);
      state.sort((a: { rank: number }, b: { rank: number }) => {
        return b.rank - a.rank;
      });
      console.log("RegisterBusinessLogic in line 62 state >> ", state);
      var temp = state.filter(state_item => state_item.language == lang)
      setStateAllData(state);
      setStateData(temp);
    });
  }, []);

  const inputbtn = (key: string, value: any) => {
    setTextinput((e: any) => {
      return { ...e, [key]: value };
    });
  };

  const categorybtn = (val: string) => {
    const catarray = ['all', val]
    inputbtn('category', catarray)
  }

  const Camera = () => {
    setvisiblemodal(!visiblemodal);
    launchCamera(options, async (response: any) => {
      if (response.didCancel) {
        console.log('cancel');
      } else {
        // console.log('res====>',response?.assets[0])
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );
        if (count == 1) {
          setactivelogo(true);
          await uploader.uploadFile(response?.assets[0]).then((data: any) => {
            setactivelogo(false);
            setlogo((el: any) => {
              return [...el, { thumbnailUrl: data.thumbnailUrl, url: data.url, fileId: data.fileId }];
            });
          }),
            (err: any) => {
              setactivelogo(false);
              console.error('uploader >>>>', err);
            };
        } else {
          setactive(true);
          await uploader.uploadFile(response?.assets[0]).then((data: any) => {
            setactive(false);
            setState((el: any) => {
              return [...el, { thumbnailUrl: data.thumbnailUrl, url: data.url, fileId: data.fileId }];
            });
          }),
            (err: any) => {
              setactive(false);
              console.error('uploader >>>>', err);
            };
        }
      }
    });
  };

  const Galery = () => {
    setvisiblemodal(!visiblemodal);
    launchImageLibrary(options, async (response: any) => {
      if (response.didCancel) {
        console.log('cancel');
      } else {
        const uploader = await new ImageUploader(
          imagetoken?.signature,
          imagetoken?.token,
        );

        if (count == 1) {
          setactivelogo(true);
          await uploader.uploadFile(response?.assets[0]).then((data: any) => {
            setactivelogo(false);
            setlogo((el: any) => {
              return [...el, { thumbnailUrl: data.thumbnailUrl, url: data.url, fileId: data.fileId }];
            });
          }),
            (err: any) => {
              setactivelogo(false);
              console.error('uploader >>>>', err);
            };
        } else {
          setactive(true);
          await uploader.uploadFile(response?.assets[0]).then((data: any) => {
            setactive(false);
            setState((el: any) => {
              return [...el, { thumbnailUrl: data.thumbnailUrl, url: data.url, fileId: data.fileId }];
            });
          }),
            (err: any) => {
              setactive(false);
              console.error('uploader >>>>', err);
            };
        }
      }
    });
  };
  const Sobmitlogo = () => {
    setcount(1);
    setvisiblemodal(!visiblemodal);
  };
  const Sobmitimage = () => {
    setcount(0);
    setvisiblemodal(!visiblemodal);
  };
  const Closemodal = () => {
    setvisiblemodal(!visiblemodal);
  };

  const filterdata = (val: number, count: number) => {
    if (count == 1) {
      const array = logo?.filter(p => p.fileId != val);
      setlogo(array);
    } else {
      const array = state?.filter(p => p.fileId != val);
      setState(array);
    }
  };

  const zoom = (val: string, index: number) => {
    setvisiblemodalpan(!visiblemodalpan);
    setimage(val);
    setindexval(index);
  };

  const cancel = () => {
    setvisiblemodalpan(false);
  };

  const selectCity = (val: string) => {
    dispatch(LoadingAction(true));
    ListCityModel('all', val, cityList => {
      console.log("business create logic in line 211 >> city list>", cityList);

      var finaldata = cityList.filter(city => city.language == lang);
      console.log("business create logic in line 211 >> finaldata >> ", finaldata);
      setDatacity(finaldata);
      settotalcity(cityList);
    });

    var state_name = StateAllData.filter((state: { name: any; }) => state.name == val);
    var state_name_fa = state_name.filter(state_item => state_item.language == "fa");
    var state_name_en = state_name.filter(state_item => state_item.language == "en");
    inputbtn('state_fa', state_name_fa[0].label);
    inputbtn('state', state_name_en[0].label);

    console.log('state_fa', state_name_fa[0].label);
    console.log('state', state_name_en[0].label);

    dispatch(LoadingAction(false));
  };

  const sobmitcity = (val: string) => {

    var city_name = totalcity.filter((city: { name: any; }) => city.name == val);
    var city_name_en = city_name.filter((city: { language: string; }) => city.language == "en");
    var city_name_fa = city_name.filter((city: { language: string; }) => city.language == "fa");
    inputbtn('city_fa', city_name_fa[0].label);
    inputbtn('city', city_name_en[0].label);

  };

  const locationbtn = (val: any) => {
    const loc = JSON.parse(val)
    inputbtn('lat', loc.lat)
    inputbtn('lng', loc.lng)

  }


  const sobmit = () => {

    if (!RegxName.fa.test(Textinput.name_fa)) {
      ToastFunction(
        Language.error,
        Language.persion_name_reg,
        'error',
      );
    } else if (!RegxName.en.test(Textinput.name)) {
      ToastFunction(
        Language.error,
        Language.english_name_reg,
        'error',
      );
    } else if (!RegxMobile.au.en.test(Textinput.phone)) { //TODO: peyman check country var 
      ToastFunction(
        Language.error,
        Language.enter_phone_length,
        'error',
      );
    } else if (Textinput.abn.length < 10) {
      ToastFunction(
        Language.error,
        Language.enter_abn_length,
        'error',
      );
    } else if (logo.length < 0) {
      ToastFunction(Language.error, Language.logo, 'error');
    } else if (state.length <= 1) {
      ToastFunction(Language.error, Language.imageEror, 'error');
    } else if (!RegxAddress.en.test(Textinput.address)) {
      console.log("BusinessCreateLogic Data validation address >> ", Textinput.address);
      ToastFunction(
        Language.error,
        Language.english_address_reg,
        'error',
      );
    } else if (!RegxDiscription.fa.test(Textinput.discription_fa)) {
      ToastFunction(
        Language.error,
        Language.persion_discriotion_reg,
        'error',
      );

    } else if (!RegxDiscription.en.test(Textinput.discription)) {
      ToastFunction(
        Language.error,
        Language.english_discription_reg,
        'error',
      );

    } else if (Textinput.discription == '' && Textinput.discription_fa == '') {
      ToastFunction(
        Language.error,
        Language.discription_eror,
        'error',
      );
    } else {
      navigation.navigate('businessfurtherinformation', { item: Textinput, image: state, logo: logo, adsitem: adsitem == undefined ? '' : adsitem })
    }
  };

  return {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    disable,
    cityData,
    categorydata,
    selectCity,
    Camera,
    Galery,
    Sobmitlogo,
    active,
    state,
    filterdata,
    zoom,
    visiblemodal,
    visiblemodalpan,
    indexval,
    image,
    Closemodal,
    cancel,
    logo,
    Sobmitimage,
    activelogo,
    sobmit,
    inputbtn,
    StateData,
    catdata,
    sobmitcity,
    categorybtn,
    adsitem,
    Textinput,
    locationbtn
  };
};
