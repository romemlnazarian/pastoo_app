import React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, BackHandler, } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import color from '../Utils/Color';
import { StyleComponent } from '../Utils/Styles';
import Menu from 'react-native-vector-icons/MaterialIcons';
import { headerprops } from './HeaderProps';
import { useRedux } from '../Redux/useRedux/useRedux'
import { ResoumeListLogic } from '../Logic/ResoumeLogic/ResoumeListLogic';
import { BackHandleAction } from '../Redux/Action/InitAction';

const HeaderWithBack = (props: headerprops) => {
  const { lang, backHandle, dispatch, Notifdata } = useRedux()
  const { Styles } = StyleComponent()

  const back = () => {
    dispatch(BackHandleAction(false))
    props.navigation.navigate('DrawerTab')
  }
  return (
    <View style={[lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse, Styles.alignCenter]}>
      <View style={[lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers, lang == 'fa' ? Styles.marginright2 : Styles.marginleft2]}>
        <TouchableOpacity onPress={props.onClick} >
          {props.badge && (
            <View style={[lang == 'fa' ? Styles.badge : Styles.badgerewers, Styles.justycenter]}>
              <Text
                style={[
                  Styles.h5,
                  { color: color.white },
                ]}>
                {Notifdata?.length}
              </Text>
            </View>
          )}
          {props.pervious}
        </TouchableOpacity>
        {props.icon &&
          <TouchableOpacity
            onPress={props.onClicktwo}
            style={[lang == 'fa' ? Styles.marginright : Styles.marginright]}
          >
            {props.icon}
          </TouchableOpacity>
        }
      </View>


      {props.title && (
        <Text
          ellipsizeMode="tail"
          numberOfLines={2}
          style={[Styles.h3]}>
          {props.title}
        </Text>
      )}

      <View style={{ marginHorizontal: 5, position: 'absolute', right: props.arrowright === true ? 25 : 0 }}>
        <Text style={[Styles.font_bold_h3]}>{props.Addtext}</Text>
      </View>
      {props.arrowright ? (
        <TouchableOpacity onPress={() => backHandle ?
          back()
          : props.costumeBack !== undefined ? props.costumeBack() : props.navigation.goBack()
        }>
          <View>
            <Icon
              name={lang == 'fa' ? "arrow-right" : "arrow-left"}
              size={25}
              style={{ marginHorizontal: 2 }}
              color={color.black}
            />
          </View>
        </TouchableOpacity>
      ) : props.menu ? (
        <TouchableOpacity onPress={() => props.navigation.openDrawer()}>
          <View>
            <Menu
              name="menu"
              size={28}
              // style={{marginHorizontal: 10}}
              color={color.black}
            />
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const Headerscomponent = (props: headerprops) => {
  const { Styles } = StyleComponent()
  const { options } = props.scene.descriptor;
  const title =
    options.headerTitle !== undefined
      ? options.headerTitle
      : options.title !== undefined
        ? options.title
        : props.scene.route.name;
  const _renderHeader = () => {
    let result;
    result = (
      <HeaderWithBack
        title={title}
        pervious={options.pervious}
        navigation={props.navigation}
        Addtext={options.Addtext}
        headerLeft={options.headerLeft}
        headerRight={options.headerRight}
        badge={options.badge}
        arrowright={options.arrowright}
        onClick={options.onClick}
        icon={options.icon}
        onClicktwo={options.onClicktwo}
        costumeBack={options.costumeBack}
        menu={options.menu}
      />
    );

    return result;
  };
  return (
    <SafeAreaView >
      {options.showHeader == false ? (
        null
      ) : (
        <View style={[Styles.headerContainer]}>{_renderHeader()}</View>
      )}
    </SafeAreaView>
  );
};

export default Headerscomponent;
