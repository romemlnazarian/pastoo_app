import React, { useState, FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { MovieListRenderProps } from './MovieListRenderProps';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image'


export interface obj {
  item: MovieListRenderProps;
  lang: string;
  onclick(item: MovieListRenderProps): void;
}

const MovieListRender: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  return (
    <TouchableOpacity style={[Styles.semiwidth, Styles.noShadowcard]} onPress={() => onclick(item)} activeOpacity={0.6}>
      <View style={[Styles.fullwidth, { borderRadius: 10, overflow: 'hidden', height: 150 }]}>
        <FastImage source={item.bgimage} style={Styles.image} resizeMode='stretch' />
        <LinearGradient
          colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.6)']}
          style={Styles.gradiant}>

        </LinearGradient>
      </View>

      <Text style={[Styles.h4, Styles.margintop, { textAlign: lang == 'fa' ? 'right' : 'left' }]}>{item.title}</Text>
      <Text style={[Styles.h5, { textAlign: lang == 'fa' ? 'right' : 'left', color: color.gray2 }]}>{item.time}</Text>
      <Text style={[Styles.h5, { textAlign: lang == 'fa' ? 'right' : 'left' }]}>{item.discription}</Text>

    </TouchableOpacity>
  );
};
export default MovieListRender;
