import React, { FC } from 'react';
import {
  View,
  Text,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { AboutjobProps } from '../../PropsType/PropsType'


const Aboutjob: FC<AboutjobProps> = ({ item, lang }) => {
  console.warn(item)
  const { Styles } = StyleComponent()
  return (
    item != undefined ?

      <View style={Styles.container}>
        <Divider lineColor="transparent" />
        <View style={[Styles.semiwidth, Styles.alignself]}>
          <Text style={[Styles.h3, lang == 'fa' ? Styles.textright : Styles.textleft, Styles.marginbottom]}>{Language.disjob}</Text>
          <Text style={[Styles.h4, lang == 'fa' ? Styles.textright : Styles.textleft, { color: color.gray2 }]}>
            {item?.duties?.S}
          </Text>
          <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, Styles.margintop2]}>
            <View style={[Styles.litlebox, Styles.justycenter]}>
              <Text style={[Styles.h4,]}>{item.age_group?.S}</Text>
            </View>
            <Text style={[Styles.h3]}>{Language.age} :</Text>
          </View>
          <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, Styles.margintop]}>
            <View style={[Styles.litlebox, Styles.justycenter]}>
              <Text style={[Styles.h4]}>{item.duties?.S}</Text>
            </View>
            <Text style={[Styles.h3]}>{Language.gender} :</Text>
          </View>
          <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, Styles.margintop]}>
            <View style={[Styles.litlebox, Styles.justycenter]}>
              <Text style={[Styles.h4,]}>{item.work_experience?.N} {Language.year}</Text>
            </View>
            <Text style={[Styles.h3,]}>{Language.work_experience} :</Text>
          </View>
          <Divider lineColor="transparent" />
          <Text style={[Styles.h3, lang == 'fa' ? Styles.textright : Styles.textleft]}>{Language.skills}</Text>
          {item?.skills?.SS.map((e, index) =>
            <Text key={index} style={[Styles.h4, Styles.margintop2, lang == 'fa' ? Styles.textright : Styles.textleft, { color: color.gray2 }]}>- {e}</Text>
          )}
        </View>
      </View>

      : null

  );
};

export default Aboutjob;
