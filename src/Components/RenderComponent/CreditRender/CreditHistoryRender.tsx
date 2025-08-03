import React, { FC, useMemo } from 'react';
import { Text, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import Date from 'react-native-vector-icons/Fontisto';
import { Language } from '../../../Utils/Language/i18n';
import { CreditHistoryProps } from '../../../PropsType/PropsType';
export interface obj {
  item: CreditHistoryProps,
  lang: string,
}
var moment = require('moment-jalaali');
const CreditHistoryRender: FC<obj> = ({ item, lang }) => {
  const { Styles } = StyleComponent()
  const date = moment.unix(item.date).format('MM/DD/YYYY');
  return useMemo(() => {
    return (
      <View style={[Styles.card2]}>
        <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse]}>
          <View style={[Styles.horizontalCard, { backgroundColor: color.green, borderRadius: 20 }]}>
            <Text style={[Styles.font_bold_h5]}>{item.credit} {Language.point}</Text>
          </View>
          <View style={[lang == 'fa' ? Styles.flexrow : Styles.flexrevers, Styles.alignCenter]}>
            <Text style={[Styles.h5, lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2]}>{date}</Text>
            <Date name="date" size={20} color={color.darkGray} />
          </View>
        </View>
        <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft]}>{item.offer_name}</Text>
      </View>
    );
  }, [item])

};
export default CreditHistoryRender;
