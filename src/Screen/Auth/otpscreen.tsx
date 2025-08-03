import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import Divider from '../../Components/Divider/divider';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import { Language } from '../../Utils/Language/i18n';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import LogoMobile from '../../assets/SVG/logomobile.svg';
import { OtpLogic } from '../../Logic/AuthLogic/OtpLogic';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { ExitApp } from '../../Helpers/BackHandler/ExitApp';
import ExitModal from '../../Components/ExitModal/ExitModal';

const otpscreen = (route: any) => {
  const {
    lang,
    code,
    disableBtnResendCode,
    setCode,
    resendVerifyCode,
    Sobmit,
    backpage,
    phoneCode,
    counter,
    KeboardDismis
  } = OtpLogic(route);
  const { exit, exitapp, Noexitapp } = ExitApp();
  const { Styles } = StyleComponent();

  const memoinput = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ textAlign: 'center' }}
        line={1}
        placehold={'__   __   __   __   __   __'}
        containerStyle={{
          width: '90%',
          borderRadius: 20,
          flexDirection: 'row',
        }}
        sobmitText={(val: string) => setCode(val)}
        maxlength={6}
        lineheight={false}
        keyboard="numeric"
      // defaultval={code}
      />
    );
  }, [code]);

  return (
    <View style={[Styles.container, Styles.alignCenter]}
      onStartShouldSetResponder={KeboardDismis}
    >
      <Divider lineColor="transparent" />
      <Divider lineColor="transparent" />
      <LogoMobile />
      <Divider lineColor="transparent" />
      <Text style={[Styles.h1, Styles.margintop, { fontWeight: 'bold' }]}>
        {Language.otp}
      </Text>
      <View
        style={[
          Styles.rowtotal,
          Styles.margintop,
          { width: lang === 'fa' ? '65%' : '65%' },
        ]}>
        <Text
          style={[
            Styles.h4,
            { color: color.normalgray },
          ]}>
          +{phoneCode}
        </Text>
        <TouchableOpacity onPress={() => backpage()}>
          <Text style={[Styles.h4, { color: color.purple }]}>
            {Language.changenumber}
          </Text>
        </TouchableOpacity>
      </View>

      <Divider lineColor="transparent" />
      {memoinput}

      <TouchableOpacity
        disabled={disableBtnResendCode}
        onPress={() => resendVerifyCode()}>
        <Text
          style={[
            Styles.textnormal,
            {
              alignSelf: 'center',
            },
          ]}>
          {disableBtnResendCode == true
            ? Language.expirationcode
            : Language.resendcode}{' '}
          {counter == 0 ? '' : counter}
        </Text>
      </TouchableOpacity>
      <View style={[Styles.halfwidth2, Styles.rowtotalaround]}></View>
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white }}
        btnstyle={{ width: '90%', marginTop: 50 }}
        onClick={() => Sobmit()}
        title={Language.confirm}
        active={false}
      />
      <ActivityIndicatorScreen Color={color.red} top={'5%'} />
      <ExitModal
        visible={exit}
        onLogout={exitapp}
        onHide={() => Noexitapp()}
        title={Language.logout}
      />
      <Divider lineColor="transparent" />
    </View>
  );
};

export default otpscreen;
