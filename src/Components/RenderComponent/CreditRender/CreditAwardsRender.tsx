import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import Divider from '../../Divider/divider';
import Info from 'react-native-vector-icons/AntDesign'
import FastImage from 'react-native-fast-image'
import { GetofferProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
export interface obj {
  item: GetofferProps,
  lang: string,
  onClick: (data: any) => void
}

const CreditAwardsRender: FC<obj> = ({ item, lang, onClick }) => {
  const { Styles } = StyleComponent()
  return useMemo(() => {
    return (
      <TouchableOpacity style={[Styles.card2,]} onPress={() => onClick(item)}>
        <Info name='infocirlceo' size={18} style={[lang == 'fa' ? { left: 10 } : { right: 10 }, { position: 'absolute', top: 10 }]} />
        <View style={[lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers, Styles.alignCenter,]}>
          <View style={[lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2, Styles.betweencolumn, { height: 60, }]}>
            <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft]}>{item.title}</Text>
            <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, { color: color.darkGray2, }]}>{item.cost} {Language.point}</Text>
          </View>
          <View style={[lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2, { width: '40%', height: 80 }]}>
            <FastImage
              source={{ uri: item.image }}
              style={[Styles.image, { borderRadius: 10 }]}
              resizeMode={FastImage.resizeMode.stretch}
            />
          </View>
        </View>
        <Divider marginTop={5} />
        <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, { height: 35 }]}>
          <View style={[Styles.horizontalTabCard, Styles.justycenter, { backgroundColor: color.opacityblue }]}>
            <Text style={[Styles.h5, { color: color.blue }]}>{Language.received}</Text>
          </View>
          <Text style={[
            Styles.font_bold_h4,
            lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
          ]} >{item.description}</Text>
        </View>
      </TouchableOpacity>
    );
  }, [item])

};
export default CreditAwardsRender;
