import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent, Width } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { marketrenderProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image'


const MarketDetailRender: FC<marketrenderProps> = ({ Direction, item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  const creation: any = item._source.creation_date.S
  const date = new Date(creation * 1000)
  const day = date.getDay()
  const hours = date.getHours();
  const minutes = date.getMinutes();

  console.log("MarketDetailRender in line 18 item >> ",item._source.image.L[0]);
  
  return (
    <TouchableOpacity
      style={[Styles.card2, { width: Width / 1.2, marginLeft: 10, marginRight: 10 }]}
      activeOpacity={0.6}
      onPress={() => onclick(item)}
    >
      <View
        style={[Direction == 'left' ? Styles.rowSpace : Styles.rowSpaceReverse]}>
        <View style={[Styles.imageitem, { width: 110, height: 115 }]}>
          <FastImage
            source={{ uri: item?._source?.image?.L[0].thumbnailUrl?.S }}
            style={Styles.image}
            resizeMode={FastImage.resizeMode.cover}
          />
        </View>
        <View
          style={[
            Direction == 'left' ? Styles.paddingleft : Styles.paddingright,
            Styles.betweencolumn,
            { width: '65%', height: 100, },
          ]}>
          <Text
            style={[
              Styles.textnormal,
              { textAlign: Direction == 'left' ? 'left' : 'right' },
            ]}>
            {item._source.title.S}
          </Text>

          <View
            style={[
              Styles.betweencolumn,
              Direction == 'left' ? Styles.selstart : Styles.selfend,
              { height: 45 },
            ]}>
            <Text
              style={[
                Styles.textnormal,
                { textAlign: Direction == 'left' ? 'left' : 'right', color: color.blue,/*fontFamily:lang=='fa'?mediumFont:'Roboto',fontWeight:'bold'*/ },
              ]}>
              {item._source.price.S} $
            </Text>
            <Text style={[Styles.h5, { color: color.gray2,/*fontFamily:lang=='fa'?mediumFont:'Roboto'*/ }]}>
              {minutes > 60 ? hours : hours > 24 ? day : minutes}
              {minutes > 60
                ? lang == 'fa'
                  ? 'ساعت'
                  : 'h'
                : hours > 24
                  ? lang == 'fa'
                    ? 'روز'
                    : 'd'
                  : lang == 'fa'
                    ? 'دقیقه'
                    : 'm'}{' '}
              {Language.ago} {item._source.state.S}/{item._source.city.S}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default MarketDetailRender;
