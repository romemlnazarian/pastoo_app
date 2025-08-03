import React, { FC, useMemo } from 'react';
import { Text, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import Divider from '../../Divider/divider';
import Info from 'react-native-vector-icons/AntDesign'
import Copy from 'react-native-vector-icons/Ionicons';
import FastImage from 'react-native-fast-image'

export interface obj {
  item: any,
  lang: string,
  onClick: (data: any) => void
}

const CreditReceiveRender: FC<obj> = ({ item, lang, onClick }) => {
  const { Styles } = StyleComponent()
  return useMemo(() => {
    return (
      <View style={[Styles.card2, { backgroundColor: item.count == 0 ? color.white : color.opacityblack }]}>
        <Info name='infocirlceo' size={18} style={[lang == 'fa' ? { left: 10 } : { right: 10 }, { position: 'absolute', top: 10 }]} />
        <View style={[lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers, Styles.alignCenter]}>
          <View style={[lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2, Styles.betweencolumn, { height: 60, width: '50%' }]}>
            <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft]}>{item.title}</Text>
            <View style={[Styles.fullwidth, Styles.solidborder, Styles.alignCenter, lang == 'fa' ? Styles.rowtotalaroundrevers : Styles.rowtotalaround]}>
              <Text>{item.offer_code}</Text>
              <Copy name="copy-outline" size={18} color={color.gray2} />
            </View>
          </View>
          <View style={[lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2, { width: '40%', height: 80, }]}>
            <FastImage
              source={{ uri: item.image }}
              style={[Styles.image, { borderRadius: 10 }]}
              resizeMode={FastImage.resizeMode.stretch}
            />
          </View>
        </View>
        <Divider marginTop={5} />
        <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, { height: 35 }]}>
          <Text style={[
            Styles.h5,
            lang == 'fa' ? Styles.paddingleft : Styles.paddingright,
            { color: item.status == 'active' ? color.green : color.red }
          ]} >{item.status == 'active' ? 'استفاده شده' : 'استفاده نشده'}</Text>
          <Text style={[
            lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
            Styles.font_bold_h4,
          ]} >{item.description}</Text>
        </View>
      </View>
    );
  }, [item])

};
export default CreditReceiveRender;
