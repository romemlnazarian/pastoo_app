import React, { useState } from 'react';
import { View, Text } from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { Language } from '../../Utils/Language/i18n';
import Divider from '../../Components/Divider/divider';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import { SettingLogic } from '../../Logic/OtherLogic/SettingLogic';
import Picker from '../../Components/Pickercomponent/Picker';
import { Switch } from 'react-native-switch';
import Color from '../../Utils/Color';
import LanguageIcon from '../../assets/SVG/language.svg';

const Setting = (props: any) => {
  const { Styles } = StyleComponent();
  const { lang, swichval, swichbtn } = SettingLogic(props);
  const [x, setx] = useState([
    { id: 1, label: 'salam' },
    { id: 2, label: 'salam' },
  ]);
  console.warn(lang)
  return (
    <View style={[Styles.container]}>
      <View style={[Styles.halfwidth2, Styles.alignself]}>
        <Picker
          list={x}
          title={Language.country}
          width="100%"
          onClose={(e: any) => {
            console.log(e.name);
          }}
          value={'salam'}
          // disable={disable}
          showdefaultOption={true}
          select={Language.country}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.littlepicker}
          icon={lang == 'fa' ? 'keyboard-arrow-left' : 'keyboard-arrow-right'}
        />
      </View>
      <Divider width={'90%'} marginTop={10} />
      <View
        style={[
          Styles.halfwidth2,
          Styles.alignself,
          lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          Styles.margintop2,
        ]}>
        <Switch
          value={lang == 'fa' ? false : true}
          onValueChange={val => swichbtn(val)}
          activeText={lang == 'fa' ? 'fa' : 'en'}
          inActiveText={lang}
          circleSize={18}
          barHeight={23}
          circleBorderWidth={0}
          backgroundActive={lang == 'fa' ? color.purple : color.blue}
          backgroundInactive={lang == 'fa' ? color.purple : color.blue}
          circleActiveColor={color.white}
          circleInActiveColor={color.white}
          switchLeftPx={5}
          switchRightPx={5}
          switchWidthMultiplier={3.2}
        />
        <View style={[lang == 'fa' ? Styles.flexrow : Styles.flexrevers, Styles.alignCenter]}>
          <Text style={[Styles.h4, lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2]}>{Language.selectlang}</Text>
          <LanguageIcon />
        </View>
      </View>
      <Divider width={'90%'} />
    </View>
  );
};

export default Setting;
