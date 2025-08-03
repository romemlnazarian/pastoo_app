import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import { CreditIndex } from '../../Logic/CreditLogic/CreditIndex';
import CreditAwards from './CreditAwards';
import CreditReceive from './CreditReceive';
import CreditHistory from './CreditHistory';
import Notfound from '../../assets/SVG/notfound.svg';

const CreditGift = () => {
  const { Direction, lang, changepagebtn, changepage, Getoffer } = CreditIndex();
  const { Styles, Height } = StyleComponent()

  return (
    <View style={Styles.container}>
      <View
        style={[
          Direction == 'left' ? Styles.rowtotalaroundrevers : Styles.rowtotalaround,
          Styles.tabBox,
          Styles.alignCenter,
          Styles.fullwidth,
          { borderBottomColor: color.gray },
        ]}>
        <TouchableOpacity
          onFocus={() => console.warn('1')}
          onPress={() => changepagebtn('history')}
          style={[
            Styles.justycenter,

            Direction == 'left' ? Styles.marginleft : Styles.marginright,
            {
              width: '30%',
              height: 50,
              borderBottomWidth: changepage == 'history' ? 2 : 0,
              borderBottomColor:
                changepage == 'history' ? color.purple : 'none',
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'history' ? color.purple : color.gray2 },
            ]}>
            {Language.history}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changepagebtn('receive')}
          style={[
            Styles.justycenter,
            {
              height: 50,
              width: '35%',
              borderBottomWidth: changepage == 'receive' ? 2 : 0,
              borderBottomColor:
                changepage == 'receive' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'receive' ? color.purple : color.gray2 },
            ]}>
            {Language.receive}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changepagebtn('awards')}
          style={[
            Styles.justycenter,
            {
              height: 50,
              width: '30%',
              borderBottomWidth: changepage == 'awards' ? 2 : 0,
              borderBottomColor:
                changepage == 'awards' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'awards' ? color.purple : color.gray2 },
            ]}>
            {Language.awards}
          </Text>
        </TouchableOpacity>
      </View>
      {changepage == 'awards' ?
        Getoffer.length == 0 ?
          <View
            style={[
              Styles.halfwidth2,
              Styles.alignself,
              Styles.justycenter,
              { height: Height / 2 },
            ]}>
            <Notfound />
          </View> :
          <CreditAwards item={Getoffer} />
        : changepage == 'receive' ?
          Getoffer.length == 0 ?
            <View
              style={[
                Styles.halfwidth2,
                Styles.alignself,
                Styles.justycenter,
                { height: Height / 2 },
              ]}>
              <Notfound />
            </View> :
            <CreditReceive item={Getoffer} />
          :
          <CreditHistory />
      }
    </View>
  );
};

export default CreditGift;
