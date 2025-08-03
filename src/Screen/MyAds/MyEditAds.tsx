import React, { useState, useMemo } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { StyleComponent, Height } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { MyAdsEditLogic } from '../../Logic/MyAdsLogic/MyAdsEditLogic';
import { Language } from '../../Utils/Language/i18n';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Picker from '../../Components/Pickercomponent/Picker';
import Upload from '../../assets/SVG/uploadImage.svg';
import { ModalCameraComponent } from '../../Components/ModalComponent/ModalCamera/ModalCameraComponent';
import { ModalPan } from '../../Components/ModalComponent/ModalCamera/ModalPan';
import Close from 'react-native-vector-icons/AntDesign';
import Zoom from 'react-native-vector-icons/Feather';
import Australia from '../../assets/SVG/Australia.svg';
import Dollar from 'react-native-vector-icons/FontAwesome';
import FastImage from 'react-native-fast-image';
import Loading from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { SucessRegisterModal } from '../../Components/ModalComponent/SuccessModal/SuccessRegisterModal';

const MyEditAds = (route: any) => {
  const {
    lang,
    onSobmit,
    Camera,
    Galery,
    Sobmitcamera,
    Closemodal,
    visiblemodal,
    state,
    filterdata,
    image,
    indexval,
    zoom,
    visiblemodalpan,
    cancel,
    setDiscription,
    setPhone,
    setPrice,
    setTitle,
    statedata,
    selectCountry,
    cityData,
    setcity,
    setcategory,
    setcondition,
    hidecity,
    successvisible,
    active,
    categorytab,
    conditiontab,
    city,
    setcountry,
    category,
    item,
    phonedata,
  } = MyAdsEditLogic(route);
  const { Styles } = StyleComponent();

  // console.warn(item);

  const memoinput = useMemo(() => {
    return {
      title: (
        <TextInputComponent
          title={Language.ad_title}
          inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left' }}
          line={12}
          placehold={Language.ad_title}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setTitle(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          defaultval={item == undefined ? '' : item.title}
        />
      ),
      price: (
        <TextInputComponent
          title={Language.ad_price}
          inputStyle={{ textAlign: lang == 'en' ? 'center' : 'center' }}
          line={12}
          placehold={lang == 'fa' ? '' : ''}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setPrice(val)}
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
          defaultval={item == undefined ? '' : item.price}
        />
      ),
      phone: (
        <TextInputComponent
          title={Language.ad_phone}
          inputStyle={{ textAlign: lang == 'fa' ? 'center' : 'center' }}
          line={12}
          placehold={Language.ad_phone}
          containerStyle={{
            borderRadius: 20,
          }}
          sobmitText={(val: string) => setPhone(val)}
          maxlength={9}
          icon={<Australia />}
          lineheight={true}
          keyboard="numeric"
          defaultval={phonedata[1]}
        />
      ),
      discription: (
        <TextInputComponent
          title={Language.add_description}
          inputStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            height: Height / 5,
          }}
          placehold={Language.enter_add_description}
          containerStyle={{
            borderRadius: 20,
            height: Height / 5,
          }}
          sobmitText={(val: string) => setDiscription(val)}
          maxlength={250}
          lineheight={false}
          keyboard="default"
          defaultval={item == undefined ? '' : item.description}
        />
      ),
    };
  }, []);

  return (
    <ScrollView style={Styles.container} keyboardShouldPersistTaps={'handled'}>
      <Text
        style={[
          Styles.font_bold_h4,
          Styles.semiwidth,
          Styles.alignself,
          { textAlign: lang == 'fa' ? 'right' : 'left' },
        ]}>
        {Language.Enter_your_information}
      </Text>
      <Divider lineColor="transparent" marginTop={5} />
      {memoinput.title}
      <Text
        style={[
          Styles.h4,
          Styles.alignself,
          Styles.margintop2,
          { width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' },
        ]}>
        {Language.ad_category}
      </Text>
      <Picker
        list={categorytab}
        title={Language.ad_category}
        width="100%"
        onClose={(e: any) => setcategory(e.label)}
        value={category}
        // disable={disable}
        showdefaultOption={true}
        select={item.category == undefined ? Language.select : item.category[1]}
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
          { width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' },
        ]}>
        {Language.ad_image}
      </Text>
      <View
        style={[
          Styles.semiwidth,
          lang == 'fa' ? Styles.rowEnd : Styles.rowStart,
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
      <Text
        style={[
          Styles.h4,
          Styles.alignself,
          Styles.margintop2,
          { width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' },
        ]}>
        {Language.condition}
      </Text>
      <Picker
        list={conditiontab}
        title={Language.ad_category}
        width="100%"
        onClose={(e: any) => setcondition(e.label)}
        value={'state'}
        // disable={disable}
        showdefaultOption={true}
        select={item.condition}
        titlecolor={color.black}
        coloricon={color.darkGray}
        containerStyle={Styles.pickcard}
        icon={'arrow-drop-down'}
      />

      <Divider lineColor="transparent" marginTop={2} />
      {memoinput.price}
      <Divider lineColor="transparent" marginTop={2} />
      {memoinput.phone}
      <Text
        style={[
          Styles.h4,
          Styles.alignself,
          Styles.margintop2,
          { width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' },
        ]}>
        {Language.state}
      </Text>
      <Picker
        list={StateData}
        title={Language.state}
        width="100%"
        onClose={(e: any) => {
          selectCountry(e.label);
        }}
        // value={countryValue}
        // disable={disable}
        showdefaultOption={true}
        select={item.state}
        titlecolor={color.black}
        coloricon={color.darkGray}
        containerStyle={Styles.pickcard}
        icon={'arrow-drop-down'}
      />
      <View>
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            { width: '90%', textAlign: lang == 'fa' ? 'right' : 'left' },
          ]}>
          {Language.district}
        </Text>

        <Picker
          list={cityData}
          title={Language.district}
          width="100%"
          onClose={(e: any) => {
            setcity(e.label);
          }}
          value={city}
          // disable={disable}
          showdefaultOption={true}
          select={item.city}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
      </View>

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

export default MyEditAds;
