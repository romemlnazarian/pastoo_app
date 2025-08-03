import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { ProfileInfoLogic } from '../../Logic/ProfileLogic/ProfileInfoLogic';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Australia from '../../assets/SVG/Australia.svg';
import Picker from '../../Components/Pickercomponent/Picker';
import Divider from '../../Components/Divider/divider';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Edit from 'react-native-vector-icons/MaterialIcons';
import Delete from 'react-native-vector-icons/AntDesign';
import ExitModal from '../../Components/ExitModal/ExitModal';

const ProfileInfo = (props: any) => {
  const {
    Direction,
    lang,
    hide,
    StateData,
    cityData,
    Morebtn,
    selectCity,
    setage,
    setcity,
    disable,
    item,
    setname,
    setlastname,
    editbtn,
    changebtn,
    agegroupstaticdata,
    visible,
    setvisible,
    DeleteAcountbtn,
    Title,
    StateName,
    CityName,
  } = ProfileInfoLogic(props);
  const { Styles } = StyleComponent();



  const input = useMemo(() => {
    return {
      name: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={12}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          totalcontainer={{ width: '50%' }}
          title={Language.name}
          sobmitText={(val: string) => setname(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={item?.name}
        />
      ),
      lastname: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={12}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          totalcontainer={{ width: '50%' }}
          title={Language.lastname}
          sobmitText={(val: string) => setlastname(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={item?.lastname}
        />
      ),
      phone: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={12}
          placehold={item?.user}
          containerStyle={{
            width: '98%',
            borderRadius: 20,
          }}
          title={Language.ad_phone}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          icon={<Australia />}
          edit={false}
        />
      ),
      back: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={Language.avenue}
          containerStyle={{
            width: '92%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setcity(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
        />
      ),
    };
  }, [item]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[Styles.container]}>
      <ScrollView>
        <View
          style={[
            Styles.semiwidth,
            Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
            Styles.alignself,
            Styles.margintop,
          ]}>
          {input.lastname}
          {input.name}
        </View>
        <View style={[Styles.semiwidth, Styles.alignself, Styles.margintop2]}>
          {input.phone}
        </View>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.halfwidth2,
          ]}>
          {Language.age}
        </Text>

        <Picker
          list={agegroupstaticdata}
          title={Language.age}
          width="100%"
          onClose={(e: any) => setage(e.name)}
          value={'state'}
          disable={disable}
          select={item?.age}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.halfwidth2,
          ]}>
          {Language.state}
        </Text>
        <Picker
          list={StateData}
          title={Language.state}
          width="100%"
          onClose={(e: any) => selectCity(e.name)}
          value={'state'}
          disable={disable}
          // select={item?.state}
          select={StateName}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />

       
          <View>
            <View
              style={[
                Styles.halfwidth,
                Styles.alignself,
                Styles.alignCenter,
                Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
              ]}>
              <Text
                style={[
                  Styles.h4,
                  Styles.alignself,
                  Styles.margintop2,
                  Direction == 'left' ? Styles.textleft : Styles.textright,
                ]}>
                {Language.district}
              </Text>
            </View>

            <Picker
              list={cityData}
              title={Language.district}
              width="100%"
              onClose={(e: any) => setcity(e.name)}
              value={'state'}
              disable={disable}
              select={CityName}
              titlecolor={color.black}
              coloricon={color.darkGray}
              containerStyle={Styles.pickcard}
              icon={'arrow-drop-down'}
            />
            <Text style={[Styles.textalign, Styles.h4]}>
              {Language.citydis}
            </Text>
            <View
              style={[
                Styles.halfwidth2,
                Styles.alignself,
                Styles.margintop2,
                Styles.justycenter,
                Styles.flexrow,
              ]}>
              <Text style={[Styles.h4]}>{Language.citydis2}</Text>
              <TouchableOpacity
                onPress={() => Morebtn()}
                style={Styles.alignself}>
                <Text style={[Styles.h4, { color: color.blue }]}>
                  {' '}
                  {Language.citydis3}{' '}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        {hide && (
          <View>
            {input.back}
            <TouchableOpacity onPress={() => Morebtn()}>
              <Text
                style={[Styles.h3, { color: color.blue, textAlign: 'center' }]}>
                {Language.back}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" marginTop={5} />

        <View
          style={[
            Styles.viewaddbtn,
            Direction == 'left' ? Styles.justyend : Styles.justystart,
            Styles.alignself,
            { position: 'absolute', bottom: 10 },
          ]}>
          <CustombtnComponent
            titleStyle={{
              fontSize: 14,
              color: changebtn == false ? color.red : color.darkblue,
            }}
            btnstyle={Styles.profilebtn}
            onClick={() => editbtn()}
            title={Title}
            icon={
              changebtn == false ? (
                <Delete name="delete" size={20} color={color.red} />
              ) : (
                <Edit name="edit" size={20} color={color.darkblue} />
              )
            }
          />
        </View>
        <Divider lineColor="transparent" />
        <View style={[Styles.fullwidth, { position: 'absolute', bottom: 0 }]}>
          <ActivityIndicator Color={color.red} top={2} />
        </View>
      </ScrollView>
      <ExitModal
        visible={visible}
        onLogout={DeleteAcountbtn}
        onHide={() => setvisible(!visible)}
        title={Language.deleteAcount}
      />
    </KeyboardAvoidingView>
  );
};

export default ProfileInfo;
