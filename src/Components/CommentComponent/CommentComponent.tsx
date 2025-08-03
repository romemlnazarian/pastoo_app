import React, { useMemo } from 'react';
import { View, Text, } from 'react-native';
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { Language } from '../../Utils/Language/i18n';
import Divider from '../Divider/divider';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { Rating } from 'react-native-ratings';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import Close from 'react-native-vector-icons/AntDesign';
import { commentProps } from '../../PropsType/PropsType';
import * as Animatable from 'react-native-animatable';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
const CommentComponent = (props: commentProps) => {
  const { lang } = useRedux();
  const { Styles } = StyleComponent()

  const input = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left', width: '100%', height: '100%' }}
        line={12}
        placehold={Language.placehold_comment}
        containerStyle={{
          width: '95%',
          height: 180,

        }}
        sobmitText={(val: string) => props.comentbtn(val)}
        maxlength={500}
        lineheight={false}
        keyboard="default"
      />
    );
  }, []);
  return (
    <Animatable.View
      animation="fadeInUpBig"
      duration={1000}
      style={[Styles.animated]}>
      <ScrollView>
        <View
          style={[
            lang == 'fa' ? Styles.rowSpaceReverse : Styles.rowtotal,
            lang == 'fa' ? Styles.marginleft : Styles.marginleft,
            {
              alignSelf: lang == 'fa' ? 'flex-end' : 'flex-start',
              width: '50%',
              height: 40,
            },
          ]}>
          <TouchableOpacity onPress={() => props.onClick()}>
            <Close name="closecircle" size={22} color={color.gray2} />
          </TouchableOpacity>
          <View style={[Styles.pickerline, Styles.alignself, Styles.margintop]} />
        </View>
        <Text style={[Styles.h3, Styles.alignself]}>
          {Language.add_comment}
        </Text>
        <Divider marginTop={5} />
        <Text
          style={[
            Styles.font_bold_h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.halfwidth,
            lang == 'fa' ? Styles.textright : Styles.textleft,
          ]}>
          {Language.comment_question}
        </Text>
        <View
          style={[
            lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
            Styles.alignCenter,
            Styles.halfwidth,
            Styles.alignself,
            { height: 45 },
          ]}>
          <Rating
            fractions={10}
            type="custom"
            ratingCount={5}
            imageSize={25}
            startingValue={0}
            ratingColor={color.blue}
            ratingBackgroundColor='#c8c7c8'
            tintColor={color.white}
            onFinishRating={(e: number) => props.ratebtn(e)}
            style={[
              lang == 'fa' ? Styles.paddingleft : Styles.marginright2,
              { marginHorizontal: 5 },
            ]}
          />

        </View>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.halfwidth,
            lang == 'fa' ? Styles.textright : Styles.textleft,
          ]}>
          {Language.your_comment}
        </Text>

        {input}
        <Divider lineColor="transparent" />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => props.comentSobmit()}
          title={Language.cerate_new_comment}
          active={false}
        />
        <ActivityIndicatorScreen Color={color.red} />
      </ScrollView>
    </Animatable.View>
  );
};

export default CommentComponent;
