import React, { useMemo } from 'react';
import { View, TouchableOpacity, Text, ScrollView, ActivityIndicator, } from 'react-native';
import { StyleComponent, Height } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { MarketRegisterLogic } from '../../Logic/MarketLogic/MarketRegisterLogic';
import { Language } from '../../Utils/Language/i18n';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Picker from '../../Components/Pickercomponent/Picker';
import Upload from '../../assets/SVG/uploadImage.svg';
import { ModalCameraComponent } from '../../Components/ModalComponent/ModalCamera/ModalCameraComponent';
import { ModalPan } from '../../Components/ModalComponent/ModalCamera/ModalPan';
import Close from 'react-native-vector-icons/AntDesign';
import Zoom from 'react-native-vector-icons/Feather';
import Dollar from 'react-native-vector-icons/FontAwesome';
import FastImage from 'react-native-fast-image';
import Loading from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { SucessRegisterModal } from '../../Components/ModalComponent/SuccessModal/SuccessRegisterModal';
import WrappedComponent from '../../HOC/Container';
import GoogleplacesComponent from '../../Components/GoogleplacesComponent/GoogleplacesComponent';

const MarketRegister = (route: any) => {
  const {
    Direction,
    lang,
    onSobmit,
    Camera,
    Galery,
    Sobmitcamera,
    Closemodal,
    visiblemodal,
    filterdata,
    image,
    indexval,
    zoom,
    visiblemodalpan,
    cancel,
    cityData,
    successvisible,
    active,
    categorytab,
    condition,
    inputbtn,
    Textinput,
    locationbtn,
    StateData,
    stateValue,
    cityValue,
    statusValue,
    categoryValue,
    selectState,
    selectcity,
    selectstatus,
    selectcateory
  } = MarketRegisterLogic(route);
  const { Styles } = StyleComponent();

  const memoinput = useMemo(() => {
    return {
      title: (
        <TextInputComponent
          title={Language.ad_title}
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right', }}
          line={12}
          placehold={Language.ad_title}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('title', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          require={true}
          defaultval={Textinput.title}
        />
      ),
      price: (
        <TextInputComponent
          title={Language.ad_price}
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={""}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('price', val)}
          maxlength={25}
          icon={
            <Dollar
              name="dollar"
              size={18}
              color={color.gray2}
              style={{ marginHorizontal: 10 }}
            />
          }
          lineheight={true}
          keyboard="numeric"
          require={true}
          defaultval={Textinput.price}
        />
      ),
      phone: (
        <TextInputComponent
          title={Language.ad_phone}
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={Language.ad_phone}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('phone', val)}
          maxlength={15}
          icon={<Text style={[Styles.font_bold_h4, { color: color.gray2 }]}>+61</Text>}
          lineheight={true}
          keyboard="numeric"
          require={true}
          defaultval={Textinput.phone}
        />
      ),
      discription: (
        <TextInputComponent
          title={Language.add_description}
          inputStyle={{
            textAlign: Direction == 'left' ? 'left' : 'right',
            height: Height / 5,
          }}
          placehold={Language.enter_add_description}
          containerStyle={{
            borderRadius: 20,
            height: Height / 5,
          }}
          sobmitText={(val: string) => inputbtn('discription', val)}
          maxlength={250}
          lineheight={false}
          keyboard="default"
          require={true}
          defaultval={Textinput.discription}
        />
      ),
    };
  }, []);

  // _______________ Start Render page 

  return (
    <ScrollView style={Styles.container} keyboardShouldPersistTaps={'handled'}>
      <Divider lineColor="transparent" marginTop={5} />
      {memoinput.title}
      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.alignCenter,
          Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          Styles.margintop2,
          {
            width: '90%',
            textAlign: Direction == 'left' ? 'left' : 'right',
          },
        ]}>
      </View>

      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.alignCenter,
          Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          Styles.margintop2,
          {
            width: '90%',
            textAlign: Direction == 'left' ? 'left' : 'right',
          },
        ]}>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.image}
        </Text>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
            Direction == 'left' ? Styles.textleft : Styles.textright,

            { color: color.red },
          ]}>
          *
        </Text>
      </View>
      <View
        style={[
          Styles.semiwidth,
          Direction == 'left' ? Styles.rowStart : Styles.rowEnd,
          Styles.alignself,
          Styles.margintop2,
        ]}>
        <TouchableOpacity onPress={() => Sobmitcamera()}>
          <Upload />
        </TouchableOpacity>
      </View>
      <ScrollView
        contentContainerStyle={[
          Styles.margintop,
          Styles.scrollview,
          Styles.alignself,
          Styles.justycenter,
          // {
          //   TODO:check it peyman
          //   minHeight: state?.length === 0 ? 30 : 100,
          //   borderWidth: state?.length === 0 ? 0 : 1,
          // },
        ]}>
        <ActivityIndicator
          size={'large'}
          color={'red'}
          animating={active}
          style={{ position: 'absolute', zIndex: 5 }}
        />
        {image?.length !== 0 && (
          <View style={[Styles.fullwidth, Styles.imagescroll]}>
            {/* TODO: state =>> StateData */}
            {image?.map((e: any, index: number) => {
              return (
                <View
                  key={index}
                  style={[Styles.mapidcardview, Styles.justycenter]}>
                  <TouchableOpacity
                    onPress={() => filterdata(e.fileId)}
                    style={{
                      position: 'absolute',
                      top: 5,
                      left: 5,
                      zIndex: 15,
                    }}>
                    <Close name="closecircleo" size={25} color={color.blue} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => zoom(e.url, index)}
                    style={Styles.imagezoom}>
                    <Zoom name="minimize" size={25} color={color.blue} />
                  </TouchableOpacity>
                  <FastImage
                    source={{ uri: e.url }}
                    style={Styles.uploadimage}
                    resizeMode="cover"
                  />
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.alignCenter,
          Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          Styles.margintop2,
          {
            width: '90%',
            textAlign: Direction == 'left' ? 'left' : 'right',
          },
        ]}>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.category}
        </Text>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
            { color: color.red },
          ]}>
          *
        </Text>
      </View>
      <Picker
        list={categorytab}
        title={Language.ad_category}
        width="100%"
        onClose={(e: any) => selectcateory(e)}
        showdefaultOption={true}
        select={Language.select}
        titlecolor={color.black}
        coloricon={color.darkGray}
        containerStyle={Styles.pickcard}
        icon={'arrow-drop-down'}
        value={categoryValue}
        disable={false}
      />
      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.alignCenter,
          Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          Styles.margintop2,
          {
            width: '90%',
            textAlign: Direction == 'left' ? 'left' : 'right',
          },
        ]}>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.condition}
        </Text>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
            Direction == 'left' ? Styles.textleft : Styles.textright,

            { color: color.red },
          ]}>
          *
        </Text>
      </View>

      <Picker
        list={condition}
        title={Language.ad_category}
        width="100%"
        onClose={(e: any) => {
          selectstatus(e);
        }}
        value={statusValue}
        showdefaultOption={true}
        select={Language.select}
        titlecolor={color.black}
        coloricon={color.darkGray}
        containerStyle={Styles.pickcard}
        icon={'arrow-drop-down'}
        disable={false}
      />

      <Divider lineColor="transparent" marginTop={2} />
      {memoinput.price}
      <Divider lineColor="transparent" marginTop={2} />
      {memoinput.phone}

      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.alignCenter,
          Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          Styles.margintop2,
          {
            width: '90%',
            textAlign: Direction == 'left' ? 'left' : 'right',
          },
        ]}>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.state}
        </Text>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
            Direction == 'left' ? Styles.textleft : Styles.textright,

            { color: color.red },
          ]}>
          *
        </Text>
      </View>
      <Picker
        list={StateData}
        title={Language.state}
        width="100%"
        onClose={(e: any) => selectState(e)}
        showdefaultOption={true}
        select={Language.select}
        titlecolor={color.black}
        coloricon={color.darkGray}
        containerStyle={Styles.pickcard}
        icon={'arrow-drop-down'}
        value={stateValue}
        disable={false}
      />

      <View>
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
            Styles.margintop2,
            {
              width: '90%',
              textAlign: Direction == 'left' ? 'left' : 'right',
            },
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
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={cityData}
          title={Language.district}
          width="100%"
          onClose={(e: any) => {
            selectcity(e);
          }}
          value={cityValue}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
          disable={false}
        />
      </View>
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
          {Language.address}
        </Text>
      </View>
      <GoogleplacesComponent
        value={Textinput.address}
        adresslocation={(val: string) => inputbtn('address', val)}
        location={(val: any) => locationbtn(val)}
      />



      <Divider lineColor="transparent" marginTop={5} />
      {memoinput.discription}
      <Divider lineColor="transparent" marginTop={5} />
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white }}
        btnstyle={{ width: '90%' }}
        onClick={() => onSobmit()}
        title={Language.createads}
      />
      <Loading Color={color.red} top={5} />
      <Divider lineColor="transparent" marginTop={5} />
      <ModalPan
        visiblemodalpan={visiblemodalpan}
        cancel={() => cancel()}
        imagepan={image}
        indexnumber={indexval}
      />
      <ModalCameraComponent
        onclickModalcamera={() => Camera()}
        onclickModalgalery={() => Galery()}
        modalVisible={visiblemodal}
        CloseModal={() => Closemodal()}
        lang={lang}
      />
      <SucessRegisterModal successvisible={successvisible} />
    </ScrollView>
  );
};

export default WrappedComponent(MarketRegister);
