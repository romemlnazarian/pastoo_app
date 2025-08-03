import React, { useMemo } from 'react';
import { View, Text, Platform, KeyboardAvoidingView, Keyboard, } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Divider from '../../Components/Divider/divider';
import ExitModal from '../../Components/ExitModal/ExitModal';
import { loginLogic } from '../../Logic/AuthLogic/LoginLogic';
import AddlangModal from '../../Components/ModalComponent/AddLangModal/AddlangModal';
import { ExitApp } from '../../Helpers/BackHandler/ExitApp';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import LogoMobile from '../../assets/SVG/logomobile.svg';
import { Language } from '../../Utils/Language/i18n';
const Login = () => {
  const {
    direction,
    onSobmit,
    selectlang,
    HideAddlangModal,
    Phone,
    addingbtn,
    data,
    addlang,
    KeboardDismis,
    btn,
  } = loginLogic();
  const { exit, exitapp, Noexitapp } = ExitApp();
  const { Styles } = StyleComponent();
  console.log("LoginLogic in line 30 direction >> ", direction);
  const input = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ textAlign: 'center', }}
        line={12}
        placehold={Language.enter_phone}
        containerStyle={{
          width: '95%',
          borderRadius: 20,
        }}
        sobmitText={(val: string) => btn(val)}
        maxlength={10}
        icon={<Text style={[Styles.font_bold_h4, { color: color.gray2 }]}>+61</Text>}
        lineheight={true}
        keyboard="numeric"
        defaultval={Phone}
        dirStyle="rtl"
      />
    );
  }, [Phone]);

  const Addlang = useMemo(() => {
    return (
      <AddlangModal
        hide={HideAddlangModal}
        selectlangchange={() => selectlang()}
        addingbtnchange={() => addingbtn()}
        addlang={addlang}
        containerStyles
      />
    );
  }, [HideAddlangModal, data]);
  const loaguot = useMemo(() => {
    return (
      <ExitModal
        visible={exit}
        onLogout={exitapp}
        onHide={() => Noexitapp()}
        title={Language.logout}
      />
    );
  }, [exit]);
  return (
    <View style={Styles.container} onStartShouldSetResponder={KeboardDismis}>
      <KeyboardAvoidingView
        onResponderEnd={() => Keyboard.dismiss()}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}>
        <View style={[Styles.container, Styles.alignCenter]}>
          <Divider lineColor="transparent" />
          <Divider lineColor="transparent" />
          <LogoMobile />
          <Divider lineColor="transparent" />
          <Text style={[Styles.h2, Styles.margintop]}>{Language.signIn}</Text>
          <Text
            style={[Styles.h4, Styles.margintop, { color: color.normalgray }]}>
            {Language.signIndis}
          </Text>
          <Divider lineColor="transparent" />
          {input}
          <View style={[Styles.rowtotalaround, { width: '90%' }]}></View>
          <View
            style={[
              Styles.lnagapp,
              Styles.rowtotalaround,
              { justifyContent: direction == 'left' ? 'flex-end' : 'flex-start' },
            ]}></View>
          {Addlang}
          <Divider lineColor="transparent" />
          <CustombtnComponent
            titleStyle={{ fontSize: 16, color: color.white }}
            btnstyle={{ width: '90%', marginTop: 50 }}
            onClick={() => onSobmit()}
            title={Language.confirm}
            active={false}
          />
          <ActivityIndicatorScreen Color={color.red} top={'5%'} />
          {loaguot}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Login;
