import React, { FC } from 'react';
import {
  View,
  Text,
  ScrollView,
} from 'react-native';
import { StyleComponent, Height } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/FontAwesome';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Copy from 'react-native-vector-icons/Ionicons';
import FastImage from 'react-native-fast-image'

export interface obj {
  item: any;
  lang: string;
  SobmitCode: (data: any) => void
}

const CreditDetail: FC<obj> = ({ item, lang, SobmitCode }) => {
  const { Styles } = StyleComponent()
  return (
    <Animatable.View
      animation="fadeInUpBig"
      style={[Styles.animated, { height: Height / 1.3 }]}>
      <ScrollView>
        <View
          style={[Styles.line, Styles.margintop, Styles.alignself, { height: 4 }]}
        />
        <View style={[Styles.sliderbox, Styles.margintop, Styles.boxbackimage]}>
          <FastImage source={{ uri: item.image }} style={[Styles.image, { overflow: 'hidden', borderRadius: 10 }]} resizeMode={FastImage.resizeMode.cover} />
        </View>
        <Text
          style={[
            Styles.h3,
            Styles.halfwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.margintop2,
          ]}>
          {' '}
          {item.title}
        </Text>

        <Text
          style={[
            Styles.h5,
            Styles.halfwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.margintop2,
          ]}>
          {' '}
          {item.description}
        </Text>
        <Divider width={'90%'} />
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.margintop2,
          ]}>
          {Language.terms}
        </Text>
        <Text
          style={[
            Styles.h5,
            Styles.halfwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.margintop2,
            { color: color.gray2 },
          ]}>
          {item.policy}
        </Text>
        <Divider width={'90%'} />
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.margintop2,
          ]}>
          {Language.businessinfo}
        </Text>

        <View
          style={[
            lang == 'fa' ? Styles.rowEndrevers : Styles.rowEnd,
            Styles.halfwidth,
            Styles.alignself,
            Styles.margintop,
          ]}>
          <Text
            style={[
              Styles.h4,
              lang == 'fa' ? Styles.paddingleft : Styles.paddingright,
              { color: color.gray2,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ },
            ]}>
            {item.phone}
          </Text>
          <Icon name="phone" size={20} color={color.blue} />
        </View>
        <View
          style={[
            lang == 'fa' ? Styles.rowEndrevers : Styles.rowEnd,
            Styles.halfwidth,
            Styles.alignself,
            Styles.margintop2,

          ]}>
          <Text
            style={[
              Styles.h4,
              lang == 'fa' ? Styles.paddingleft : Styles.paddingright,
              lang == 'fa' ? Styles.textleft : Styles.textright,
              { color: color.gray2,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ },
            ]}>
            {item.address}
          </Text>
          <Icon name="map-marker" size={20} color={color.blue} />
        </View>
        <Divider width={'90%'} />
        <View style={[Styles.alignCenter, lang == 'fa' ? Styles.rowtotalaroundrevers : Styles.rowtotalaround,]}>
          <CustombtnComponent
            titleStyle={{ fontSize: 14, color: color.white }}
            btnstyle={{ width: '40%' }}
            onClick={() => SobmitCode(item)}
            title={Language.routing}
          />
          <View style={[Styles.alignCenter, lang == 'fa' ? Styles.rowtotalaroundrevers : Styles.rowtotalaround, Styles.dashedbtn]}>
            <Text>{item.offer_code}</Text>
            <Copy name="copy-outline" size={18} color={color.gray2} />
          </View>
        </View>

        <Divider lineColor='transparent' />
      </ScrollView>
    </Animatable.View>
  );
};

export default CreditDetail;
