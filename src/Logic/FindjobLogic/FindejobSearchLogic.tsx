import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { JobFilterModel } from '../../Model/JobModel/JobFilterModel';
import { cityProps } from '../../PropsType/PropsType';
import { ListCityModel } from '../../Model/AuthModel/RegisterModel';
import { ToastFunction } from '../../Components/Toast/toast';

export const FindejobSearchLogic = (route: any) => {
  const { lang, AccessKey, SecretKey, SessionToken, statedata, dispatch } = useRedux();
  const navigation = useNavigation();
  const categoryData = route?.route?.params?.categoryitem;
  const cooperationdata = route?.route?.params?.cooperationitem;
  const Category = categoryData !== undefined && categoryData.length !== 0 ? categoryData[0].category.SS : '';
  const Category_fa = categoryData !== undefined && categoryData.length !== 0 ? categoryData[0].category_fa.SS : '';

  const [Title, setTitle] = useState<string>('');
  const [categorytitle, setcategorytitle] = useState<string>('');
  const [coop, setcoop] = useState<string>('');
  const [country, setcountry] = useState<string>('');
  const [city, setcity] = useState<string>('');
  const [hidecity, sethidecity] = useState<boolean>(false);
  const [cityData, setDatacity] = useState<cityProps[]>([]);

  const finalcategory = lang == 'fa' ? Category_fa : Category;

  const finaldata = [];
  for (let i = 0; i < finalcategory.length; i++) {
    const a = { id: i, name: finalcategory[i], label: finalcategory[i] };
    finaldata.push(a);
  }
  const cooperationfinal = [];

  for (let i = 0; i < cooperationdata.length; i++) {
    const a = {
      id: i,
      name: cooperationdata[i].name,
      label: cooperationdata[i].name,
    };
    cooperationfinal.push(a);
  }
  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.advanced_search,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }
  const selectCountry = (val: string) => {
    dispatch(LoadingAction(true));
    setcountry(val);
    console.log('hi');

    ListCityModel(lang, val, success => {
      console.log({ success });

      setDatacity(success);
      dispatch(LoadingAction(false));
      sethidecity(true);
    });
  };
  const onSobmit = () => {
    dispatch(LoadingAction(true));
    if (Title == '' && categorytitle == '' && coop == '' && country == '') {
      dispatch(LoadingAction(false));
      ToastFunction(Language.error, Language.field, 'error');
    } else {
      JobFilterModel(
        AccessKey,
        SecretKey,
        SessionToken,
        Title,
        categorytitle,
        coop,
        statedata[0].country,
        country,
        city,
        success => {
          if (success == null) {
            dispatch(LoadingAction(false));
            ToastFunction(Language.error, Language.no_job, 'error');
          } else {
            dispatch(LoadingAction(false));
            console.log(success);
            navigation.navigate('findjob', { dataitemjob: success });
          }
        },
        error => {
          console.error('FindejobSearchLogic in line 98 >> ',error);
          
         },
      );
    }
  };
  return {
    lang,
    onSobmit,
    statedata,
    cooperationdata,
    finaldata,
    hidecity,
    cityData,
    setcategorytitle,
    setTitle,
    setcoop,
    setcountry,
    setcity,
    selectCountry,
    Category,
    cooperationfinal,
  };
};
