import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import color from '../Utils/Color';
import { StyleComponent } from '../Utils/Styles';
import { DrawerScreen } from '../StaticData/StaticData';
import Divider from '../Components/Divider/divider';
import { Language } from '../Utils/Language/i18n';
import Userbg from '../assets/SVG/drawerbg.svg';
import CraditIcon from '../assets/SVG/creditIcon.svg';
import { useRedux } from '../Redux/useRedux/useRedux';
import CustombtnComponent from '../Components/BtnComponent/CustombtnComponent';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Gift from 'react-native-vector-icons/AntDesign';
import Arrow from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import CriticsModal from '../Components/ModalComponent/CriticsModal/CriticsModal';
import { ScrollView } from 'react-native-gesture-handler';
import LogoutModal from '../Components/LogoutModal/LogoutModal';
import Friendgift from '../assets/SVG/friendgift.svg';
import LanguageIcon from '../assets/SVG/language.svg';
import AddlangModal from '../Components/ModalComponent/AddLangModal/AddlangModal';
import { DrawerLogic } from '../Logic/NavigationLogic/DrawerLogic';
import TextModal from '../Components/ModalComponent/OtherModal/TextModel';
import { Switch } from 'react-native-switch';
import { ListLanguageAction } from '../Redux/Action/AuthAction';

const Drawers = (props: any) => {
  const navigation = useNavigation();
  const Drawer = createDrawerNavigator();
  const { Drawerdata, logout, logoutAccount, Noexitapp } = DrawerScreen();
  const { Styles } = StyleComponent();
  const { closebtn, rules, lang, profile, VisibleCount, aboutus, swichbtn } =
    DrawerLogic(props);
  return (
    <View style={Styles.container}>
      <ScrollView>
        <View
          style={[
            Styles.imagedrawer,
            lang == 'fa' ? Styles.justyend : Styles.justyendrewers,
            Styles.paddingright,
          ]}>
          <View
            style={[lang == 'fa' ? Styles.paddingright : Styles.paddingleft]}>
            {profile?.name == '' && profile?.lastname == '' ? (
              <Text
                style={[
                  Styles.h3,
                  lang == 'fa' ? Styles.textright : Styles.textleft,
                ]}>
                {Language.unknown}
              </Text>
            ) : (
              <Text
                style={[
                  Styles.h3,
                  lang == 'fa' ? Styles.textright : Styles.textleft,
                ]}>
                {profile?.name} {profile?.lastname}
              </Text>
            )}
            {/* <Text
              style={[
                Styles.h3,
                lang == 'fa' ? Styles.textright : Styles.textleft,
              ]}>
              {profile[0]?.name} {profile[0]?.lastname}
            </Text> */}

            <TouchableOpacity
              style={[lang == 'fa' ? Styles.rowcenter : Styles.justyendrewers]}
              onPress={() =>
                navigation.navigate('profile', { screen: 'profile' })
              }>
              <Arrow
                name={
                  lang == 'fa' ? 'keyboard-arrow-left' : 'keyboard-arrow-right'
                }
                size={20}
                color={color.purple}
                style={Styles.margintop2}
              />
              <Text
                style={[
                  Styles.h4,
                  lang == 'fa' ? Styles.textright : Styles.textleft,
                  { color: color.gray2 },
                ]}>
                {Language.editProfile}
              </Text>
            </TouchableOpacity>
          </View>
          <Userbg />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('credit', { Screen: 'creditindex' })}
          style={[
            Styles.Creditdrawer,
            lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          ]}>
          <View
            style={[
              lang == 'fa' ? Styles.rowcenter : Styles.rowrewerscenter,
              lang == 'fa' ? Styles.marginleft : Styles.marginleft,
              Styles.creditdrawer,
            ]}>
            <Text style={[Styles.h4, lang == 'fa' ? null : Styles.margintop]}>
              {Language.point}
            </Text>
            <Text
              style={[
                Styles.h3,
                lang == 'fa' ? Styles.marginleft : Styles.marginright,
                {
                  // fontFamily: lang == 'fa' ? normalFont : 'Roboto',
                  fontWeight: lang == 'fa' ? 'normal' : 'bold',
                },
              ]}>
              {profile?.credit}
            </Text>
          </View>
          <View
            style={[
              lang == 'fa' ? Styles.rowcenter : Styles.rowrewerscenter,
              lang == 'fa' ? Styles.marginright2 : Styles.marginright2,
            ]}>
            <Text
              style={[
                Styles.h4,
                lang == 'fa' ? Styles.marginright : Styles.marginleft,
              ]}>
              {Language.my_credit}
            </Text>
            <CraditIcon />
          </View>
        </TouchableOpacity>

        {Drawerdata.map(e => {
          return (
            <TouchableOpacity
              key={e.id}
              onPress={e.route}
              style={[
                Styles.viewdrawer,
                lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
                Styles.alignCenter,
              ]}>
              <Text
                style={[
                  Styles.h5,
                  lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
                  { color: color.darkGray },
                ]}>
                {e.title}
              </Text>
              <View
                style={[
                  Styles.justycenter,
                  lang == 'fa' ? Styles.marginright2 : Styles.marginleft2,
                  { width: 30 },
                ]}>
                {e.icon}
              </View>
            </TouchableOpacity>
          );
        })}
        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" />
        {/* <View
        style={[
          Styles.halfwidth2,
          Styles.alignself,
          lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          Styles.margintop2,
        ]}>
        <Switch
          value={lang=='fa'?false:true}
          onValueChange={val => swichbtn(val)}
          activeText={lang=='fa'?'fa':'en'}
          inActiveText={lang}
          circleSize={18}
          barHeight={23}
          circleBorderWidth={0}
          backgroundActive={lang=='fa'?color.purple:color.blue}
          backgroundInactive={lang=='fa'?color.purple:color.blue}
          circleActiveColor={color.white}
          circleInActiveColor={color.white}
          switchLeftPx={5}
          switchRightPx={5}
          switchWidthMultiplier={3.2}
        />
        <View style={[lang=='fa'?Styles.flexrow:Styles.flexrevers,Styles.alignCenter]}>
          <Text style={[Styles.h4,lang=='fa'?Styles.paddingright2:Styles.paddingleft2]}>{Language.selectlang}</Text>
          <LanguageIcon />
        </View>
      </View> */}
        <CustombtnComponent
          titleStyle={{ fontSize: 14, color: color.purple }}
          btnstyle={{
            width: '90%',
            backgroundColor: color.purpleopacity,
            borderRadius: 5,
            borderColor: color.purpleopacity,
          }}
          onClick={() => navigation.navigate('credit', { screen: 'creditgift' })}
          title={Language.invitefriend}
          active={false}
          icon={<Friendgift />}
          iconStyle={lang == 'fa' ? Styles.marginleft2 : Styles.marginright2}
        />
        <Divider lineColor="transparent" />
        <Text style={[Styles.h6, Styles.alignself]}>
          {' '}
          0.0.1 {Language.version}
        </Text>
        <LogoutModal
          visible={logout}
          onLogout={logoutAccount}
          onHide={() => Noexitapp()}
        />
        <TextModal
          close={() => closebtn()}
          text={VisibleCount == 1 ? rules : aboutus}
        />
      </ScrollView>
    </View>
  );
};

export default Drawers;
{
  /* <Picker
list={x}
title={Language.gender}
width="100%"
onClose={(e: any) => {
  console.log(e.name);
}}
value={'salam'}
showdefaultOption={true}
containerStyle={Styles.littlepicker}
coloricon={color.purple}
select={'ostralia'}
titlecolor={color.purple}
/> */
}
