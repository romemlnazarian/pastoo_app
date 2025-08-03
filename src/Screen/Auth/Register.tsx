import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { RegisterLogic } from '../../Logic/AuthLogic/RegisterLogic';
import Picker from '../../Components/Pickercomponent/Picker';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { ScrollView } from 'react-native-gesture-handler';
import Color from '../../Utils/Color';
const Register = (route: any) => {
  const {
    Direction,
    ageValue,
    setageValue,
    stateValue,
    cityValue,
    setcityValue,
    lang,
    onSobmit,
    ageData,
    stateData,
    disable,
    selectCity,
    cityData,
    setgiftcode,
  } = RegisterLogic(route);
  const { Styles } = StyleComponent();

  const input = useMemo(() => {
    return {
      back: (
        <TextInputComponent
          inputStyle={Direction == 'left' ? Styles.textleft : Styles.textright}
          line={12}
          placehold={Language.avenue}
          containerStyle={{
            width: '92%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setcityValue(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
        />
      ),
      giftcode: (
        <TextInputComponent
          inputStyle={Direction == 'left' ? Styles.textleft : Styles.textright}
          line={12}
          containerStyle={{
            width: '92%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setgiftcode(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
        />
      ),
    };
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={Styles.container}>
      <ScrollView>
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright
            ]}>
            {Language.ageGroup}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={ageData}
          title={Language.ageGroup}
          width="100%"
          onClose={(e: any) => {
            setageValue(e.name);
          }}
          value={ageValue}
          disable={disable}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright
            ]}>
            {Language.state}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={stateData}
          title={Language.state}
          width="100%"
          onClose={(e: any) => {
            selectCity(e.name);
          }}
          value={stateValue}
          disable={disable}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <View>
          <View
            style={[
              Styles.halfwidth,
              Styles.alignself,
              Styles.alignCenter,
              Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
            ]}>
            <Text
              style={[
                Styles.h4,
                Styles.alignself,
                Styles.margintop2,
                Direction == 'left' ? Styles.textleft : Styles.textright
              ]}>
              {Language.district}
            </Text>
            <Text
              style={[
                Styles.h4,
                Styles.alignself,
                Styles.margintop2,
                Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
                Direction == 'left' ? Styles.textleft : Styles.textright,
                { color: color.red },
              ]}>
              *
            </Text>
          </View>
          <Picker
            list={cityData}
            title={Language.district}
            width="100%"
            onClose={(e: any) => {
              setcityValue(e.name);
            }}
            value={cityValue}
            disable={disable}
            showdefaultOption={true}
            select={Language.select}
            titlecolor={color.black}
            coloricon={color.darkGray}
            containerStyle={Styles.pickcard}
            icon={'arrow-drop-down'}
          />

        </View>
        <View
          style={[
            Styles.halfwidth2,
            Styles.alignself,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
            Styles.marginbottom2,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright
            ]}>
            {Language.giftCode}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
              { color: Color.purple },
            ]}>
            ({Language.optional})
          </Text>
        </View>

        {input.giftcode}
        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" marginTop={5} />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={Styles.halfwidth}
          onClick={() => onSobmit()}
          title={Language.register}
          active={false}
        />
        <ActivityIndicator Color={color.red} top={2} />
        <Divider lineColor="transparent" marginTop={5} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Register;
