import React, { useState, FC } from 'react';
import { Modal, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import Divider from '../../Divider/divider';
import Icon from 'react-native-vector-icons/AntDesign';
import { RulesModalProps } from './RulesModalProps';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
const Height = Dimensions.get('window').height;
const RulesModal: FC<RulesModalProps> = ({
  success,
  Check,
  text,
  lang,
  Eror,
  onclickModal,
  checkbtn,
  sendSobmit,
}) => {
  const { Styles } = StyleComponent()
  return (
    <Modal animationType="slide" transparent={true} visible={success}>
      <View style={Styles.centeredView}>
        <View style={[Styles.card2, Styles.alignCenter]}>
          <View
            style={[
              lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
              Styles.margintop2,
              Styles.alignCenter,
              Styles.semiwidth,
            ]}>
            <TouchableOpacity
              onPress={() => onclickModal()}
              style={[Styles.circletwo, Styles.justycenter]}>
              <Icon name="close" size={16} />
            </TouchableOpacity>
            <Text style={[Styles.h3]}>
              {Language.rules}
            </Text>
          </View>
          <Divider marginTop={4} />
          <Text style={[Styles.h4, { color: color.normalgray }]}>{text}</Text>
          <Divider />
          <View
            style={[
              Styles.semiwidth,
              lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
              // Styles.alignCenter,
            ]}>
            <Text
              style={[
                Styles.h4,
                lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
              ]}>
              {Language.check_rules}
            </Text>
            <TouchableOpacity
              onPress={() => checkbtn()}
              style={[
                Styles.justycenter,
                Styles.checkbox,
                {
                  backgroundColor: Check == false ? color.white : color.purple,
                  borderColor: Check == false ? color.black : color.purple,
                },
              ]}>
              {Check && <Icon name="check" size={16} color={color.white} />}
            </TouchableOpacity>
          </View>
          {Eror && (
            <Text style={[Styles.h4, Styles.semiwidth, { color: color.red }]}>
              {Language.check_error}
            </Text>
          )}

          <Divider lineColor="transparent" marginTop={10} />
          <CustombtnComponent
            titleStyle={{ fontSize: 16, color: color.white }}
            btnstyle={{ width: '90%' }}
            onClick={() => sendSobmit()}
            title={Language.send}
          />
        </View>
      </View>
    </Modal>
  );
};

export default React.memo(RulesModal);
