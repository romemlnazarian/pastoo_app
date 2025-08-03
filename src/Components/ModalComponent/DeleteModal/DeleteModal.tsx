import React, { useMemo, FC } from 'react';
import {
  Modal,
  Text,
  View,
  Dimensions,
} from 'react-native';
import color from '../../../Utils/Color';
const Height = Dimensions.get('screen').height;
import { StyleComponent } from '../../../Utils/Styles';
import { DeleteModalProps } from './DeleteModalProps';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
import { Language } from '../../../Utils/Language/i18n';
import Divider from '../../Divider/divider';

const DeleteModal: FC<DeleteModalProps> = ({
  modalVisible,
  lang,
  onSobmit,
  onHide,
}) => {
  const { Styles } = StyleComponent()
  const btn = useMemo(() => {
    return {
      confirm: (
        <CustombtnComponent
          titleStyle={{ fontSize: 12, color: color.white }}
          btnstyle={{ width: '45%', borderRadius: 20, height: 35, }}
          onClick={() => onSobmit()}
          title={Language.deleteads}
        />
      ),

      hide: (
        <CustombtnComponent
          titleStyle={{ fontSize: 12, color: color.darkGray }}
          onClick={() => onHide()}
          btnstyle={{ width: '45%', borderRadius: 20, height: 35, backgroundColor: color.gray, borderColor: color.gray }}
          title={Language.cancel}
        />
      ),
    };
  }, [modalVisible]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}>
      <View style={Styles.centeredView}>
        <View style={[Styles.card2, Styles.justycenter]}>
          <Text style={[Styles.h3, Styles.margintop2, { color: color.purple }]}>حذف آگهی</Text>
          <Text style={[Styles.h4, Styles.textalign, Styles.margintop2, Styles.semiwidth]}>
            آیا مطمئن هستید که میخواهید آگهی ثبت شده ی خود را از اپلیکیشن پستو
            حذف کنید؟
          </Text>
          <Divider lineColor='transparent' />
          <View style={[lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers, Styles.fullwidth]}>

            {btn.hide}
            {btn.confirm}
          </View>
          <Divider lineColor='transparent' marginTop={5} />
        </View>
      </View>
    </Modal>
  );
};

export default React.memo(DeleteModal);
