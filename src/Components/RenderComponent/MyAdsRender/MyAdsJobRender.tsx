import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { marketrenderProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image'
import { adsjobProps } from '../../../PropsType/PropsType';

export interface obj {
  item: adsjobProps;
  lang: string;
  onclick(item: adsjobProps): void;
}

const MyAdsJobRender: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  return (
    <TouchableOpacity
      style={[
        Styles.card2,
        Styles.margintop2,
        lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
      ]}
      activeOpacity={0.6}
      onPress={() => onclick(item)}>
      <View style={[Styles.imageitem, { width: 110, height: 100 }]}>
        <FastImage
          source={{ uri: item?.logo[0]?.url }}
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
            Styles.h3,
            { textAlign: lang == 'fa' ? 'right' : 'left' },
          ]}>
          {lang == 'fa' ? item?.title_fa : item?.title}
        </Text>


        <View
          style={[
            Styles.betweencolumn,
            lang == 'fa' ? Styles.selfend : Styles.selstart,
          ]}>
          <Text
            style={[
              Styles.h5,
              { textAlign: lang == 'fa' ? 'right' : 'left', color: color.blue },
            ]}>
            {lang == 'fa' ?
              `${item?.state_fa} / ${item?.city_fa}`
              :
              `${item?.state} / ${item?.city}`
            }
          </Text>
          <View style={[lang == 'fa' ? Styles.flexrow : Styles.flexrevers]}>
            <Text style={[Styles.h5, lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2, { color: item.status == 'active' ? color.green : color.orange }]}>
              {item?.status == 'active' ? Language.statusok : Language.statusnotok}
            </Text>
            <Text style={[Styles.h5, { color: color.gray2 }]}>
              {Language.Order_status}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default MyAdsJobRender;
