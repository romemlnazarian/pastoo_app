import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { MarketfavoriteProps } from '../../PropsType/PropsType';
import { Language } from '../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image';

export interface marketrenderProps {
  item: MarketfavoriteProps;
  lang: string;
  onclick(item: MarketfavoriteProps): void;
}

const FavoritesMarket: FC<marketrenderProps> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  console.warn('markettttt', item)
  const creation: any = item.creation_date;
  const date = new Date(creation * 1000);
  const day = date.getDay();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  return useMemo(() => {
    return (
      <TouchableOpacity
        style={[
          Styles.card2,
          Styles.margintop2,
          lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
        ]}
        activeOpacity={0.6}
        onPress={() => onclick(item)}>
        <View style={[Styles.imageitem, { width: 110, height: 110 }]}>
          <FastImage
            source={{ uri: item.image[0]?.M.thumbnailUrl.S }}
            style={Styles.image}
            resizeMode={FastImage.resizeMode.cover}
          />
        </View>
        <View
          style={[
            lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
            Styles.betweencolumn,
            { width: '65%', height: 100 },
          ]}>
          <Text
            style={[
              Styles.textnormal,
              { textAlign: lang == 'fa' ? 'right' : 'left' },
            ]}>
            {item?.title}
          </Text>

          <View
            style={[
              Styles.betweencolumn,
              lang == 'fa' ? Styles.selfend : Styles.selstart,
              { height: 45 },
            ]}>
            <Text
              style={[
                Styles.h4,
                {
                  textAlign: lang == 'fa' ? 'right' : 'left',
                  color: color.blue,
                  // fontFamily: lang == 'fa' ? mediumFont : 'Roboto',
                  // fontWeight: 'bold',
                },
              ]}>
              {item?.price} $
            </Text>
            <Text
              style={[
                Styles.h5,
                {
                  color: color.gray2,
                  // fontFamily: lang == 'fa' ? mediumFont : 'Roboto',
                },
              ]}>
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
              {Language.ago} {item?.state}/{item?.city}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }, [item,]);
};
export default FavoritesMarket;
