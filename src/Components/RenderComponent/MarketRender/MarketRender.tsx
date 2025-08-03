import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { marketrenderProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image';

const MarketRender: FC<marketrenderProps> = ({ Direction, item, lang, onclick }) => {
  const { Styles } = StyleComponent()

  const creation: any = item._source.creation_date.S;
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
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowSpace,
        ]}
        activeOpacity={0.6}
        onPress={() => onclick(item)}>
        <View style={[Styles.imageitem, { width: 110, height: 110 }]}>
          <FastImage
            source={{ uri: item?._source?.image?.L[0]?.M.thumbnailUrl.S }}
            style={Styles.image}
            resizeMode={FastImage.resizeMode.stretch}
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
              { textAlign: Direction == 'left' ? 'left' : 'right' },
            ]}>
            {item?._source.title?.S}
          </Text>

          <View
            style={[
              Styles.betweencolumn,
              Direction == 'left' ? Styles.selstart:Styles.selfend ,
              { height: 45 },
            ]}>
            <Text
              style={[
                Styles.h4,
                {
                  textAlign: Direction == 'left' ? 'left' : 'right',
                  color: color.blue,
                },
              ]}>
              {item?._source.price?.S} $
            </Text>
            <Text
              style={[
                Styles.h5,
                {
                  color: color.gray2,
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
              {Language.ago} {item?._source.state?.S}/{item?._source.city?.S}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }, [item,]);
};
export default MarketRender;
