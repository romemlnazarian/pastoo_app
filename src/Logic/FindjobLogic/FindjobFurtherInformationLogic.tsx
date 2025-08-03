import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { RegxName } from '../../Model/DataValidation/DataVaidationRegx';
import { stateProps, cityProps, imageuploadProps, FurtherinfoProps, } from '../../PropsType/PropsType';
import { ListCityModel, ListStateModel } from '../../Model/AuthModel/RegisterModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import ImageUploader from '../../Api/ImageKit';
const options: any = {
  fileName: 'name',
  includeBase64: true,
};
export const FindjobFurtherInformationLogic = (route: any) => {
  const { Direction, lang, backHandle, Country, dispatch } = useRedux();
  const navigation = useNavigation();
  const item = route?.route?.params.item
  const skills = route?.route?.params.skills
  const advantages = route?.route?.params.advantages
  const adsjobitem = route?.route?.params?.adsjobitem
  const { Styles } = StyleComponent();
  const [StateData, setStateData] = useState<stateProps[]>([]);
  const [disable, setdisable] = useState<boolean>(false);
  const [totalcity, settotalcity] = useState<cityProps[]>([]);
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [logo, setlogo] = useState<any[]>(adsjobitem?.logo == undefined ? [] : adsjobitem?.logo);
  const [visiblemodal, setvisiblemodal] = useState(false);
  const [activelogo, setactivelogo] = useState<boolean>(false);
  const [visiblemodalpan, setvisiblemodalpan] = useState(false);
  const [image, setimage] = useState<string | undefined>();
  const [indexval, setindexval] = useState<number | undefined>();
  const [imagetoken, setimagetoken] = useState<imageuploadProps | undefined>();

  const [furtherinfo, setfurtherinfo] = useState<FurtherinfoProps>({
    company_name: adsjobitem?.business_fa == undefined ? '' : adsjobitem?.business_fa,
    company_english_name: adsjobitem?.business == undefined ? '' : adsjobitem?.business,
    state: adsjobitem?.state == undefined ? '' : adsjobitem?.state,
    state_fa: adsjobitem?.state_fa == undefined ? '' : adsjobitem?.state_fa,
    city: adsjobitem?.city == undefined ? '' : adsjobitem?.city,
    city_fa: adsjobitem?.city_fa == undefined ? '' : adsjobitem?.city_fa,
    about_company: adsjobitem?.about_business == undefined ? '' : adsjobitem?.about_business,
    email: adsjobitem?.contact_email == undefined ? '' : adsjobitem?.contact_email
  });

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      badge: false,
      Addtext: Language.AddJobs,
    });
  }, []);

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

    ListStateModel(lang, '', Country, state => {
      state.sort((a: { rank: number }, b: { rank: number }) => {
        return b.rank - a.rank;
      });

      var temp = state.filter(state_item => state_item.language == lang)
      setStateData(temp);
    });

  }, []);

  const inputbtn = (key: string, value: any) => {
    setfurtherinfo((e: any) => {
      return { ...e, [key]: value };
    });
  };

  const selectCity = (val: any) => {
    dispatch(LoadingAction(true));

    ListCityModel(lang, val.name, success => {
      setDatacity(success);
      settotalcity(success);
      dispatch(LoadingAction(false));
    });
    inputbtn('state', val.name);

  };

  const sobmitcity = (val: string) => {
    inputbtn('city', val);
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
        setactivelogo(true);
        await uploader.uploadFile(response?.assets[0]).then((data: any) => {
          setactivelogo(false);
          setlogo((el: any) => {
            return [
              ...el,
              {
                thumbnailUrl: data.thumbnailUrl,
                url: data.url,
                fileId: data.fileId,
              },
            ];
          });
        }),
          (err: any) => {
            setactivelogo(false);
            console.error('uploader >>>>', err);
          };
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

        setactivelogo(true);
        await uploader.uploadFile(response?.assets[0]).then((data: any) => {
          setactivelogo(false);

          inputbtn('logo', [
            {
              thumbnailUrl: data.thumbnailUrl,
              url: data.url,
              fileId: data.fileId,
            },
          ]);
        }),
          (err: any) => {
            setactivelogo(false);
            console.error('uploader >>>>', err);
          };
      }
    });
  };
  
  const Sobmitlogo = () => {
    setvisiblemodal(!visiblemodal);
  };

  const filterdata = (val: number) => {
    const array = logo?.filter(p => p.fileId != val);
    setlogo(array);
  };

  const zoom = (val: string, index: number) => {
    setvisiblemodalpan(!visiblemodalpan);
    setimage(val);
    setindexval(index);
  };

  const sobmit = () => {
    console.log(furtherinfo);
    if (
      furtherinfo.company_name == '' ||
      furtherinfo.company_english_name == '' ||
      furtherinfo.state == '' ||
      furtherinfo.city == '' ||
      furtherinfo.about_company == '' 
      || !logo.length
    ) {
      ToastFunction(
        Language.error,
        Language.requirefield,
        'error',
      );

    } else if (!RegxName.fa.test(furtherinfo.company_name)) {
      ToastFunction(
        Language.error,
        Language.persion_company_name_reg,
        'error',
      );
    } else if (!RegxName.en.test(furtherinfo.company_english_name)) {
      ToastFunction(
        Language.error,
        Language.english_Company_name_reg,
        'error',
      );
    } else {
      navigation.navigate('findjobconfirm', { item: item, skills: skills, furtherinfo: furtherinfo, advantages: advantages, logo: logo })
    }
  };
  const Closemodal = () => {
    setvisiblemodal(!visiblemodal);
  };
  const cancel = () => {
    setvisiblemodalpan(false);
  };
  return {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    sobmit,
    inputbtn,
    StateData,
    disable,
    selectCity,
    cityData,
    sobmitcity,
    logo,
    activelogo,
    visiblemodal,
    Sobmitlogo,
    zoom,
    filterdata,
    visiblemodalpan,
    image,
    indexval,
    cancel,
    Camera,
    Galery,
    Closemodal,
    furtherinfo
  };
};
