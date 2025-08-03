import React, { useState, FC } from 'react';
import { Text, View, Dimensions, TouchableOpacity, useWindowDimensions } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import Divider from '../../Divider/divider';
import Icon from 'react-native-vector-icons/AntDesign';
import { Language } from '../../../Utils/Language/i18n';
import { useRedux } from '../../../Redux/useRedux/useRedux';
import Modal from 'react-native-modal';
import { VisibleModalAction } from '../../../Redux/Action/OtherAction';
import RenderHtml from 'react-native-render-html';

export interface obj {
  text: string;
  close: () => void;
}

const TextModal: FC<obj> = ({ close, text }) => {
  const { width } = useWindowDimensions();
  const { Styles } = StyleComponent();
  const { lang, VisibleModal, dispatch, VisibleCount } = useRedux();
  const source = {
    html: text
  };
  return (
    <Modal
      animationIn="slideInUp"
      animationOut="slideOutDown"
      isVisible={VisibleModal}
      onBackdropPress={() => dispatch(VisibleModalAction(false, VisibleCount))}
    >
      <View style={[Styles.alignCenter, Styles.textmodal]}>
        <View
          style={[
            lang == 'fa' ? Styles.rowSpace : Styles.rowSpaceReverse,
            Styles.alignCenter,
            Styles.semiwidth,
            Styles.margintop,
          ]}>
          <TouchableOpacity
            onPress={() => close()}
            style={[Styles.circletwo, Styles.justycenter]}>
            <Icon name="close" size={16} />
          </TouchableOpacity>
          <Text style={[Styles.h3]}>{VisibleCount == 1 ? Language.rules : Language.aboutus}</Text>
        </View>
        <Divider marginTop={4} />
        {VisibleCount == 1 ?
          <Text style={[Styles.h4, { color: color.normalgray, lineHeight: 25, }]}>{text}</Text>
          :
          <RenderHtml
            contentWidth={width}
            source={source}
          />
        }
      </View>
    </Modal>
  );
};

export default React.memo(TextModal);
