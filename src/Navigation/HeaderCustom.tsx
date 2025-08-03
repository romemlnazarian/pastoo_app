import React, { FC, useMemo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../Utils/Styles';
import color from '../Utils/Color';
import Share from 'react-native-vector-icons/Ionicons';
import Heart from 'react-native-vector-icons/AntDesign';
import Arrow from 'react-native-vector-icons/Feather';
import { useRedux } from '../Redux/useRedux/useRedux';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { BackHandleAction } from '../Redux/Action/InitAction';
export interface obj {
  onClick: () => void;
  favorite: () => void;
  colorheart: string;
  fave: boolean;
}
const HeaderCustom = (props: obj) => {
  const { lang, backHandle, dispatch } = useRedux();
  const navigation = useNavigation();
  const { Styles } = StyleComponent();


  const back = () => {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    } else {
      navigation.goBack()
    }
  }

  return useMemo(() => {
    return (
      <View
        style={[
          Styles.alignself,
          Styles.headercustom,
          lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
        ]}>
        {/* <StatusBar hidden/> */}
        <View
          style={{
            flexDirection: 'row',
            width: '20%',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity onPress={() => props.onClick()}>
            <Share
              name="ios-share-social"
              size={25}
              color={color.white}
            />
          </TouchableOpacity>
          {props.fave && (
            <TouchableOpacity onPress={() => props.favorite()}>
              <Heart name="heart" size={25} color={props.colorheart} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={[Styles.arrowcustomheader, Styles.justycenter]}
          onPress={() => back()}>
          <Arrow
            name={lang == 'fa' ? 'arrow-right' : 'arrow-left'}
            size={21}
            color={color.black}
          />
        </TouchableOpacity>
      </View>
    );
  }, [props.onClick]);
};

export default HeaderCustom;
