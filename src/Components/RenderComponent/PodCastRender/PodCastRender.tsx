import React, { FC } from 'react';
import { Text, TouchableOpacity, Dimensions, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { PodCastRenderProps } from './PodCastRenderProps';
import Arrow from 'react-native-vector-icons/AntDesign'
const Width = Dimensions.get('screen').width;
import FastImage from 'react-native-fast-image'

export interface obj {
  item: any;
  lang: string;
  onclick(item: any): void;
}

const PodCastRender: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  return (
    <TouchableOpacity style={[Styles.noShadowcard, Styles.justycenter, {
      width: Width / 3.2, marginHorizontal: 8,
    }]} onPress={() => onclick(item)} >
      <View style={[{ width: 110, height: 110 }]}>
        <FastImage source={{ uri: item.thumbnail }} style={Styles.image} resizeMode={FastImage.resizeMode.cover} />
        <View style={[Styles.square, Styles.justycenter]}>
          <Arrow name='caretright' size={12} color={color.gray2} />
        </View>
      </View>
      <Text style={[Styles.h4, Styles.margintop2,]}>
        {item.podcast.publisher_original}
      </Text>
    </TouchableOpacity>
  );
};
export default PodCastRender;
