import React, { FC, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import { Language } from '../../../Utils/Language/i18n';
import color from '../../../Utils/Color';
import Divider from '../../Divider/divider';
import { findJobRenderProps } from '../../../PropsType/PropsType';
import FastImage from 'react-native-fast-image'



const FindJobRender: FC<findJobRenderProps> = ({ item, onClick,Direction  }) => {
  const { Styles } = StyleComponent()

  

  return useMemo(() => {

    // console.log("item._source?.logo?.L[0].M?.url?.S",item._source?.logo?.L[0].M?.url?.S);
    

    return (
      <TouchableOpacity
        onPress={() => onClick(item)}
        key={item._source.id.S}
        style={[Styles.card2, Styles.betweencolumn, Styles.margintop2]}
        activeOpacity={0.6}>
        <View
          style={[
            Styles.fullwidth,
            Direction == 'left' ? Styles.rowEndrevers : Styles.rowEnd,
          ]}>
          <View
            style={[
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Styles.rowcolumn,
              { width: '65%' },
            ]}>
            <Text
              style={[
                Styles.h3,
                Direction == 'left' ? Styles.textleft : Styles.textright,
              ]}>
              {item._source.title.S}
            </Text>
            <View>
              <Text
                style={[
                  Styles.h4,
                  Direction == 'left' ? Styles.textleft : Styles.textright,
                  {
                    color: color.gray2,
                  },
                ]}>
                {item._source.business.S}
              </Text>
            </View>
          </View>

          <View style={Styles.imageitetwo}>
            <FastImage
              source={{ uri: item._source?.logo?.L[0].M?.url?.S.toString()}}
              style={Styles.image}
              resizeMode={FastImage.resizeMode.stretch}
            />
          </View>
        </View>
        <Divider marginTop={5} />

        <View
          style={[
            Styles.betweencolumn,
            Styles.alignself,
            Styles.margintop2,
            { width: '95%' },
          ]}>
          <View
            style={[
              Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
              { width: '100%' },
            ]}>
            <Text
              style={[
                Styles.h4,
                Direction == 'left' ? Styles.textleft : Styles.textright,

              ]}>
              {item._source.type_cooperation.S}
            </Text>
            <Text
              style={[
                Styles.h4,
                Direction == 'left' ? Styles.textleft : Styles.textright,
                {
                  color: color.gray2,
                },
              ]}>
              {Language.cooperation} :
            </Text>
          </View>
          <View
            style={[
              Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
              Styles.margintop2,
              { width: '100%' },
            ]}>
            <Text
              style={[
                Styles.h5,
                Direction == 'left' ? Styles.textleft : Styles.textright,
              ]}>
              {item._source.state.S}/{item._source.country.S}
            </Text>
            <Text
              style={[
                Styles.h4,
                Direction == 'left' ? Styles.textleft : Styles.textright,
                {
                  color: color.gray2,
                },
              ]}>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language.locaton} {Language.company}
              </Text>
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }, [item])
}
export default FindJobRender
