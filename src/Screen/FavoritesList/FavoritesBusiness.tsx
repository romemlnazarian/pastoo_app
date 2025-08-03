import React, { FC } from 'react';
import { Text, TouchableOpacity, Dimensions, View } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Rating } from 'react-native-ratings';
import Location from '../../assets/SVG/locationIcon.svg';
import FastImage from 'react-native-fast-image';

export interface obj {
  item: any;
  lang: string;
  onclick(item: any): void;
}

const FavoritesBusiness: FC<obj> = ({ item, lang, onclick }) => {
  const { Styles } = StyleComponent()
  return (
    <TouchableOpacity
      style={[
        Styles.card2,
        Styles.margintop2,
        lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
      ]}
      activeOpacity={0.6}
      onPress={() => onclick(item)}>
      <View
        style={[
          lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
          Styles.alignCenter,
          { width: '80%', justifyContent: 'flex-end' },
        ]}>
        <View
          style={[
            lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
            Styles.betweencolumn,
            { width: '50%', height: 80 },
          ]}>
          <Text
            style={[
              Styles.h5,
              { textAlign: lang == 'fa' ? 'right' : 'left' },
            ]}>
            {item.name}
          </Text>
          <View>
            <Rating
              type="custom"
              readonly={true}
              fractions={5}
              ratingCount={5}
              imageSize={16}
              ratingColor={color.blue}
              ratingBackgroundColor='#c8c7c8'
              tintColor={color.white}
              startingValue={item.rank}
              // onFinishRating={this.ratingCompleted}
              style={{
                alignSelf: lang == 'fa' ? 'flex-end' : 'flex-start',
              }}
            />
          </View>
          <View
            style={[
              lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
              lang == 'fa' ? Styles.selfend : Styles.selstart,
              { width: '95%' },
            ]}>
            <Text style={[Styles.h5, lang == 'fa' ? Styles.marginright : Styles.marginleft, { color: color.gray2 }]}>
              {item.state}/{item.city}
            </Text>
            <Location />
          </View>
        </View>

        <View style={Styles.imageitem}>
          <FastImage
            source={{ uri: item.image }}
            style={Styles.image}
            resizeMode="stretch"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default FavoritesBusiness;
