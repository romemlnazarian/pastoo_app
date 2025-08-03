import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import color from '../../Utils/Color';
import Pluse from 'react-native-vector-icons/AntDesign'
import { TouchableOpacity } from 'react-native-gesture-handler';

export const ResoumeJobLogic = () => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [value, setvalue] = useState<string>('');
  const [textvalue, settextvalue] = useState<string[]>([])

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.resoume_job,
      title: false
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
          titleStyle={{ textAlign: lang == 'fa' ? 'right' : 'left' }}
          // title={'سوابق کاری'}
          // title={lang == 'fa' ? fa.name_last : en.name_last}
          inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left', width: '100%' }}
          line={12}
          placehold={'مثال: شرکت فنی مهندسی کیان از سال 99 -97'}
          // placehold={lang == 'fa' ? fa.name_last : en.name_last}
          containerStyle={{
            width: '95%',
            borderRadius: 20,
          }}
          totalcontainer={{}}
          sobmitText={(val: string) => setvalue(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          defaultval={value}
          icon={
            <TouchableOpacity
              onPress={() => Sobmit()}
              disabled={value == '' ? true : false}
            >
              <Pluse name="pluscircle" size={20} color={value.length > 0 ? color.purple : color.gray} />
            </TouchableOpacity>
          }
        />
      ),

    };
  }, [value]);

  const Sobmit = () => {
    settextvalue([...textvalue, value])
    setvalue('')
  }

  const onSobmit = () => {
    navigation.navigate('resoumeskills')
  }
  return {
    lang,
    memoinput,
    textvalue,
    value,
    Sobmit,
    onSobmit
  };
};
