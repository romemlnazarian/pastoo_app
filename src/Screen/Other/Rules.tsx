import React from 'react';
import { View, Text } from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { Language } from '../../Utils/Language/i18n';
import Divider from '../../Components/Divider/divider';
import { RulesLogic } from '../../Logic/OtherLogic/RulesLogic';
const Rules = () => {
  const { Rules } = RulesLogic()
  const { Styles } = StyleComponent()

  return (
    <View
      style={[Styles.container]}>
      {/* <Divider lineColor="transparent" /> */}
      <Text style={[Styles.halfwidth, Styles.alignself, Styles.h3, { lineHeight: 30 }]}>{Rules?.text}</Text>
    </View>
  );
};

export default Rules;
