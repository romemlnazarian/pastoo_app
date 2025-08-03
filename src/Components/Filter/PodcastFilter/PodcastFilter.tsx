import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MarketFilterLogic } from '../../../Logic/MarketLogic/MarketFilterLogic';
import Divider from '../../Divider/divider';
import color from '../../../Utils/Color';
import { Switch } from 'react-native-switch';
import Picker from '../../Pickercomponent/Picker';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
import Slider from '@react-native-community/slider';
import ActivityIndicator from '../../../Helpers/ActivityIndicator/ActivityIndicator';
import { PodcastFilterLogic } from '../../../Logic/PodcastLogic/PodcastFilterLogic';
import Arrow from 'react-native-vector-icons/MaterialIcons';
const data = [
  { id: 1, title: 'فیلم و نمایش' },
  { id: 2, title: 'ورزشی' },
  { id: 3, title: 'حیوانات خانگی' },
  { id: 4, title: 'عکاسی و فیلم برداری' },
  { id: 5, title: 'تکنولوژی' },
  { id: 6, title: 'بازی و سرگرمی' },
  { id: 7, title: 'دانستنی' },
  { id: 8, title: 'آموزشی' },
];

const PodcastFilter = () => {
  const {
    Styles,
    lang,
    sethidecategory,
    sethidecategorylang,
    hidecategory,
    hidecategorylang,
    btncategory,
    idcategory
  } = PodcastFilterLogic();

  return (
    <View style={Styles.container}>
      <ScrollView>
        {/* <Divider width={'93%'} /> */}
        <View style={[Styles.fullcard]}>
          <TouchableOpacity
            onPress={() => sethidecategory(!hidecategory)}
            style={[
              Styles.semiwidth,
              Styles.alignself,
              lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
              Styles.alignCenter,
              { height: 40 },
            ]}>
            <Text style={[Styles.h3]}>{Language.category}</Text>
            <View>
              <Arrow
                name={
                  hidecategory == false
                    ? 'keyboard-arrow-up'
                    : 'keyboard-arrow-down'
                }
                size={25}
                color={color.black}
              />
            </View>
          </TouchableOpacity>

          {hidecategory &&
            data.map((el, index) => (
              <TouchableOpacity
                onPress={() => btncategory(el.id)}
                key={el.id}
                style={[
                  Styles.searchbox,
                  lang == 'fa' ? Styles.rowEndrevers : Styles.rowEnd,
                  Styles.alignCenter,
                ]}>
                <Text
                  style={[
                    Styles.h4,
                    lang == 'fa' ? Styles.paddingleft2 : Styles.paddingright2,
                    { color: color.darkGray },
                  ]}>
                  {el.title}
                </Text>
                <View
                  style={[
                    Styles.checkbox,
                    lang == 'fa' ? Styles.marginleft2 : Styles.marginright2,
                    { borderColor: color.darkGray, backgroundColor: idcategory != el.id ? color.white : color.blue },
                  ]}
                />
              </TouchableOpacity>
            ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default PodcastFilter;
