import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent, Width } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { PodCastRenderProps } from './PodCastRenderProps';
import Arrow from 'react-native-vector-icons/AntDesign'
import FastImage from 'react-native-fast-image'

export interface obj {
  item: PodCastRenderProps;
  lang: string;
  onclick(item: PodCastRenderProps): void;
}

const PodCastSimilarItemRender: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  return (
    <TouchableOpacity style={[Styles.noShadowcard, Styles.justycenter, {
      width: Width / 4.2, marginHorizontal: 10,
    }]} onPress={() => onclick(item)} >
      <View style={[Styles.imageitem]}>
        <FastImage source={item.imagebg} style={Styles.image} resizeMode={FastImage.resizeMode.cover} />
        <View style={[Styles.square, Styles.justycenter]}>
          <Arrow name='caretright' size={12} color={color.gray2} />
        </View>
      </View>
      <Text style={[Styles.h4, Styles.margintop2,]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
};
export default PodCastSimilarItemRender;
