import React, { FC } from 'react'
import { PixelRatio, Dimensions } from 'react-native'

const screenheight = Dimensions.get('screen').height;

export const Device = (number: number) => {
    return PixelRatio.roundToNearestPixel((screenheight * number) / 100);
}