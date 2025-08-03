import React from 'react';
import {
  View,
  FlatList,
  Text
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { NotificationDetailLogic } from '../../Logic/NotificationLogic/NotificationDetailLogic'
import NotificationRender from '../../Components/RenderComponent/NotificationRender/NotificationRender'
import { ScrollView } from 'react-native-gesture-handler';
import Color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
const NotificationDetail = (route: any) => {

  const { lang, item, dateEnglish } = NotificationDetailLogic(route)
  const { Styles, Height } = StyleComponent()

  return (
    <View style={[Styles.container]}>
      <ScrollView>
        <View style={[Styles.nojustycard2, { minHeight: Height / 2 }]}>
          <View style={[Styles.semiwidth, Styles.alignself, lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, { height: 30 }]}>
            <Text style={[Styles.font_bold_h4]}>{dateEnglish}</Text>
            <Text style={[Styles.font_bold_h4]}>{item.data.summary}</Text>
          </View>
          <Divider marginTop={5} />
          <View style={[Styles.semiwidth, Styles.alignself, lang == 'fa' ? Styles.rowEnd : Styles.rowStart,]}>
            <Text style={[Styles.font_bold_h4, { color: Color.darkGray, lineHeight: 30 }]}>{item.data.message}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default NotificationDetail;
