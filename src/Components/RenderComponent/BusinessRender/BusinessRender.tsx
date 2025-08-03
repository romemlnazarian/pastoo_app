import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { Rating } from 'react-native-ratings';
import Location from '../../../assets/SVG/locationIcon.svg';
import { BusinessRenderProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image';

const BusinessRender: FC<BusinessRenderProps> = ({ Direction, item, lang, onclick }) => {
  const { Styles } = StyleComponent();

  return useMemo(() => {
    return (
      <TouchableOpacity
        style={[
          Styles.card2,
          Styles.margintop2,
          Direction == 'left' ? Styles.rowStart : Styles.rowEnd,
        ]}
        activeOpacity={1}
        onPress={() => onclick(item)}>
        <View
          style={[
            Direction == 'left' ? Styles.rowStartReverse : Styles.rowEnd,
            Styles.alignCenter,
            { width: '80%', justifyContent: 'flex-end' },
          ]}>
          <View
            style={[
              Direction == 'left' ? Styles.paddingleft : Styles.paddingright,
              Styles.betweencolumn,
              { height: 85 },
            ]}>
            <Text
              style={[
                Styles.textnormal,
                { textAlign: Direction == 'left' ? 'left' : 'right' },
              ]}>
              {item?._source?.name?.M[lang]?.S}
            </Text>
            <View style={Direction == 'left' ? Styles.flexrow : Styles.flexrevers}>
              <Rating
                readonly={true}
                fractions={5}
                type="custom"
                ratingCount={5}
                imageSize={16}
                startingValue={item._source.rank?.N}
                ratingColor={color.blue}
                ratingBackgroundColor="#c8c7c8"
                tintColor={color.white}
                style={{
                  alignSelf: Direction == 'left' ? 'flex-start' : 'flex-end',
                }}
              />
              <Text
                style={[
                  Styles.h6,
                  Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
                  {
                    color: color.gray2,
                  },
                ]}>
                ({item._source?.user_comment?.L?.length} {Language.cm})
              </Text>
            </View>
            <View
              style={[
                Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowSpace,
                Direction == 'left' ? Styles.selstart : Styles.selfend,
                Styles.alignCenter,
              ]}>
              <Text
                style={[
                  Styles.h5,
                  Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
                  Styles.margintop,
                  { color: color.gray2 },
                ]}>
                {item?._source?.state?.M[lang]?.S}
              </Text>
              <Location />
            </View>
          </View>

          <View
            style={[
              Styles.imageitem,
              Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
            ]}>
            <FastImage
              source={{ uri: item._source.logo?.S }}
              style={[Styles.image]}
              resizeMode={FastImage.resizeMode.stretch}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  }, [item]);
};
export default BusinessRender;
