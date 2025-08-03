import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import Clipboard from '@react-native-clipboard/clipboard';
import Share from 'react-native-share';

export const CreditGiftLogic = () => {
  const navigation = useNavigation();
  const { Direction, lang, profile } = useRedux()
  const [credit, setcredit] = useState<string >("")
  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.invitefriend,
    });
  }, []);

  useEffect(()=>{
    setcredit(profile?.referral_code); 
  },[])

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  const onSobmit = async () => {
    const text = await Clipboard.getString()

    const shareoption = {
      message: `${Language.invitecode} ${text}`,
    };
    Share.open(shareoption)
      .then(res => {
        console.log(res);
      })
      .catch(err => {
        err && console.log(err);
      });
  }
  const copybtn = () => {
    Clipboard.setString(credit)
  }

  return {
    Direction,
    lang,
    onSobmit,
    copybtn,
    credit
  }
}
