import React from 'react';
import {
  Modal,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import color from '../../../Utils/Color';
const Height = Dimensions.get('screen').height;
import { StyleComponent } from '../../../Utils/Styles';
import Check from 'react-native-vector-icons/Entypo'
import Divider from '../../Divider/divider';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../../Utils/Language/i18n';
import { useRedux } from '../../../Redux/useRedux/useRedux';

export interface obj {
  successvisible: boolean
}

export const SucessRegisterModal = (props: obj) => {
  const { Styles } = StyleComponent()
  const { lang } = useRedux()
  const navigation = useNavigation()
  return (
    <Modal animationType="slide" transparent={true} visible={props.successvisible}>
      <View style={Styles.centeredView}>
        <View style={[Styles.modalView, Styles.alignCenter, { height: Height * 0.35, width: '90%' }]}>
          <View style={[Styles.justycenter, Styles.margintop, { width: 80, height: 80, borderRadius: 80, backgroundColor: color.green }]}>
            <View style={[Styles.justycenter, { width: 50, height: 50, borderRadius: 50, backgroundColor: color.white }]}>
              <Check name='check' size={30} color={color.blue} />
            </View>
          </View>
          <Text style={[Styles.margintop, { fontSize: 16 }]}>{Language.request}</Text>
          <Divider lineColor="transparent" />
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => navigation.navigate('DrawerTab', { screen: 'home' })}
            style={[Styles.justycenter, {
              width: '90%',
              backgroundColor: color.purple,
              borderRadius: 12,
              height: 45,
              borderColor: color.gray,
              marginTop: '5%',
            }]}
          >
            <Text style={[Styles.h2, { color: color.white }]}>{Language.back}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
