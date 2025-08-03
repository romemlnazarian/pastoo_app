import React, { useState, FC } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { StyleComponent } from '../../Utils/Styles';
import Modal from 'react-native-modal';
import color from '../../Utils/Color';
import Divider from '../Divider/divider';
import Arrowdown from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { PicherProps, objPickerProps } from '../../PropsType/PropsType';


const Picker: FC<PicherProps> = ({
  title,
  list,
  value,
  onClose,
  width,
  btnstyle,
  marginTop,
  disable,
  containerStyle,
  coloricon,
  select,
  titlecolor,
  icon
}) => {
  const { Styles } = StyleComponent()
  const lang = useSelector((state: any) => state.Lang.Language);
  const [visible, setVisible] = useState(false);
  const [selectedValue, setSelectedValue] = useState<any>(value);
  const [text, setText] = useState<any>(select);

  if ((value == "" || value == undefined || value == null) && value != selectedValue) {
    setSelectedValue([]);
    setText(select);
  }

  function onSubmit(el: objPickerProps) {

    try {
      if (el?.label != undefined) {
        setText(el.label);
      } else if (el?.Title !== undefined) {
        setText(el.Title);
      }  else if (el[lang] !== undefined) {
        setText(el[lang]);
      }else if (el?.name !== undefined) {
        setText(el.name);
      }
    } catch (e) {
      setText(select);
    }
    setSelectedValue(el);
    onClose(el);
    setVisible(false);
  }

  const btn = (el: objPickerProps) => {
    setVisible(false);
    onClose(el);
    // if ((value == "" || value == undefined || value == null) && value != selectedValue) {
    //   setSelectedValue([]);
    //   setText(select);
    // } else {
    //   setText(value);
    // }
  };
  const closebtn = () => {
    setVisible(false);
  };
  return (
    <TouchableOpacity style={[containerStyle,]}
      activeOpacity={0.8}
      disabled={disable}
      onPress={() => setVisible(true)}
    >
      <View
        style={[
          btnstyle,
          {
            width: width,
            marginTop: marginTop,
            height: 40,
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: lang == 'fa' ? 'row' : 'row-reverse',
          },
        ]}>
        <Arrowdown name={icon} size={25} color={coloricon} />

        <Text
          style={[
            Styles.h4,
            { color: titlecolor,/*fontFamily:lang=='fa'?normalFont:'Roboto'*/ },
          ]}>
          {text}
        </Text>
      </View>

      <Modal
        isVisible={visible}
        backdropColor={color.modalBackDrop}
        backdropOpacity={1}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        style={{ flexDirection: 'column', justifyContent: 'flex-end', padding: 0, margin: 0 }}
        onBackButtonPress={() => setVisible(false)}
        onBackdropPress={() => setVisible(false)}
      >
        <View style={Styles.ModalContainer}>
          <View style={[Styles.pickerline, Styles.alignself]} />

          <Text
            style={[
              Styles.margintop2,
              Styles.h4,
              Styles.textalign,
              { marginHorizontal: 10 },
            ]}>{title}</Text>

          <Divider lineColor="rgba(112,112,112,0.25)" width="90%" />
          <ScrollView
            keyboardShouldPersistTaps="always">
            {list?.map((el, index) => (
              <TouchableOpacity
                activeOpacity={0.8}
                key={index}
                onPress={() => onSubmit(el)}
                delayPressIn={0}>
                <View
                  style={[
                    Styles.justycenter,
                    Styles.alignself,
                    {
                      width: '90%',
                      height: 50,
                      borderBottomWidth: 1,
                      borderBottomColor: color.lightgray4,
                    },
                  ]}>
                  <View style={[Styles.justycenter, Styles.fullwidth]}>
                    <Text
                      style={[
                        Styles.h4,
                        Styles.paddingright,
                        {
                          color:
                            selectedValue !== null ? selectedValue?.rank == el.rank
                              ? color.blue
                              : color.darkGray
                              : color.darkGray,

                        },
                      ]}>
                      {el[lang] != "" && el[lang] != undefined ? el[lang] : el.label}
                    </Text>
                    <View
                      style={[
                        Styles.justycenter,
                        Styles.circlepicker,
                        lang == 'fa' ? { right: 0 } : { left: 0 },
                        {
                          borderColor:
                            selectedValue?.rank == el.rank
                              ? color.blue
                              : color.gray2,
                        },
                      ]}>
                      <View
                        style={[
                          Styles.circlecheck3,
                          {
                            backgroundColor:
                              selectedValue?.rank == el.rank
                                ? color.blue
                                : color.white,
                            borderRadius: 50,
                          },
                        ]}
                      />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <Divider lineColor="transparent" />
        </View>
      </Modal>
    </TouchableOpacity>
  );
};

export default React.memo(Picker);
