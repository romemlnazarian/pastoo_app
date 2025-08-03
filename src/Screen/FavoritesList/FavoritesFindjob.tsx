import React, { FC } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { FavoritesFindjobProps } from './FavoritesFindjobProps';
import FastImage from 'react-native-fast-image';

const FavoritesFindjob: FC<FavoritesFindjobProps> = ({ lang, Sobmit, item }) => {
  const { Styles } = StyleComponent();
  return (
    <TouchableOpacity
      onPress={() => Sobmit(item)}
      key={item.id}
      style={[Styles.card2, Styles.betweencolumn, Styles.margintop2]}
      activeOpacity={0.6}>
      <View
        style={[
          lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
          { width: '100%' },
        ]}>
        <View
          style={[
            Styles.rowcolumn,
            lang == 'fa' ? Styles.marginright2 : Styles.marginleft2,
            { width: '65%' },
          ]}>
          <Text
            style={[
              Styles.h3,
              {
                textAlign: lang == 'fa' ? 'right' : 'left',
                color: color.black,
              },
            ]}>
            {item.title}
          </Text>
          <View>
            <Text
              style={[
                Styles.h4,
                {
                  // alignSelf:'flex-end',
                  color: color.gray2,
                  textAlign: lang == 'fa' ? 'right' : 'left',
                },
              ]}>
              {item.business}
            </Text>
          </View>
        </View>

        <View
          style={[
            Styles.imageitetwo,
            lang == 'fa' ? Styles.marginright2 : Styles.marginleft2,
          ]}>
          <FastImage
            source={{ uri: item.logo }}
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
          // lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
          { width: '95%' },
        ]}>
        <View
          style={[
            //   lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
            lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
            { width: '100%' },
          ]}>
          <Text
            style={[
              Styles.h4,
              {
                textAlign: lang == 'fa' ? 'right' : 'left',
                color: color.black,
              },
            ]}>
            {item.type_cooperation}
          </Text>
          <Text
            style={[
              Styles.h4,
              {
                color: color.gray2,
                textAlign: lang == 'fa' ? 'left' : 'right',
              },
            ]}>
            {Language.cooperation} :
          </Text>
        </View>
        <View
          style={[
            //   lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
            lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
            Styles.margintop2,
            { width: '100%' },
          ]}>
          <Text
            style={[
              Styles.h4,
              {
                textAlign: lang == 'fa' ? 'right' : 'left',
                color: color.black,
              },
            ]}>
            {item.state}/{item.city}
          </Text>
          <Text
            style={[
              Styles.h4,
              {
                color: color.gray2,
                textAlign: lang == 'fa' ? 'left' : 'right',
              },
            ]}>
            <Text style={[Styles.h4, { color: color.gray2 }]}>
              {Language.company}
              {Language.company}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FavoritesFindjob;
