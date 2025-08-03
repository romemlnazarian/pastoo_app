import React, { useEffect } from 'react';
import { Dimensions, Animated } from 'react-native'
import { useSelector } from 'react-redux';
import { PaginationProps } from '../../Components/PaginationComponent/PaginationProps';

const Width = Dimensions.get('screen').width;

export const PaginationLogic = (props: PaginationProps) => {
  const lang = useSelector((state: any) => state.Lang.Language);
  useEffect(() => {
    lineAnimate()
  }, [props.index])

  const widthAnimated = new Animated.Value(0)

  const lineAnimate = () => {
    Animated.timing(widthAnimated, {
      toValue: Width * 0.40,
      duration: 1500,
      useNativeDriver: false,
    }).start()
  }

  return {
    lang,
    widthAnimated,
  };
};
