import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { TextInputProps } from './TextInputProps';
import { useSelector } from 'react-redux';
import { toPersianDigit } from '../../Helpers/global';

const TextInputComponent = (props: TextInputProps) => {
  // console.warn('textinput')
  const lang = useSelector((state: any) => state.Lang.Language);
  const flexDirection = props.dirStyle != undefined ? (props.dirStyle == 'rtl' ? 'row-reverse' : 'row') : (lang == 'fa' ? 'row-reverse' : 'row');
  // console.log("check dir style text input >> ", props.dirStyle);

  const { Styles } = StyleComponent();

  return (
    <View style={{ ...props.totalcontainer }}>
      {props.title && (
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            props.dirStyle != undefined ? (props.dirStyle == 'rtl' ? Styles.rowStartReverse : Styles.rowStart) :
              (lang == 'fa' ? Styles.rowStartReverse : Styles.rowStart),
            { ...props.titleStyle },
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              {
                alignSelf: 'center',
              },
            ]}>
            {props.title}
          </Text>
          {props.require && (
            <Text
              style={[
                Styles.h4,
                Styles.alignself,
                Styles.margintop2,
                props.dirStyle != undefined ? (props.dirStyle == 'rtl' ? Styles.paddingright2 : Styles.paddingleft2) :
                  (lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2),

                { color: color.red },
              ]}>
              *
            </Text>
          )}
        </View>
      )}
      <View

        style={[
          Styles.inputcard,
          {
            ...props.containerStyle,

            flexDirection: flexDirection,
          },
        ]}>
        {props.show === true ? (
          props.eye === false ? (
            <View>
              <Text>test</Text>
            </View>
          ) : //     <TouchableOpacity onPress={()=>props.changeshowpass()}>
            //     <Showpass name="eye" size={22} />
            //   </TouchableOspacity>
            //    :
            //    <TouchableOpacity onPress={()=>props.changeshowpass()}>
            //    <Showpass name="eye-off" size={22} />
            // </TouchableOpacity>
            null
        ) : null}
        {props.leftIcon && (
          <View style={[{ ...props.iconStyle, marginLeft: 5, marginRight: 5 }]}>
            {props.leftIcon}
          </View>
        )}
        <TextInput
          style={[
            Styles.input,
            {
              ...props.inputStyle,
              // fontFamily: lang === 'fa' ?mediumFont : 'Roboto',
            },
          ]}
          onChangeText={val => props.sobmitText(val)}
          defaultValue={props.defaultval}
          placeholder={props.placehold}
          multiline={props.multiline}
          maxLength={props.maxlength}
          numberOfLines={props.line}
          textAlignVertical="top"
          textContentType={props.textContent}
          secureTextEntry={props.secureTextEntry}
          keyboardType={props.keyboard}
          textBreakStrategy="highQuality"
          placeholderTextColor={color.darkGray}
          returnKeyType="done"
          returnKeyLabel="Done"
          editable={props.edit}
          selectTextOnFocus={props.focus}
          value={props.value}
        />
        {props.lineheight == true ? (
          <View
            style={[Styles.lineheight, { position: 'absolute', right: 45 }]}
          />
        ) : null}
        {props.icon && (
          <View style={[{ position: 'absolute', ...props.iconStyle, right: 10 }]}>
            {props.icon}
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(TextInputComponent);
