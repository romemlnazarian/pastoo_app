import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { Language } from '../../Utils/Language/i18n';
import Divider from '../../Components/Divider/divider';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import { CiticsLogic } from '../../Logic/OtherLogic/CiticsLogic';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';

const Citics = () => {
  const { lang, Sobmit, KeboardDismis, setText } = CiticsLogic();
  const { Styles } = StyleComponent();
  const input = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{
          textAlign: lang == 'fa' ? 'right' : 'left',
          width: '100%',
          height: '100%',
        }}
        line={12}
        placehold={Language.text}
        containerStyle={{
          width: '95%',
          height: 180,
        }}
        sobmitText={(val: string) => setText(val)}
        maxlength={500}
        lineheight={false}
        keyboard="default"
        multiline={true}
      />
    );
  }, []);
  return (
    <View style={[Styles.container]} onStartShouldSetResponder={KeboardDismis}>
      <Text
        style={[
          Styles.h3,
          Styles.alignself,
          Styles.textalign,
          Styles.margintop,
        ]}>
        {Language.feedback_title}
      </Text>
      <Divider lineColor="transparent" />
      {input}
      <Divider lineColor="transparent" />
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white }}
        btnstyle={{ width: '90%' }}
        onClick={() => Sobmit()}
        title={Language.confirm}
        active={false}
      />
      <ActivityIndicatorScreen Color={color.red} top={'5%'} />
    </View>
  );
};

export default Citics;
