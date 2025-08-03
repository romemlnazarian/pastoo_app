import React from 'react';
import { View, Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import Check from 'react-native-vector-icons/AntDesign'
const BusinessPagination = (props: {
  firstcolor: string;
  secendcolor: string;
  thirdcolor: string;
  firstcheck: boolean
  secendcheck: boolean
  lang: string
}) => {
  const { Styles } = StyleComponent();
  return (
    <View
      style={[
        Styles.justycenter,
        { height: 80, backgroundColor: color.lightgray4 },
      ]}>
      <View style={[Styles.justycenter, { flexDirection: 'row' }]}>
        <View style={[Styles.circleCheck, Styles.justycenter, { backgroundColor: props.firstcolor }]}>
          {props.firstcheck == true &&
            <Check name='check' size={12} color={color.white} />
          }
        </View>
        <View>
          <Text style={[Styles.h2, { color: color.gray2 }]}>
            - - - - - - - - - - - - -
          </Text>
        </View>
        <View style={[Styles.circleCheck, Styles.justycenter, { backgroundColor: props.secendcolor }]}>
          {props.secendcheck == true &&
            <Check name='check' size={12} color={color.white} />
          }
        </View>
        <View>
          <Text style={[Styles.h2, { color: color.gray2 }]}>
            - - - - - - - - - - - - -
          </Text>
        </View>
        <View
          style={[Styles.circleCheck, { backgroundColor: props.thirdcolor }]}
        />
      </View>
      <View style={[Styles.semiwidth, Styles.rowtotal, Styles.alignself]}>
        <Text style={[Styles.h5, { color: color.gray2 }]}>
          {Language.information}
        </Text>
        <Text style={[Styles.h5, { color: color.gray2, marginRight: props.lang == 'fa' ? 40 : 0 }]}>
          {Language.further_information}
        </Text>
        <Text style={[Styles.h5, { color: color.gray2, marginRight: props.lang == 'fa' ? 10 : 0 }]}>
          {Language.confirm}
        </Text>
      </View>
    </View>
  );
};

export default BusinessPagination;
