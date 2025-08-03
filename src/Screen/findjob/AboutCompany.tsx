import React, { FC } from 'react';
import {
  View,
  Text,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { AboutcompanyProps } from '../../PropsType/PropsType'
const AboutCompany: FC<AboutcompanyProps> = ({ lang, item }) => {
  const { Styles } = StyleComponent()
  return (
    <View style={Styles.container}>
      <Divider lineColor="transparent" />
      <View style={{ width: '95%', alignSelf: 'center' }}>
        <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, Styles.marginbottom]}>{Language.aboutcompany}</Text>
        <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, { color: color.gray2 }]}>
          {/* {item._source?.description?.S} */}
        </Text>
        <Divider lineColor="transparent" />
        <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, Styles.marginbottom]}>{Language.company_rules}</Text>
        <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, { color: color.gray2 }]}>
          {/* {item._source?.policy?.S} */}
        </Text>
      </View>
    </View>
  );
};

export default AboutCompany;
