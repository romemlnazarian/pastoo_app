import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { UserProfileAction } from '../../Redux/Action/UserProfileAction'
import { ProfileModel } from '../../Model/ProfileModel/ProfileModel';

export const ProfileIndexLogic = () => {
  const { lang, profile, Apitoken, Userphone, dispatch } = useRedux()
  const navigation = useNavigation();
  const [changepage, setchangepage] = useState<string>('info')
  const [item, setitem] = useState<undefined[]>([])

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.information,
    });
  }, []);


  useEffect(() => {
    ProfileModel(Apitoken, Userphone, async (success) => {
      setitem(success)
      dispatch(UserProfileAction(success))
    },
      error => {
        console.error(error);
      })
  }, [])

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const changepagebtn = (item: string) => {
    setchangepage(item)

  }

  const Sobmitjob = () => {
    //TODO: insert code
  };

  const Sobmitbusiness = () => {
    //TODO: insert code
  };

  return {
    lang,
    Sobmitjob,
    changepagebtn,
    changepage,
    Sobmitbusiness,
    profile,
    item
  };
};
