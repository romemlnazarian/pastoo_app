import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import FastImage from 'react-native-fast-image';
import color from '../../../Utils/Color';

export interface obj {
  item: any;
  lang: string;
  onclick(item: any): void;
}

const PodCastListRender: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent();
  return (
    <TouchableOpacity style={[Styles.columcard]} onPress={() => onclick(item)}>
      <View style={[Styles.imageitem, Styles.alignself]}>
        <FastImage
          source={{ uri: item.thumbnail }}
          style={Styles.image}
          resizeMode={FastImage.resizeMode.cover}
        />
        {/* <FastImage source={item.imagebg} style={Styles.image} resizeMode={FastImage.resizeMode.cover}/>  */}
      </View>
      <Text
        style={[
          Styles.halfwidth,
          Styles.h4,
          Styles.bold,
          Styles.alignself,
          Styles.textalign,
        ]}>
        {item.title}

      </Text>
      <Text
        style={[
          Styles.h5,
          Styles.alignself,
          Styles.textalign,
          { color: color.gray2 },
        ]}>
        {item.publisher}

      </Text>
    </TouchableOpacity>
  );
};
export default PodCastListRender;
