import React from 'react';
import { View } from 'react-native';

import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { dividerProps } from './divederProps';

export const DeepDivider = () => {
  const { Styles } = StyleComponent()

  return (
    <View style={[Styles.columnStart, Styles.fullwidth]}>
      <View style={[{ backgroundColor: 'black', height: 1, width: '100%' }]} />
      <View
        style={[
          {
            backgroundColor: 'rgba(225,225,225,0.1)',
            marginTop: -10,
            width: '100%',
            height: 0.3,
          },
        ]}
      />
    </View>
  );
};
const Divider = (props: dividerProps) => {
  //  console.warn(1)
  return (
    <View
      style={[
        props.containerStyle,
        {
          height: props.height || 1,
          width: props.width || '100%',
          backgroundColor: props.lineColor || color.default,
          marginVertical: props.marginVertical || 10,
          // marginTop:marginTop || 10,
          alignSelf: 'center',
          marginRight: props.marginRight || 0,
          marginTop: props.marginTop || '5%',
        },
      ]}
    />
  );
};

export default Divider;

export const VerticalDivider = (props: dividerProps) => {
  return (
    <View
      style={{
        width: props.width || 1,
        height: props.height || '80%',
        backgroundColor: props.lineColor || color.gray,
        marginHorizontal: props.marginHorizontal || 5,
        alignSelf: 'center',
      }}></View>
  );
};
