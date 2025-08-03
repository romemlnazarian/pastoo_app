import React, { FC } from 'react';
import {
  Text,
  Animated,
  View,
  Dimensions,
} from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { PaginationLogic } from '../../Logic/PaginationLogic/PaginationLogic';
import { PaginationProps } from './PaginationProps';
const Width = Dimensions.get('screen').width;
const paginationComponent: FC<PaginationProps> = (props) => {
  const { Styles } = StyleComponent()
  const { lang, widthAnimated } = PaginationLogic(props);
  return (
    <View
      style={[
        Styles.semiwidth,
        Styles.rowtotal,
        Styles.alignself,
        { width: '90%' },
      ]}>
      <View
        style={[
          Styles.circleCheck,
          Styles.justycenter,
          { backgroundColor: color.purple },
        ]}>
        <Text style={[Styles.h5, { color: color.white,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ }]}>1</Text>
        <View
          style={{
            width: 135,
            height: 5,
            backgroundColor: color.gray,
            top: 8,
            position: 'absolute',
            zIndex: -5,
            left: 20,
          }}
        />
        {props.index == 1 || props.index == 2 ? (
          <Animated.View
            style={{
              width: props.index == 1 ? widthAnimated : Width * 0.40,
              height: 5,
              backgroundColor: color.purple,
              top: 8,
              position: 'absolute',
              zIndex: -5,
              left: 18,
            }}
          />
        ) : null}
      </View>
      <View
        style={[
          Styles.circleCheck,
          Styles.justycenter,
          { backgroundColor: props.index == 1 || props.index == 2 ? color.purple : color.gray },
        ]}>
        <Text style={[Styles.h5, { color: props.index == 1 || props.index == 2 ? color.white : color.black,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ }]}>2</Text>
        <View
          style={{
            width: 135,
            height: 5,
            backgroundColor: color.gray,
            top: 8,
            position: 'absolute',
            zIndex: -5,
            left: 20,
          }}
        />
        {props.index == 2 && (
          <Animated.View
            style={{
              width: widthAnimated,
              height: 5,
              backgroundColor: color.purple,
              top: 8,
              position: 'absolute',
              zIndex: -5,
              left: 18,
            }}
          />
        )}
      </View>
      <View
        style={[
          Styles.circleCheck,
          Styles.justycenter,
          { backgroundColor: props.index == 2 ? color.purple : color.gray },
        ]}>
        <Text style={[Styles.h5, { color: props.index == 2 ? color.white : color.black,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ }]}>3</Text>
      </View>
    </View>
  );
};

export default paginationComponent;
