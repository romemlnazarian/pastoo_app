import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  BackHandler,
  ImageBackground,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { ChatIndexLogic } from '../../Logic/ChatLogic/ChatIndexLogic';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Plus from 'react-native-vector-icons/AntDesign';
import Voice from 'react-native-vector-icons/MaterialIcons';
import Sendicon from 'react-native-vector-icons/Ionicons';
const ChatIndex = () => {
  const { Styles } = StyleComponent()
  const {
    onStartRecord,
    hours,
    min,
    lang,
    play,
    Type,
    StopVoice,
    State,
    text,
    sendText,
    setval,
    val,
    setvalbtn
  } = ChatIndexLogic();

  const input = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ width: '100%', height: val.length > 30 ? 80 : 40 }}
        line={12}
        placehold={Language.search}
        containerStyle={{
          borderRadius: 20,
          height: val.length > 25 ? 80 : 40,
        }}
        totalcontainer={{ width: '80%' }}
        sobmitText={(value: string) => setvalbtn(value)}
        maxlength={500}
        lineheight={false}
        keyboard="default"
      // defaultval={val}
      />
    );
  }, [val]);
  return (
    <View style={[Styles.container]}>
      <View style={[Styles.semiwidth, Styles.alignself]}>
        <Divider lineColor="transparent" marginTop={5} />
        <Text style={[Styles.alignself, { color: color.gray2, fontSize: 12 }]}>
          {hours}:{min} {hours <= 12 ? 'Am' : 'pm'}
        </Text>
        <Divider lineColor="transparent" marginTop={5} />
        <View
          style={[
            Styles.btnCard,
            Styles.justycenter,
            Styles.selfend,
            { backgroundColor: color.lightgray4, width: '65%', height: 40 },
          ]}>
          <Text style={[Styles.h5]}>
            {Language.default_message}
          </Text>
        </View>
      </View>

      {text.map(e => {
        return (
          <View style={[Styles.card2, Styles.selfend, { width: '60%' }]}>
            <Text style={[Styles.h5]}>{e}</Text>
          </View>
        );
      })}

      <View
        style={{
          width: '100%',
          borderTopWidth: 1,
          borderTopColor: color.gray,
          minHeight: 40,
          position: 'absolute',
          bottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-evenly',
        }}>
        {Type == 'record' ? (
          <View style={[Styles.rowtotalaround, Styles.fullwidth]}>
            <TouchableOpacity
              style={[Styles.justycenter, Styles.marginleft2]}
              onPress={() => onStartRecord()}>
              <Plus name="plus" color={color.gray2} size={25} />
            </TouchableOpacity>
            {input}
            <TouchableOpacity
              style={[Styles.justycenter, Styles.marginright2]}
              onPress={() => onStartRecord()}>
              <Voice name="keyboard-voice" color={color.gray2} size={25} />
            </TouchableOpacity>
          </View>
        ) : Type == 'stop' ? (
          <View style={[Styles.rowtotalaround, Styles.fullwidth]}>
            <TouchableOpacity
              style={[Styles.justycenter, Styles.marginleft2]}
              onPress={() => onStartRecord()}>
              <Plus name="plus" color={color.gray2} size={25} />
            </TouchableOpacity>
            {input}
            <TouchableOpacity
              style={[
                Styles.justycenter,
                Styles.circlarrow,
                { backgroundColor: color.purple },
              ]}
              onPress={() => StopVoice()}>
              <Sendicon
                name="send-sharp"
                size={16}
                style={{ marginLeft: 4 }}
                color={color.white}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[Styles.rowtotalaround, Styles.fullwidth]}>
            <TouchableOpacity
              style={[Styles.justycenter, Styles.marginleft2]}
              onPress={() => onStartRecord()}>
              <Plus name="plus" color={color.gray2} size={25} />
            </TouchableOpacity>
            {input}
            <TouchableOpacity
              style={[
                Styles.justycenter,
                Styles.circlarrow,
                { backgroundColor: color.purple },
              ]}
              onPress={() => sendText()}>
              <Sendicon
                name="send-sharp"
                size={16}
                style={{ marginLeft: 4 }}
                color={color.white}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ChatIndex;
