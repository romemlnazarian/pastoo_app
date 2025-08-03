import React, { FC } from 'react';
import { View, Text, } from 'react-native';
import Modal from 'react-native-modal';
import { Button } from 'react-native-elements';
import color from '../../Utils/Color';
import { ExitModalProps } from './ExitModalProps';
import { Language } from '../../Utils/Language/i18n'
import { StyleComponent } from '../../Utils/Styles';
const ExitModal: FC<ExitModalProps> = ({ visible, onHide, onLogout, title }) => {
  const { Styles } = StyleComponent()
  return (
    <Modal
      isVisible={visible}
      onBackButtonPress={onHide}
      onBackdropPress={onHide}>
      <View style={Styles.logoutModalContainer}>
        <Text style={[Styles.h4, { color: color.black, textAlign: 'center' }]}>
          {title}
        </Text>
        <View style={[Styles.rowSpace, { marginTop: 14 }]}>
          <Button
            title={Language.no}
            titleStyle={[Styles.h4, { color: color.white }]}
            buttonStyle={[
              Styles.generalButton,
              { backgroundColor: color.purple, width: '85%', },
            ]}
            onPress={onHide}
          />
          <Button
            title={Language.yes}
            titleStyle={[Styles.h4, { color: color.white }]}
            buttonStyle={[
              Styles.generalButton,
              { backgroundColor: color.purple, width: '85%' },
            ]}
            onPress={onLogout}
          />
        </View>
      </View>
    </Modal>
  );
};

export default ExitModal;
