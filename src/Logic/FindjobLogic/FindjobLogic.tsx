import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Linking } from 'react-native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { JobUrlModel } from '../../Model/JobModel/JobUrlModel';
import { JobSearchModel } from '../../Model/JobModel/JobSearchModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { JobElasticProps, CooperationProps, businessTabProps } from '../../PropsType/PropsType';
import { StyleComponent, Height } from '../../Utils/Styles';
import Filterlist from 'react-native-vector-icons/FontAwesome'
import Color from '../../Utils/Color';
import { OrderModalData } from '../../StaticData/StaticData';
import { GetSearchTokenModel } from '../../Model/GetSearchTokenModel/GetSearchTokenModel';
export const FindjobLogic = (route: any) => {
  const { Direction, lang, Apitoken, Userphone, AccessKey, SecretKey, SessionToken, dispatch, } = useRedux();
  const { Styles } = StyleComponent()
  const navigation = useNavigation();
  const [dataTab, setdataTab] = useState<businessTabProps[]>(route?.route?.params?.item,);
  const [check, setcheck] = useState<string>('');
  const [success, setsuccess] = useState<boolean>(false);
  const [successemploy, setsuccessemploy] = useState<boolean>(false);
  const [url, seturl] = useState<string>('');
  const [text, settext] = useState<string>('all');
  const [datajob, setdatajob] = useState<JobElasticProps[] | null | undefined>();
  const [cooperationdata, setcooperationdata] = useState<CooperationProps[]>([],);
  const jobfilter: JobElasticProps[] | undefined = route?.route?.params?.dataitemjob;

  useEffect(() => {
    console.log('find job logic in line 44 >> ');
    navigation.setOptions({
      title: false,
      pervious: <Filterlist name='list-ul' size={22} color={Color.black} />,
      arrowright: true,
      badge: false,
      Addtext: Language.findjob,
      onClick: () => changemodal(),
    });
  }, []);

  useEffect(() => {
    console.log('find job logic in line 44 >> ');
    dispatch(LoadingAction(true));
    JobSearchModel(
      lang,
      AccessKey,
      SecretKey,
      SessionToken,
      text,
      Jobs => {
        setdatajob(Jobs);
        dispatch(LoadingAction(false));
        console.log('FindJobLogic in line 58 data >> ', Jobs);
        return;
      },
      error => {
        console.error(error);
        try {
          if (error?.message == "The security token included in the request is invalid.") {
            GetSearchTokenModel(Apitoken, Userphone, token => {
              JobSearchModel(
                lang,
                token.access_key,
                token.secret_key,
                token.session_token,
                text,
                Jobs => {
                  setdatajob(Jobs);
                  console.log('FindJobLogic in line 75 Business >> ', Jobs);
                  return;
                },
                error => {
                  console.error(error);
                });
            },
              error => {
                console.error(error);
              });
          }
        } catch (err) {
          console.error(err);
        }
      },
    );
    dispatch(LoadingAction(true));
    JobUrlModel(lang, Apitoken, Userphone, success => {
      seturl(success);
    },
      error => {
        console.error(error);
      });
    // JonCooperationModel(lang, Apitoken, Userphone, success => {
    //   setcooperationdata(success);
    // },
    //   error => {
    //     console.error(error);
    //   });
  }, []);
  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const changemodal = () => {
    setsuccess(!success);
  };

  const employbtn = () => {
    navigation.navigate('findjobcreate', { category: dataTab })
  };

  const employNavigation = () => {
    Linking.openURL(url);
    setsuccessemploy(!successemploy);
  };

  const searchjob = () => {
    navigation.navigate('findejobSearch', {
      categoryitem: datajob,
      cooperationitem: cooperationdata,
    });
  };

  const Sobmit = (item: JobElasticProps) => {
    navigation.navigate('findjobDetail', { dataitem: item });
  };

  const modalsobmit = (id: string, title: string) => {
    setcheck(id);
  };



  const sortByCreateDate = () => {
    console.log('FindJobLogic in line 58 datajob >> ', datajob);

    if (check === OrderModalData[0].id) {

      //Newest
      // TODO: most sort data 
      const data = datajob;
      // const data =  datajob.sort((a: { creation_date: number }, b: { creation_date: number }) => {
      //   return b.creation_date - a.creation_date;
      // });
      setdatajob(data)
      setsuccess(false)
    } else if (check === OrderModalData[1].id) {
      //Oldest
      // const data = datajob.sort((a, b) => (a.creation_date.S > b.creation_date.S) ? 1 : -1)
      const data = datajob;
      setdatajob(data)
      setsuccess(false)
    }

  }

  return {
    Direction,
    lang,
    check,
    success,
    successemploy,
    datajob,
    setsuccess,
    Sobmit,
    modalsobmit,
    changemodal,
    employbtn,
    employNavigation,
    searchjob,
    sortByCreateDate,
    jobfilter,
    Styles,
    Height,
  };
};
