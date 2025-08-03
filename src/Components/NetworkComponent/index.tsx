import React, { useEffect } from 'react';
import { View, Text, } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Language } from '../../Utils/Language/i18n';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons'

const NetworkComponent = () => {

  const { Styles, Width, Height } = StyleComponent()
  const { lang } = useRedux()

  return (
    <View style={[Styles.container, { backgroundColor: color.white }]}>
      <View style={{
        height: 40, width: '100%', justifyContent: 'center', alignItems: 'center'
        , backgroundColor: color.purple, flexDirection: lang == 'fa' ? 'row-reverse' : 'row'
      }}>
        <Icon name={'cloud-offline-outline'} color={color.darkblack} size={30} />
        <Text style={[Styles.h4, lang == 'fa' ? Styles.marginright : Styles.marginleft,
        { color: color.darkblack, textAlign: lang == 'fa' ? 'right' : 'left' }]}>
          {Language.networkError}
        </Text>
      </View>
      <View style={[Styles.justycenter, { flex: 1, }]}>
        <Icon name={'cloud-offline-outline'} color={color.darkblack} size={35} />
        <Text style={[Styles.h1, Styles.marginbottom, { color: color.darkblack }]}>
          {Language.networkErrorTitle}
        </Text>
        <Text style={[Styles.h5, Styles.marginbottom, { color: color.darkblack }]}>
          {Language.networkErrorText}
        </Text>
      </View>
    </View>
  );
};

export default NetworkComponent;