import React, { FC, useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StyleComponent, Width } from '../../../Utils/Styles';
import { Language } from '../../../Utils/Language/i18n';
import color from '../../../Utils/Color';
import Divider from '../../Divider/divider';
import { findJobRenderProps } from '../../../PropsType/PropsType';
import FastImage from 'react-native-fast-image';

const FindJobDetailRender: FC<findJobRenderProps> = ({ item, onClick, lang }) => {
  const { Styles } = StyleComponent();

  return useMemo(() => {
    return (
      <TouchableOpacity
        onPress={() => onClick(item)}
        style={[
          Styles.card2,
          { width: Width - 20, marginLeft: 10, marginRight: 10 },
        ]}
        activeOpacity={0.6}>
        <View
          style={[
            lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
            Styles.fullwidth,
          ]}>
          <View style={[Styles.rowcolumn, { width: '65%' }]}>
            <Text
              style={[
                Styles.h4,
                lang == 'fa' ? Styles.textright : Styles.textleft,
                {
                  color: color.black,
                },
              ]}>
              {item._source.title.S}
            </Text>
            <View>
              <Text
                style={[
                  Styles.h5,
                  lang == 'fa' ? Styles.textright : Styles.textleft,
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
              source={{ uri: item._source.logo.L[0].url }}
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
            Styles.semiwidth,
          ]}>
          <View
            style={[
              lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
              Styles.fullwidth,
            ]}>
            <Text
              style={[
                Styles.h5,
                lang == 'fa' ? Styles.textright : Styles.textleft,
                {
                  color: color.black,
                },
              ]}>
              {item._source.type_cooperation.S}
            </Text>
            <Text
              style={[
                Styles.h4,
                lang == 'fa' ? Styles.textright : Styles.textleft,
                {
                  color: color.gray2,
                },
              ]}>
              {Language.cooperation} :
            </Text>
          </View>
          <View
            style={[
              lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
              Styles.margintop2,
              Styles.fullwidth,
            ]}>
            <Text
              style={[
                Styles.h5,
                lang == 'fa' ? Styles.textright : Styles.textleft,
                {
                  color: color.black,
                },
              ]}>
              {item._source.state.S}/{item._source.country.S}
            </Text>
            <Text
              style={[
                Styles.h4,
                lang == 'fa' ? Styles.textright : Styles.textleft,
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
  }, [item]);
};

export default FindJobDetailRender;
