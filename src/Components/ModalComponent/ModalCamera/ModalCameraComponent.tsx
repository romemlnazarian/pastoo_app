import React from 'react';
import {
  Modal,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import Icon from 'react-native-vector-icons/AntDesign';
import { ModalCameraComponentProps } from './ModalCameraComponentProps'
import CameraIcon from 'react-native-vector-icons/Feather'
import { Language } from '../../../Utils/Language/i18n'
export const ModalCameraComponent = (props: ModalCameraComponentProps) => {
  const { Styles } = StyleComponent()

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.modalVisible}>
      <View style={Styles.centeredView}>
        <View style={[Styles.modalView, { position: 'absolute', bottom: 100, height: 140, }]}>
          <TouchableOpacity onPress={() => props.onclickModalcamera()} style={[Styles.textmodalview, props.lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers, Styles.alignCenter,]}>
            <Text style={[Styles.h4, props.lang == 'fa' ? Styles.marginright2 : Styles.marginleft2, { color: color.black }]}>{Language.camera}</Text>
            <CameraIcon name="camera" size={20} color={color.purple} style={[props.lang == 'fa' ? Styles.marginright2 : Styles.marginleft2]} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.onclickModalgalery()} style={[Styles.textmodalview, props.lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers, Styles.alignCenter, { borderBottomWidth: 0 }]}>
            <Text style={[Styles.h4, props.lang == 'fa' ? Styles.marginright2 : Styles.marginleft2, { color: color.black }]}>{Language.gallery}</Text>
            <Icon name="picture" size={20} color={color.purple} style={[props.lang == 'fa' ? Styles.marginright2 : Styles.marginleft2]} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => props.CloseModal()} style={[Styles.cancelmodalbtn, Styles.justycenter]}>
          <Text style={[Styles.h4, { color: color.purple }]}>{Language.cancel}</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};


