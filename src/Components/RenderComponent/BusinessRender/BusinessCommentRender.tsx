import React, { FC } from 'react';
import { Text, TouchableOpacity, Dimensions, View } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import Icon from 'react-native-vector-icons/AntDesign';
import { Rating } from 'react-native-ratings';
import { BusinessCommentProps } from '../../../PropsType/PropsType';
export interface obj {
  item: BusinessCommentProps;
  lang: string;
  likebtn: () => void
  dislikebtn: () => void
  likeCount: number,
  dislikeCount: number,
}
const Width = Dimensions.get('screen').width;
var moment = require('moment-jalaali');

const BusinessCommentRender: FC<obj> = ({ item, lang, likebtn, dislikebtn, likeCount, dislikeCount }) => {
  const dateEnglish = moment.unix(item.date_time.N).format('MM/DD/YYYY');
  const datepersion = moment.unix(item.date_time.N).format(' jYYYY/jMM/jD');
  const { Styles } = StyleComponent()

  console.log("peyman 201071 >> ",item)

  return (
    <View
      style={[
        Styles.card2,
        Styles.margintop2,
        { width: Width - 20, marginLeft: 10, marginRight: 10, zIndex: 1 },
      ]}>
      <View style={[Styles.rowtotal, { flexDirection: lang == 'fa' ? 'row-reverse' : 'row' }]}>
        <View style={{ flexDirection: lang == 'fa' ? 'row-reverse' : 'row' }}>
          <View
            style={[
              Styles.justycenter,
              Styles.comentimage,
              { backgroundColor: color.opacityblue },
            ]}>
            <Icon name="user" size={20} color={color.blue} />
          </View>
          <View
            style={[
              lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
              Styles.betweencolumn,
            ]}>
            <Text
              style={[Styles.h4, { textAlign: lang == 'fa' ? 'right' : 'left' }]}>
              {item?.name?.S} {item?.Last_name?.S}
            </Text>
            <Text
              style={[
                Styles.h5,
                {
                  textAlign: lang == 'fa' ? 'right' : 'left',
                  color: color.gray2,
                  // fontFamily: lang == 'fa' ? mediumFont : 'Roboto',
                },
              ]}>
              {lang == 'fa' ? datepersion : dateEnglish}
            </Text>
          </View>
        </View>
        <Rating
          readonly={true}
          fractions={5}
          type="custom"
          ratingCount={5}
          imageSize={16}
          startingValue={parseFloat((item.rank !== undefined && item.rank.N !== undefined) ? item.rank.N : '0')}
          ratingColor={color.blue}
          ratingBackgroundColor="#c8c7c8"
          tintColor={color.white}
          style={lang == 'fa' ? Styles.paddingleft : Styles.marginright2}
        />
      </View>
      <Text
        style={[
          Styles.h4,
          Styles.semiwidth,
          Styles.alignself,
          Styles.margintop,
          {
            textAlign: lang == 'fa' ? 'right' : 'left',
            color: color.darkGray,

            // fontFamily: lang == 'fa' ? mediumFont : 'Roboto',
          },
        ]}>
        {item?.text?.S}
      </Text>
    </View>
  );
};
export default BusinessCommentRender;
