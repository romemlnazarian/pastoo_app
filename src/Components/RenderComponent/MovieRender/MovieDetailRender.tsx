import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import color from '../../../Utils/Color';
import { MovieListRenderProps } from './MovieListRenderProps';
import FastImage from 'react-native-fast-image'
import { StyleComponent } from '../../../Utils/Styles';

export interface obj {
  item: MovieListRenderProps;
  lang: string;
  onclick(item: MovieListRenderProps): void;
}
const { Styles } = StyleComponent()
const MovieDetailRender: FC<obj> = ({ item, lang, onclick }) => {
  return (
    <TouchableOpacity
      style={[
        Styles.card2,
        lang == 'fa' ? Styles.rowSpaceReverse : Styles.rowSpace,
      ]}
      activeOpacity={0.6}
      onPress={() => onclick(item)}>
      <View style={[Styles.imageitem]}>
        <FastImage source={item.bgimage} style={Styles.image} resizeMode="cover" />
      </View>
      <View style={[Styles.betweencolumn, { width: '68%', height: 90 }]}>
        <Text
          style={[
            Styles.textnormal,
            { textAlign: lang == 'fa' ? 'right' : 'left' },
          ]}>
          {item.title}
        </Text>
        <View
          style={[
            Styles.justycenter,
            Styles.flexrow,
            lang == 'fa' ? Styles.selfend : Styles.selstart,
          ]}>
          <Text
            style={[
              Styles.h5,
              lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
              { color: color.purple },
            ]}>
            {item.category}
          </Text>
          <Text
            style={[
              Styles.textnormal,
              { textAlign: lang == 'fa' ? 'right' : 'left', color: color.gray2 },
            ]}>
            ژانر :
          </Text>
        </View>
        <Text
          style={[
            Styles.textnormal,
            { textAlign: lang == 'fa' ? 'right' : 'left', color: color.gray2 },
          ]}>
          {item.time}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
export default MovieDetailRender;
