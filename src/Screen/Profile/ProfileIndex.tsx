import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { ProfileIndexLogic } from '../../Logic/ProfileLogic/ProfileIndexLogic';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import ProfileInfo from './ProfileInfo';
import ProfileFavorite from './ProfileFavorite';
const ProfileIndex = () => {
  const { lang, changepagebtn, changepage, profile, Sobmitjob, Sobmitbusiness, item } =
    ProfileIndexLogic();
  const { Styles } = StyleComponent();

  return (
    <View style={Styles.container}>
      <View
        style={[
          lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
          Styles.tabBox,
          Styles.alignCenter,
          Styles.fullwidth,
          { borderBottomColor: color.gray },
        ]}>
        <TouchableOpacity
          onPress={() => changepagebtn('favorite')}
          style={[
            Styles.justycenter,
            {
              height: 50,
              width: '50%',
              borderBottomWidth: changepage == 'favorite' ? 2 : 0,
              borderBottomColor:
                changepage == 'favorite' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'favorite' ? color.purple : color.gray2 },
            ]}>
            {Language.favorite}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onFocus={() => console.warn('1')}
          onPress={() => changepagebtn('info')}
          style={[
            Styles.justycenter,

            lang == 'fa' ? Styles.marginright : Styles.marginleft,
            {
              width: '50%',
              height: 50,
              borderBottomWidth: changepage == 'info' ? 2 : 0,
              borderBottomColor: changepage == 'info' ? color.purple : 'none',
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'info' ? color.purple : color.gray2 },
            ]}>
            {Language.information}
          </Text>
        </TouchableOpacity>
      </View>
      {changepage == 'info' ? <ProfileInfo /> : <ProfileFavorite item={profile} />}
    </View>
  );
};

export default ProfileIndex;
