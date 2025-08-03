import { useEffect, useState, ReactNode } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { BusinessCreateModel } from '../../Model/BusinessModel/BusinessCreateModel';
import { LoadingAction } from '../../Redux/Action/LoadingAction';

export const BusinessConfirmLogic = (route: any) => {
  const { Global, Direction, lang, profile, backHandle, Userphone,Country, Apitoken, dispatch } = useRedux();
  const navigation = useNavigation();
  const { Styles } = StyleComponent();
  const item = route?.route?.params.item
  const image = route?.route?.params.image
  const sotial = route?.route?.params.sotial
  const logo = route?.route?.params.logo
  const [successvisible, setsuccessvisible] = useState<boolean>(false);

  const [terms, setterms] = useState<string>("");

  useEffect(() => {
    console.log("Business confirm logic in line 21 Global.terms.register.business['en'] >> ", Global.terms.register.business[lang]);
    console.log("Business confirm logic in line 24 profile >> ", profile);
    setterms(Global.terms.register.business[lang]);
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

  const sobmit = () => {
    dispatch(LoadingAction(true));
    console.log("BusinessConfirmLogic in line 43 Global.global.countries.", Global.global.countries);

    var country_list = Global.global.countries.filter((_country: { name: string; }) => _country.name == Country);
    console.log("BusinessConfirmLogic in line 45 country_list >> ", country_list);


    BusinessCreateModel(
      item.id,
      item.abn,
      item.acn,
      item.address,
      item.city,
      item.city_fa,
      country_list[0].en,
      country_list[0].fa,
      item.discription,
      item.discription_fa,
      sotial.email,
      '',
      logo,
      item.lat,
      item.lng,
      '0',
      item.name,
      item.name_fa,
      item.phone,
      '0',
      item.state,
      item.state_fa,
      sotial.site,
      image,
      item.category,
      '',
      sotial.instagram,
      sotial.linkdin,
      Apitoken,
      Userphone,
      item.manager,
      item.staff,
      (result) => {
        dispatch(LoadingAction(false));
        setsuccessvisible(!successvisible);
      }
    )
  };

  return {
    Direction,
    lang,
    terms,
    Styles,
    sobmit,
    successvisible,
  };
};
