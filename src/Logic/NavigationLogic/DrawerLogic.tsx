import { useEffect, useState } from 'react';
import { Language } from '../../Utils/Language/i18n';
import { ListLanguageAction } from '../../Redux/Action/AuthAction';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { useNavigation } from '@react-navigation/native';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction'
import { RulesModel } from '../../Model/OtherModel/RulesModel';
import { VisibleModalAction } from '../../Redux/Action/OtherAction';
import { AboutUsModel } from '../../Model/OtherModel/AboutUsModel';

export const DrawerLogic = (props: any) => {
  const navigation = useNavigation();
  const { lang, dispatch, VisibleCount, profile, } = useRedux();
  const [Phone, setPhone] = useState<string>('');
  const [addlang, setaddlang] = useState<string>(lang);
  const [hide, sethdie] = useState<boolean>(false);
  const [rules, setrules] = useState<string>('')
  const [aboutus, setaboutus] = useState<string>('')

  const selectlang = () => {
    sethdie(!hide);
  };

  useEffect(() => {
    RulesModel(lang, (success) => {
      setrules(success)
    })
    AboutUsModel(lang, (success) => {
      setaboutus(success)
    })
  }, [lang])

  const closebtn = () => {
    dispatch(VisibleModalAction(false, VisibleCount))
  }

  const swichbtn = async (val: boolean) => {
    if (lang == 'en') {
      await Language.setLanguage('fa');
      await dispatch(ListLanguageAction('fa'));
      props.navigation.closeDrawer()
      return
    } else {
      await Language.setLanguage('en');
      await dispatch(ListLanguageAction('en'));
      props.navigation.closeDrawer()

      return
    }
  }

  return {
    Phone,
    lang,
    hide,
    sethdie,
    setaddlang,
    setPhone,
    selectlang,
    addlang,
    KeboardDismis,
    rules,
    closebtn,
    VisibleCount,
    profile,
    aboutus,
    swichbtn

  };
};
