import React, { useMemo } from 'react';
import { View, TouchableOpacity, ScrollView, Text, Platform, KeyboardAvoidingView, ActivityIndicator, } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { BusinessCreateLogic } from '../../Logic/BussinesLogic/BusinessCreateLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import FastImage from 'react-native-fast-image';
import WrappedComponent from '../../HOC/Container';
import { HeaderCustomTwo } from '../../Navigation/HeaderCustomTwo';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Picker from '../../Components/Pickercomponent/Picker';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';
import Upload from '../../assets/SVG/uploadImage.svg';
import { ModalCameraComponent } from '../../Components/ModalComponent/ModalCamera/ModalCameraComponent';
import { ModalPan } from '../../Components/ModalComponent/ModalCamera/ModalPan';
import Close from 'react-native-vector-icons/AntDesign';
import Zoom from 'react-native-vector-icons/Feather';
import GoogleplacesComponent from '../../Components/GoogleplacesComponent/GoogleplacesComponent';

const BusinessCreate = (route: any) => {
  const {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    disable,
    cityData,
    selectCity,
    Camera,
    Galery,
    Sobmitlogo,
    active,
    state,
    filterdata,
    zoom,
    visiblemodal,
    visiblemodalpan,
    indexval,
    image,
    Closemodal,
    cancel,
    logo,
    Sobmitimage,
    activelogo,
    sobmit,
    inputbtn,
    StateData,
    catdata,
    sobmitcity,
    categorybtn,
    Textinput,
    locationbtn,
  } = BusinessCreateLogic(route);

  const input = useMemo(() => {
    return {
      name: (
        <TextInputComponent
          inputStyle={{ textAlign: 'right' }}
          line={1}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          titleStyle={Styles.rowStartReverse}
          totalcontainer={{ width: '50%' }}
          title={Language.business_name_fa}
          sobmitText={(val: string) => inputbtn('name_fa', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={Textinput.name_fa}
        />
      ),
      english_name: (
        <TextInputComponent
          titleStyle={Styles.rowStart}
          line={12}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          totalcontainer={{ width: '50%' }}
          title={Language.business_name_en}
          sobmitText={(val: string) => inputbtn('name', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={Textinput.name}
        />
      ),
      manager: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={1}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('manager', val)}
          title={Language.manager}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          titleStyle={Styles.margintop2}
          defaultval={Textinput.manager}
        />
      ),
      staff: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={1}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('staff', val)}
          title={Language.staff}
          maxlength={5}
          lineheight={false}
          keyboard="numeric"
          titleStyle={Styles.margintop2}
          defaultval={Textinput.staff}
        />
      ),

      phone: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={1}
          placehold={'61-#########'}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('phone', val)}
          title={Language.ad_phone}
          maxlength={12}
          lineheight={false}
          keyboard="numeric"
          require={true}
          defaultval={Textinput.phone}
        />
      ),
      address: (
        <TextInputComponent
          inputStyle={{ textAlign: 'left' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('address', val)}
          title={Language.address}
          maxlength={100}
          lineheight={false}
          keyboard="default"
          defaultval={Textinput.address}
        />
      ),
      abn: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('abn', val)}
          title={Language.abn}
          maxlength={10}
          lineheight={false}
          keyboard="numeric"
          require={true}
          defaultval={Textinput.abn}
        />
      ),
      acn: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('acn', val)}
          title={Language.acn}
          maxlength={10}
          lineheight={false}
          keyboard="numeric"
          defaultval={Textinput.acn}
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
          sobmitText={(val: string) => inputbtn('acn', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
        />
      ),
      description: (
        <TextInputComponent
          inputStyle={{
            textAlign: 'right',
            width: '100%',
            height: '100%',
          }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '95%',
            height: 180,
          }}
          titleStyle={Styles.rowStartReverse}
          title={'توضیحات'}
          sobmitText={(val: string) => inputbtn('discription_fa', val)}
          maxlength={500}
          lineheight={false}
          keyboard="default"
          defaultval={Textinput.discription_fa}
        />
      ),
      english_description: (
        <TextInputComponent
          inputStyle={{
            textAlign: 'left',
            width: '100%',
            height: '100%',
          }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '95%',
            height: 180,
          }}
          titleStyle={Styles.rowStart}
          title={'Description'}
          sobmitText={(val: string) => inputbtn('discription', val)}
          maxlength={500}
          lineheight={false}
          keyboard="default"
          defaultval={Textinput.discription}
        />
      ),
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={Styles.container}
      onStartShouldSetResponder={KeboardDismis}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <HeaderCustomTwo
        arrowright={true}
        badge={false}
        Addtext={Language.createBusiness}
      />
      <ScrollView keyboardShouldPersistTaps="always">
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.lightgray3}
          thirdcolor={color.lightgray3}
          firstcheck={false}
          secendcheck={false}
          lang={lang}
        />
        <View
          style={[
            Styles.semiwidth,
            Styles.rowSpaceReverse,
            Styles.alignself,
            Styles.margintop,
          ]}>
          {input.name}
          {input.english_name}
        </View>
        {input.abn}
        {input.acn}
        {input.phone}
        {input.manager}
        {input.staff}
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
          onClose={(e: any) => selectCity(e.name)}
          value={'state'}
          disable={disable}
          select={
            lang == 'fa' ?
              Textinput.state_fa == '' ? Language.select : Textinput.state_fa
              :
              Textinput.state == '' ? Language.select : Textinput.state
          }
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
              sobmitcity(e.name);
            }}
            value={'city'}
            disable={disable}
            select={
              lang == 'fa' ?
                Textinput.city_fa == '' ? Language.select : Textinput.city_fa
                :
                Textinput.city == '' ? Language.select : Textinput.city
            }
            titlecolor={color.black}
            coloricon={color.darkGray}
            containerStyle={Styles.pickcard}
            icon={'arrow-drop-down'}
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
          list={catdata}
          title={Language.category}
          width="100%"
          onClose={(e: any) => categorybtn(e.name)}
          value={'state'}
          disable={disable}
          select={
            Textinput.category == '' ? Language.select : Textinput.category
          }
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            Direction == 'left' ? Styles.textleft : Styles.textright,
            { lineHeight: 25, color: color.darkGray },
          ]}>
          {Language.business_create_dis}
        </Text>
        <Divider width={'95%'} marginTop={5} />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            { width: '90%', textAlign: Direction == 'left' ? 'left' : 'right' },
          ]}>
          {Language.add_logo}
        </Text>
        <View
          style={[
            Styles.semiwidth,
            Direction == 'left' ? Styles.rowStart : Styles.rowEnd,
            Styles.alignself,
            Styles.margintop2,
          ]}>
          <TouchableOpacity
            onPress={() => Sobmitlogo()}
            disabled={logo.length > 0 ? true : false}>
            <Upload />
          </TouchableOpacity>
        </View>
        <View
          style={[
            Styles.margintop,
            Styles.scrollview,
            Styles.alignself,
            Styles.justycenter,
            {
              minHeight: logo?.length === 0 ? 30 : 100,
              borderWidth: logo?.length === 0 ? 0 : 1,
            },
          ]}>
          <ActivityIndicator
            size={'large'}
            color={'red'}
            animating={activelogo}
            style={{ position: 'absolute', zIndex: 5 }}
          />
          {logo?.length !== 0 && (
            <View style={[Styles.fullwidth, Styles.imagescroll]}>
              {logo?.map((e: any, index: number) => {
                return (
                  <View
                    key={index}
                    style={[Styles.mapidcardview, Styles.justycenter]}>
                    <TouchableOpacity
                      onPress={() => filterdata(e.fileId, 1)}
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
        </View>
        <Divider width={'95%'} marginTop={5} />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            { width: '90%', textAlign: Direction == 'left' ? 'left' : 'right' },
          ]}>
          {Language.ad_image}
        </Text>
        <View
          style={[
            Styles.semiwidth,
            Direction == 'left' ? Styles.rowStart : Styles.rowEnd,
            Styles.alignself,
            Styles.margintop2,
          ]}>
          <TouchableOpacity
            onPress={() => Sobmitimage()}
            disabled={logo.length > 5 ? true : false}>
            <Upload />
          </TouchableOpacity>
        </View>
        <View
          style={[
            Styles.margintop,
            Styles.scrollview,
            Styles.alignself,
            Styles.justycenter,
            {
              minHeight: state?.length === 0 ? 30 : 100,
              borderWidth: state?.length === 0 ? 0 : 1,
            },
          ]}>
          <ActivityIndicator
            size={'large'}
            color={'red'}
            animating={active}
            style={{ position: 'absolute', zIndex: 5 }}
          />
          {state?.length !== 0 && (
            <View style={[Styles.fullwidth, Styles.imagescroll]}>
              {state?.map((e: any, index: number) => {
                return (
                  <View
                    key={index}
                    style={[Styles.mapidcardview, Styles.justycenter]}>
                    <TouchableOpacity
                      onPress={() => filterdata(e.fileId, 0)}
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
        </View>
        <Divider width={'95%'} marginTop={5} />
        {input.description}
        {input.english_description}
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
            { lineHeight: 25, color: color.darkGray },
          ]}>
          {Language.description_text}
        </Text>
        <Divider lineColor="tranparent" />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => sobmit()}
          title={Language.continue}
          active={false}
        />
        <Divider lineColor="tranparent" marginTop={5} />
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
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default WrappedComponent(BusinessCreate);
