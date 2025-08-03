import React, { FC, useMemo, useRef } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import Close from 'react-native-vector-icons/AntDesign';
import Divider from '../../Divider/divider';
import { NotificationIndexProps } from './NotificationIndexProps'
import {
  SwipeItem,
  SwipeButtonsContainer,
  SwipeProvider,
} from 'react-native-swipe-item';
import Swipeable from 'react-native-gesture-handler/Swipeable';
export interface obj {
  item: NotificationIndexProps;
  lang: string,
  onclick: (data: NotificationIndexProps) => void
  ondelete: (data: NotificationIndexProps) => void

}

var moment = require('moment-jalaali');

const NotificationRender: FC<obj> = ({ item, lang, onclick, ondelete }) => {
  const dateEnglish = moment(item.date).format('DD/MM/YYYY');
  const { Styles } = StyleComponent()
  const leftButton = (
    <SwipeButtonsContainer
      style={{
        alignSelf: 'center',
        aspectRatio: 1,
        flexDirection: 'row',
        padding: 15,
        backgroundColor: color.blue
      }}>
      <TouchableOpacity onPress={() => onclick(item)}>
        <Text>Click me !</Text>
      </TouchableOpacity>
    </SwipeButtonsContainer>
  )
  const rightButton = (
    <SwipeButtonsContainer
      style={{
        alignSelf: 'center',
        aspectRatio: 1,
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'red',
        marginRight: 10
      }}>
      <TouchableOpacity onPress={() => ondelete(item)}>
        <Text>delete</Text>
      </TouchableOpacity>
    </SwipeButtonsContainer>
  )
  return useMemo(() => {
    return (
      <SwipeProvider>
        <SwipeItem
          style={styles.button}
          leftButtons={leftButton}
          rightButtons={rightButton}
          disableSwipeIfNoButton={true}
        >
          <View>
            <View style={[Styles.nobordercard, lang == 'fa' ? Styles.rowtotalevenly : Styles.rowtotalevenlyrevers, { height: 80 }]}>
              <TouchableOpacity>
                <Close name="closecircle" size={20} color={color.gray2} />
              </TouchableOpacity>
              <View style={[{ width: '80%' }]}>
                <Text style={[Styles.font_bold_h4, lang == 'fa' ? Styles.textright : Styles.textleft]}>
                  {item.data.summary}
                </Text>
                <Text style={[Styles.h5, { textAlign: lang == 'fa' ? 'right' : 'left', color: color.gray2 }]}>
                  {dateEnglish}
                </Text>
              </View>
              <View style={[Styles.bordercircle, Styles.justycenter, { borderColor: color.blue }]}>
                <View style={[Styles.circlecheck2, { backgroundColor: color.blue }]} />
              </View>
            </View>
            <Divider width={'90%'} marginTop={5} />
          </View>
        </SwipeItem>
      </SwipeProvider>

    );
  }, [item])

};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 100,
    alignSelf: 'center',
    marginVertical: 5,
  },
  swipeContentContainerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderColor: '#e3e3e3',
    borderWidth: 1,
  },
});
export default React.memo(NotificationRender);
