import React, { FC } from 'react';
import { View, Text, } from 'react-native';
import Modal from 'react-native-modal';
import { StyleComponent } from '../../Utils/Styles';
import { Button } from 'react-native-elements';
import color from '../../Utils/Color';
import { LogoutModalProps } from './LogoutModalProps'
import { Language } from '../../Utils/Language/i18n'
const LogoutModal: FC<LogoutModalProps> = ({ visible, onHide, onLogout }) => {
  const { Styles } = StyleComponent()
  return (
    <Modal
      isVisible={visible}
      onBackButtonPress={onHide}
      onBackdropPress={onHide}>
      <View style={Styles.logoutModalContainer}>
        <Text style={[Styles.h4, { color: color.black, textAlign: 'center' }]}>
          {Language.logout}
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

export default LogoutModal;
