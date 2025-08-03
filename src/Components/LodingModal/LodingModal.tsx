import React, { FC } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import Modal from 'react-native-modal';
import { Language } from '../../Utils/Language/i18n';
import { StyleComponent } from '../../Utils/Styles';
import { LodingModalProps } from './LodingModalProps'
const LodingModal: FC<LodingModalProps> = ({ visible }) => {
  const { Styles } = StyleComponent()
  return (
    <Modal
      isVisible={visible}
    >
      <View style={[Styles.logoutModalContainer, Styles.justycenter]}>
        <Text style={[Styles.h2]}>{Language.loading}</Text>
        <ActivityIndicator color={'red'} size='small' style={Styles.margintop} />
      </View>
    </Modal>
  );
};

export default LodingModal;
