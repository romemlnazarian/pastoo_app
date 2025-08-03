import React, { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';

export const ResoumeListLogic = () => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const navigation = useNavigation();
  const [value, setvalue] = useState<string>('');
  const [textvalue, settextvalue] = useState<string[]>([])

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.cv,
      title: false,
    });

  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }


  const memoinput = useMemo(() => {
    return {
      title: (
        <TextInputComponent
          titleStyle={{ width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' }}
          title={'مهارت'}
          inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left', width: '100%' }}
          line={12}
          placehold={'-----------'}
          containerStyle={{
            width: '95%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setvalue(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          defaultval={value}
        />
      ),

    };
  }, [value]);

  const Sobmit = () => {
    settextvalue([...textvalue, value])
    setvalue('')
  }

  const Filter = (val: string) => {
    if (textvalue.includes(val)) {
      const filtervalue = textvalue.filter(f => f != val)
      settextvalue(filtervalue)
    }
  }

  return {
    lang,
    memoinput,
    textvalue,
    value,
    Sobmit,
    Filter
  };
};
