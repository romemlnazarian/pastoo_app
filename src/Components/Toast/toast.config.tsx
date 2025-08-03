import React from 'react';
import { Platform } from 'react-native';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import toastColors from './toast.colors';
// const mediumFont = 'IRANSansMobileFaNum-Medium';
// const lightFont = Platform.OS == 'ios' ? "IRANSansMobileFaNum-Light" : 'Light';
const component = (internalState: any, type: any) => {
  function findIcon() {
    switch (type) {
      case 'success':
        return require('./icons/success.png');
      case 'error':
        return require('./icons/error.png');
      case 'info':
        return require('./icons/info.png');
      default:
        return require('./icons/close.png');
    }
  }
  function findColor() {
    switch (type) {
      case 'success':
        return toastColors.mantis;
      case 'error':
        return toastColors.blazeOrange;
      case 'info':
        return toastColors.lightSkyBlue;
      default:
        return toastColors.alto;
    }
  }

  return (
    <TouchableOpacity
      activeOpacity={5}
      //   onPress={internalState.props.onPress}
      style={[
        styles.container,
        {
          borderRightColor: findColor(),
        },
      ]}>
      <Image source={findIcon()} style={styles.icon} />
      <View style={{ width: '80%' }}>
        <Text style={styles.title}>{internalState.text1}</Text>
        <Text numberOfLines={2} style={styles.body}>
          {internalState.text2}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
export const toastConfig = {
  success: (internalState: any) => component(internalState, 'success'),
  error: (internalState: any) => component(internalState, 'error'),
  info: (internalState: any) => component(internalState, 'info'),

  any_custom_type: () => { },
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row-reverse',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 80,
    width: '95%',
    alignSelf: 'center',
    borderRadius: 10,
    borderRightColor: toastColors.mantis,
    borderRightWidth: 8,
    backgroundColor: 'rgba(24,24,24,0.9)',
    paddingHorizontal: 50,
    marginTop: '-5%',
    // shadowOffset: {width: 0, height: 0},
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    // elevation: 5,
    flex: 1,
  },
  title: {
    color: '#fff',
    // fontFamily: mediumFont,
    textAlign: 'right',
    fontSize: 12,
  },
  body: {
    color: '#f9f9f9',
    // fontFamily: lightFont,
    textAlign: 'right',
    fontSize: 12,
  },
  icon: {
    marginHorizontal: 12,
  },
});
