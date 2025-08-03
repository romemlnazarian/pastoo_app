import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { custombtnProps } from '../../PropsType/PropsType';
import { useSelector } from 'react-redux';
// export const mediumFont =
//   Platform.OS == 'android' ? 'Medium' : 'IRANSansMobileFaNum-Medium';
const CustombtnComponent = (props: custombtnProps) => {
  // const x = useRef(0)
  // const y = x.current++
  // console.warn(y);
  const { Styles } = StyleComponent()
  const lang = useSelector((state: any) => state.Lang.Language);
  const disable = useSelector((state: any) => state.Load.disable);

  const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: true,
  };
  const onpress = () => {
    ReactNativeHapticFeedback.trigger('impactMedium', options);
    props.onClick();
  };

  return (
    <TouchableOpacity
      // disabled={disable}
      activeOpacity={0.8}
      onPress={() => onpress()}
      style={[
        Styles.generalButton,
        lang == 'fa' ? Styles.flexrow : Styles.flexrevers,
        { ...props.btnstyle, },
      ]}>
      {props.active ? (
        <View style={[Styles.rowcenter, Styles.fullwidth,]}>
          <Text
            style={[
              Styles.h3,
              Styles.marginright2,
              {
                // fontFamily: lang === 'fa' ? mediumFont : 'Roboto',
                color: color.white,
              },
            ]}>
            ( {props.lenghtitem} )
          </Text>
          <Text style={[Styles.btntext, { ...props.titleStyle }]}>
            {props.title}
          </Text>
        </View>
      ) : (
        <Text style={[Styles.btntext, { ...props.titleStyle }]}>
          {props.title}
        </Text>
      )}
      {props.icon &&
        <View style={[lang == 'fa' ? Styles.marginleft : Styles.marginright2, { ...props.iconStyle }]}>
          {props.icon}
        </View>
      }

    </TouchableOpacity>
  );
};

export default CustombtnComponent;
