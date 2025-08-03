import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { JobCreateModel } from '../../Model/JobModel/JobCreateModel';
import { Language } from '../../Utils/Language/i18n';
import { LoadingAction } from '../../Redux/Action/LoadingAction';

export const FindjobConfirmLogic = (route: any) => {
  const { Direction, lang, backHandle, Userphone, Apitoken, Global,Country, dispatch } = useRedux();
  const navigation = useNavigation();
  const { Styles } = StyleComponent();
  const item = route?.route?.params.item;
  const furtherinfo = route?.route?.params.furtherinfo;
  const skills = route?.route?.params.skills;
  const advantages = route?.route?.params.advantages;
  const logo = route?.route?.params.logo;
  const [successvisible, setsuccessvisible] = useState<boolean>(false);
  const [terms, setterms] = useState<string>("");

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      badge: false,
      Addtext: Language.createBusiness,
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
    setterms(Global.terms.register.find_job[lang]);
  }, []);

  const sobmit = () => {
    dispatch(LoadingAction(true));
    JobCreateModel(
      item.id,
      furtherinfo.about_company,
      item.aboutjob,
      advantages,
      furtherinfo.company_english_name,
      furtherinfo.company_name,
      furtherinfo.email,
      Country, //country
      item.price,
      item.title,
      item.title_fa,
      item.coop,
      logo,
      item.langlevel,
      skills,
      furtherinfo.city,
      furtherinfo.city_fa,
      item.category,
      furtherinfo.state,
      furtherinfo.state_fa,
      Apitoken,
      Userphone,
      result => {
        dispatch(LoadingAction(false));
        setsuccessvisible(!successvisible);
      },
      error => {
        console.error(error);
      }
    );
  };

  return {
    Direction,
    lang,
    terms,
    Styles,
    successvisible,
    sobmit,
  };
};
