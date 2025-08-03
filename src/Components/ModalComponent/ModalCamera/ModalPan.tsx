import React from 'react';
import {
  Modal,
  Dimensions,
} from 'react-native';
import color from '../../../Utils/Color';
const Height = Dimensions.get('screen').height;
import ImageViewer from 'react-native-image-zoom-viewer';
import { ModalPanProps } from './ModalPanProps';
export const ModalPan = (props: ModalPanProps) => {

  const images = [
    {
      url: props.imagepan
    },
  ];
  return (
    <Modal animationType="slide" transparent={true} visible={props.visiblemodalpan} >
      <ImageViewer
        imageUrls={images}
        backgroundColor={color.black}
        onClick={() => props.cancel()}
      //   index={props.indexnumber}
      />
    </Modal>
  );
};
