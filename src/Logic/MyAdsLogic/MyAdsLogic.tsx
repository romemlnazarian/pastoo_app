import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { MyAdsModel } from '../../Model/MyAdsModel/MyAdsModel';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { MyAdsProps, adsbusinessProps, businessTabProps, adsjobProps, adsmarketplaceProps } from '../../PropsType/PropsType';
import { LoadingAction } from '../../Redux/Action/LoadingAction';

export const MyAdsLogic = (route: any) => {
  const { lang, Apitoken, Userphone, dispatch } = useRedux()
  const navigation = useNavigation();
  const [changepage, setchangepage] = useState<string>('business');
  const [business, setbusiness] = useState<adsbusinessProps[]>();
  const [job, setjob] = useState<adsjobProps[]>();
  const [market, setmarket] = useState<adsmarketplaceProps[]>();
  const [datacategory, setdatacategory] = useState<businessTabProps[]>(
    route?.route?.params?.item,
  );
  const [datajobcategory, setdatajobcategory] = useState<businessTabProps[]>(
    route?.route?.params?.jobcategory,
  );
  const [data, setdata] = useState<MyAdsProps[]>()
  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.myads,
      title: false,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  useEffect(() => {
    let isMounted = true
    if (isMounted) {
      dispatch(LoadingAction(true))
      MyAdsModel(Apitoken, Userphone, (result) => {
        // const res = result.data
        setbusiness(result.business)
        setjob(result.jobs)
        setmarket(result.marketplace)
        dispatch(LoadingAction(false))
        // setdata(result)
      })
    }
    return () => { isMounted = false }
  }, [])

  const changeadspagebtn = (val: string) => {
    setchangepage(val)
  }

  const Sobmit = (item: any) => {
    navigation.navigate('myadsdetail', { item: item })
  }

  const Sobmitjob = (item: any) => {
    // console.warn('ok')
    navigation.navigate('findjob', { screen: 'findjobcreate', params: { item: item, category: datajobcategory } });
  }

  const Sobmitbusiness = (item: any) => {
    // console.warn('ok')
    navigation.navigate('business', { screen: 'businesscreate', params: { item: item, category: datacategory } });
  }

  return {
    lang,
    Sobmit,
    changeadspagebtn,
    changepage,
    data,
    business,
    job,
    market,
    Sobmitbusiness,
    Sobmitjob
  };
};
