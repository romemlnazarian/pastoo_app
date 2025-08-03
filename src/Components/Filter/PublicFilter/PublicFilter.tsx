import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import Divider from '../../Divider/divider';
import color from '../../../Utils/Color';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
import { FilterPublicLogic } from '../../../Logic/OtherLogic/FilterPublicLogic';
const PublicFilter = (route: any) => {
  const { Styles } = StyleComponent()

  const { lang, item, onSubmit, selectedValue, Sobmit } = FilterPublicLogic(route);
  return (
    <View style={Styles.container}>
      <ScrollView>
        {item.map((el: any) => (
          <TouchableOpacity
            activeOpacity={0.8}
            key={el.id}
            onPress={() => onSubmit(el)}
            delayPressIn={0}>
            <View
              style={[
                Styles.justycenter,
                Styles.alignself,
                {
                  width: '90%',
                  height: 50,
                  borderBottomWidth: 1,
                  borderBottomColor: color.lightgray4,
                },
              ]}>
              <View style={[lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers, Styles.alignCenter, Styles.fullwidth]}>
                <Text
                  style={[
                    Styles.h4,
                    lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
                    {
                      // fontFamily: lang == 'fa' ? normalFont : 'Roboto',
                      color:
                        selectedValue.id == el.id ? color.blue : color.darkGray,
                    },
                  ]}>
                  {lang == 'fa' ? el.title : el.title_en}
                </Text>
                <View
                  style={[
                    Styles.justycenter,
                    Styles.circlepicker,
                    lang == 'fa' ? { right: 0 } : { left: 0 },
                    {
                      borderColor:
                        selectedValue?.id == el.id ? color.blue : color.gray2,
                      position: 'relative'
                    },
                  ]}>
                  <View
                    style={[
                      Styles.circlecheck3,
                      {
                        backgroundColor:
                          selectedValue?.id == el.id ? color.blue : color.white,
                        borderRadius: 50,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        <Divider lineColor='transparent' />
        <Divider lineColor='transparent' />
        <Divider lineColor='transparent' />
        <Divider lineColor='transparent' />

        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => Sobmit()}
          title={Language.confirm}
          active={false}
        />
      </ScrollView>
    </View>
  );
};

export default PublicFilter;
