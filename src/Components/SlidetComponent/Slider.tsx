import React, { useMemo, useRef } from 'react';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { SliderBox } from 'react-native-image-slider-box';
import { SliderProps } from '../../PropsType/PropsType'

const SlidetHome = (props: SliderProps) => {
  const { Styles } = StyleComponent()
  return useMemo(() => {
    return (
      <SliderBox
        autoplay={props.auto}
        circleLoop
        ImageComponentStyle={[Styles.sliderbox, { ...props.sliderStyles }]}
        //  resizeMethod={'resize'}
        resizeMode={'cover'}
        images={props.images}
        sliderBoxHeight={300}
        dotColor={color.blue}
        inactiveDotColor={color.white}
        paginationBoxVerticalPadding={20}
        disableOnPress={true}
      />
    );
  }, [props])

};

export default SlidetHome
