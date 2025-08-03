import React, { useMemo } from 'react';
import { View, Text, ScrollView, Platform, KeyboardAvoidingView, TouchableOpacity, ActivityIndicator, } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { FindjobFurtherInformationLogic } from '../../Logic/FindjobLogic/FindjobFurtherInformationLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import WrappedComponent from '../../HOC/Container';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';
import Picker from '../../Components/Pickercomponent/Picker';
import Upload from '../../assets/SVG/uploadImage.svg';
import { ModalCameraComponent } from '../../Components/ModalComponent/ModalCamera/ModalCameraComponent';
import { ModalPan } from '../../Components/ModalComponent/ModalCamera/ModalPan';
import Close from 'react-native-vector-icons/AntDesign';
import Zoom from 'react-native-vector-icons/Feather';
import FastImage from 'react-native-fast-image';

const FurtherInformationjob = (route: any) => {
  const {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    inputbtn,
    sobmit,
    selectCity,
    StateData,
    disable,
    cityData,
    sobmitcity,
    logo,
    activelogo,
    visiblemodal,
    Sobmitlogo,
    zoom,
    filterdata,
    visiblemodalpan,
    image,
    indexval,
    cancel,
    Camera,
    Galery,
    Closemodal,
    furtherinfo
  } = FindjobFurtherInformationLogic(route);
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
          title={'نام شرکت'}
          sobmitText={(val: string) => inputbtn('company_name', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={furtherinfo.company_name}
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
          title={'Company Name'}
          sobmitText={(val: string) => inputbtn('company_english_name', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={furtherinfo.company_english_name}
        />
      ),
      email: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={1}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          sobmitText={(val: string) => inputbtn('email', val)}
          title={Language.email}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          titleStyle={Styles.margintop2}
          require={true}
          defaultval={furtherinfo.email}
        />
      ),
      aboutcompany: (
        <TextInputComponent
          inputStyle={{
            textAlign: Direction == 'left' ? 'left' : 'right',
            width: '100%',
            height: '100%',
          }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '95%',
            height: 180,
          }}
          title={Language.aboutcompany}
          sobmitText={(val: string) => inputbtn('about_company', val)}
          maxlength={500}
          lineheight={false}
          keyboard="default"
          require={true}
          defaultval={furtherinfo.about_company}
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
          sobmitText={(val: string) => selectCity(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
        />
      ),
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={Styles.container}
      onStartShouldSetResponder={KeboardDismis}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView>
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.blue}
          thirdcolor={color.lightgray3}
          firstcheck={true}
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
        {input.email}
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
          onClose={(e: any) => selectCity(e)}
          value={'state'}
          disable={disable}
          select={Language.select}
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
            disable={disable}
            showdefaultOption={true}
            select={Language.select}
            titlecolor={color.black}
            coloricon={color.darkGray}
            containerStyle={Styles.pickcard}
            icon={'arrow-drop-down'}
            value={'city'}
          />
        </View>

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
            lang == 'fa' ? Styles.rowEnd : Styles.rowStart,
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
        </View>
        {input.aboutcompany}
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

export default WrappedComponent(FurtherInformationjob);
