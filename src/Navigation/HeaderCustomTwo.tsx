import React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, BackHandler, } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import color from '../Utils/Color';
import { StyleComponent } from '../Utils/Styles';
import Menu from 'react-native-vector-icons/MaterialIcons';
import { headerprops } from './HeaderProps';
import { useRedux } from '../Redux/useRedux/useRedux';
import { ResoumeListLogic } from '../Logic/ResoumeLogic/ResoumeListLogic';
import { BackHandleAction } from '../Redux/Action/InitAction';
import { useNavigation } from '@react-navigation/native';
export const HeaderCustomTwo = (props: headerprops) => {
  const { lang, } = useRedux();
  const { Styles } = StyleComponent();
  const navigation = useNavigation()
  //   const back = () => {
  //     dispatch(BackHandleAction(false));
  //     props.navigation.navigate('DrawerTab',{screen:'Home'});
  //   };

  return (
    <View
      style={[
        lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
        Styles.alignCenter,
        { height: 60 },
      ]}>
      <View
        style={[
          lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
        ]}>
        <TouchableOpacity
          onPress={props.onClick}
          style={lang == 'fa' ? Styles.paddingleft : Styles.paddingright}>
          {props.badge && (
            <View
              style={[
                lang == 'fa' ? Styles.badge : Styles.badgerewers,
                Styles.justycenter,
              ]}>
              <Text style={[Styles.h5, { color: color.white }]}>10</Text>
            </View>
          )}
          {props.pervious}
        </TouchableOpacity>
        {props.icon && (
          <TouchableOpacity
            onPress={props.onClicktwo}
            style={[lang == 'fa' ? Styles.marginright : Styles.marginright]}>
            {props.icon}
          </TouchableOpacity>
        )}
      </View>

      {/* {props.title && (
        <Text ellipsizeMode="tail" numberOfLines={2} style={[Styles.h3]}>
          {props.title}
        </Text>
      )} */}

      <View
        style={{
          marginHorizontal: 10,
          position: 'absolute',
          right: props.arrowright === true ? 25 : 0,
        }}>
        <Text style={[Styles.font_bold_h3]}>{props.Addtext}</Text>
      </View>
      {props.arrowright &&
        <TouchableOpacity
          onPress={() =>
            props.costumeBack !== undefined
              ? props.costumeBack()
              : navigation.goBack()
          }>
          <View>
            <Icon
              name={lang == 'fa' ? 'arrow-right' : 'arrow-left'}
              size={25}
              style={{ marginHorizontal: 2 }}
              color={color.black}
            />
          </View>
        </TouchableOpacity>
      }
    </View>
  );
};
