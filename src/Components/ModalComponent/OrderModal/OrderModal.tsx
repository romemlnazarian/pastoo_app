import React, { useState, FC } from 'react';
import { Modal, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import Divider from '../../Divider/divider';
import Icon from 'react-native-vector-icons/AntDesign';
import { OrderModalData } from '../../../StaticData/StaticData';
import { OrderModalProps } from './OrderModalProps';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
const Height = Dimensions.get('window').height;
export const OrderModal: FC<OrderModalProps> = ({
  success,
  checkid,
  lang,
  onclick,
  onclickModal,
  sortOnClick
}) => {
  const { Styles } = StyleComponent()

  return (
    <Modal animationType="slide" transparent={true} visible={success}>
      <View style={Styles.centeredView}>
        <View
          style={[
            Styles.modalView,
            Styles.alignCenter,
            { height: Height * 0.35, width: '90%' },
          ]}>
          <Divider lineColor="transparent" />
          <View
            style={[
              lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
              Styles.alignCenter,
              { width: '90%' },
            ]}>
            <TouchableOpacity
              onPress={() => onclickModal()}
              style={[Styles.circletwo, Styles.justycenter]}>
              <Icon name="close" size={16} />
            </TouchableOpacity>
            <Text style={[Styles.h3]}>
              {Language.ordering}
            </Text>
          </View>
          <Divider lineColor="transparent" marginTop={5} />
          {OrderModalData.map(e => (
            <TouchableOpacity
              key={e.id}
              onPress={() =>
                onclick(e.id, lang == 'en' ? e.fa_title : e.en_title)
              }
              style={[
                lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
                {
                  width: '90%',
                  marginBottom: '2%'
                },
              ]}>
              <Text
                style={[
                  Styles.h3,
                  lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
                ]}>
                {lang == 'fa' ? e.fa_title : e.en_title}
              </Text>
              <View
                style={[
                  Styles.circleCheck,
                  Styles.justycenter,
                  {
                    backgroundColor:
                      e.id == checkid ? color.blue : color.white,
                    borderWidth: 1,
                    borderColor: color.gray2,
                  },
                ]}>
                <Icon name="check" size={18} color={color.white} />
              </View>
            </TouchableOpacity>
          ))}

          <Divider lineColor="transparent" />
          <CustombtnComponent
            titleStyle={{ fontSize: 16, color: color.white }}
            btnstyle={{ width: '90%' }}
            onClick={() => sortOnClick()}
            title={Language.ordering}
          />
        </View>
      </View>
    </Modal>
  );
};
