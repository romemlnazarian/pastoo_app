import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import { ScrollView } from 'react-native-gesture-handler';

export interface obj {
  discript: string
}

const PodcastDiscription = (props: obj) => {
  const { Styles, Height } = StyleComponent();

  return (
    <View style={Styles.container}>
      <ScrollView>
        <Text style={[Styles.font_bold_h3, Styles.halfwidth, Styles.alignself, Styles.margintop2]}>{Language.discription} {Language.podcast}</Text>
        <Text style={[Styles.h4, Styles.halfwidth, Styles.alignself, { color: color.darkGray, lineHeight: 30 }]}>
          {props.discript}
        </Text>
      </ScrollView>
    </View>
  );
};
export default PodcastDiscription;
