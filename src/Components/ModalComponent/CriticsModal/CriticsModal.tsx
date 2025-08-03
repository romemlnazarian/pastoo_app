import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import { Language } from '../../../Utils/Language/i18n';
import Divider from '../../Divider/divider';
import TextInputComponent from '../../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../../Components/BtnComponent/CustombtnComponent';
import { useRedux } from '../../../Redux/useRedux/useRedux';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Close from 'react-native-vector-icons/AntDesign';
import { citicsProps } from '../../../PropsType/PropsType';
import * as Animatable from 'react-native-animatable';
const CriticsModal = (props: citicsProps) => {
  const { Styles } = StyleComponent()

  const { lang } = useRedux();
  const input = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left', width: '100%', height: '100%' }}
        line={12}
        placehold={Language.text}
        containerStyle={{
          width: '95%',
          height: 180,
        }}
        sobmitText={(val: string) => props.comentbtn(val)}
        maxlength={500}
        lineheight={false}
        keyboard="default"
      />
    );
  }, []);
  return (
    <Animatable.View
      animation="fadeInUpBig"
      duration={2000}
      style={[Styles.animated]}>
      <View
        style={[
          lang == 'fa' ? Styles.rowSpaceReverse : Styles.rowtotal,
          lang == 'fa' ? Styles.marginleft : Styles.marginleft,
          {
            alignSelf: lang == 'fa' ? 'flex-end' : 'flex-start',
            width: '50%',
            height: 40,
          },
        ]}>
        <TouchableOpacity onPress={() => props.onClick()}>
          <Close name="closecircle" size={22} color={color.gray2} />
        </TouchableOpacity>
        <View style={[Styles.pickerline, Styles.alignself, Styles.margintop]} />
      </View>
      <Text style={[Styles.h3, Styles.alignself]}>
        {Language.add_comment}
      </Text>
      {input}
      <Divider lineColor="transparent" />
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white }}
        btnstyle={{ width: '90%' }}
        onClick={() => props.comentSobmit()}
        title={Language.confirm}
        active={false}
      />
    </Animatable.View>
  );
};

export default CriticsModal;
