import React, { FC } from 'react';
import { Modal, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import Divider from '../../Divider/divider';
import Icon from 'react-native-vector-icons/AntDesign';
import { RecruitmentModalProps } from '../../../PropsType/PropsType';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';

const Height = Dimensions.get('window').height;
export const RecruitmentModal: FC<RecruitmentModalProps> = ({
  title,
  icon,
  desc,
  success,
  lang,
  buttonTitle,
  onclick,
  onclickModal,
}) => {
  const { Styles } = StyleComponent()

  return (
    <Modal animationType="slide" transparent={true} visible={success}>
      <View style={Styles.centeredView}>
        <View
          style={[
            Styles.modalView,
            Styles.alignCenter,
            { minHeight: Height / 2.4, width: '90%' },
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
            <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse]}>
              <Text style={[Styles.h3, lang == 'fa' ? Styles.marginright2 : Styles.paddingleft2, { color: color.blue, marginTop: 5, }]}>
                {title}
              </Text>
              {icon}
            </View>

          </View>
          <Divider lineColor="transparent" marginTop={5} />
          <Text style={[Styles.h4, Styles.semiwidth, Styles.alignself, { textAlign: 'center' }]}>
            {desc}
          </Text>

          <Divider lineColor="transparent" />
          <CustombtnComponent
            titleStyle={{ fontSize: 16, color: color.white }}
            btnstyle={{ width: '90%' }}
            onClick={() => onclick()}
            title={buttonTitle !== undefined ? buttonTitle : Language.confirm}
          />
        </View>
      </View>
    </Modal>
  );
};
