import React, { useMemo } from 'react';
import {
  View,
  ScrollView,
  Text,
} from 'react-native';
import { StyleComponent, Height } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { MyAdsDetailLogic } from '../../Logic/MyAdsLogic/MyAdsDetailLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import Edit from 'react-native-vector-icons/Feather';
import DeleteModal from '../../Components/ModalComponent/DeleteModal/DeleteModal'
import FastImage from 'react-native-fast-image'
import IconTitle from 'react-native-vector-icons/AntDesign';
import Slider from '../../Components/SlidetComponent/Slider';
import { SucessRegisterModal } from '../../Components/ModalComponent/SuccessModal/SuccessRegisterModal';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';

const MarketDetail = (route: any) => {
  const { lang, Sobmit, item, closemodal, modalVisible, setmodalVisible, time, img, Sobmitdelete, successvisible } = MyAdsDetailLogic(route);
  const { Styles } = StyleComponent()

  //  console.warn(item)
  const btn = useMemo(() => {
    return {
      edit: <CustombtnComponent
        titleStyle={{ fontSize: 14, color: color.purple }}
        btnstyle={{ width: '45%', borderRadius: 20, height: 35, backgroundColor: color.white, borderColor: color.purple }}
        onClick={() => Sobmit()}
        title={Language.editads}
        icon={<Edit name='edit' size={20} color={color.purple} />}
      />,
      delet: <CustombtnComponent
        titleStyle={{ fontSize: 14, color: color.gray2 }}
        btnstyle={Styles.adsbtn}
        onClick={() => setmodalVisible(!modalVisible)}
        title={Language.deleteads}
      />,
    }
  }, [modalVisible])



  return (
    <View style={Styles.container}>
      <ScrollView>
          <View style={[Styles.btnCard,Styles.margintop,Styles.status,{backgroundColor:item.status == 'active'?color.greenopacity:color.orangopacity,}]}>
          <Text style={[Styles.h5,lang=='fa'?Styles.paddingright2:Styles.paddingleft2,{color: item.status == 'active'?color.green:color.orange}]}>
             {item.status == 'active'?Language.statusok:Language.statusnotok}
            </Text>
            <Text style={[Styles.h5, {color: item.status == 'active'?color.green:color.orange}]}>
              {Language.Order_status}
             </Text>
          </View>
          <Slider images={img} sliderStyles={{width: '100%', height: 300}} />
         <Text style={[Styles.h3,Styles.view,Styles.margintop,lang=='fa'?Styles.textright:Styles.textleft,]}> {item.title}</Text>
         <View style={[lang =='fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.view,Styles.margintop2]}>
         <Text style={[Styles.h2,{color:color.blue}]}>{item.price} $</Text>
         <Text style={[Styles.h5,{color:color.gray2}]}>{`${time}`}{Language.minute} {item?.state}/{item?.city}</Text>
         </View>
        <Divider marginTop={10} width={'93%'}/>
        <View style={[lang =='fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.view]}>
         <Text style={[Styles.h4]}>{item.category[1]}</Text>
         <Text style={[Styles.h4,{color:color.gray2}]}>{Language.ad_category}</Text>
         </View>
         <Divider marginTop={10}/>
         <Text style={[Styles.h3,Styles.view,Styles.margintop2]}>{Language.discription}</Text>
        <Text style={[Styles.h4,Styles.view,lang=='fa'?Styles.textright:Styles.textleft,{color:color.gray2}]}>
         {item.description}

        </Text>
        <Divider marginTop={10} />
        <Text style={[Styles.h4, Styles.view, lang == 'fa' ? Styles.textright : Styles.textleft,]}>{Language.locaton}</Text>
        <View style={[Styles.sliderbox]}>
          <MapView
            zoomControlEnabled={true}
            showsUserLocation={true}
            showsMyLocationButton={true}
            zoomEnabled={true}
            provider={PROVIDER_GOOGLE}
            showsBuildings={true}
            style={Styles.map}
            region={{
              latitude: Math.floor(item.lat),
              longitude: Math.floor(item.long),
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            }}>
            <Marker
              coordinate={{
                latitude: Math.floor(item.lat),
                longitude: Math.floor(item.long),
              }}>
            </Marker>
          </MapView>
        </View>
        <Divider marginTop={10} width={'93%'} lineColor='transparent' />
        <View style={[lang == 'fa' ? Styles.flexrow : Styles.flexrevers]}>
          {btn.delet}
          {btn.edit}
        </View>
        <ActivityIndicator Color={color.red} top={5} />
        <Divider marginTop={10} lineColor='transparent' />
      </ScrollView>
      <DeleteModal modalVisible={modalVisible} onSobmit={() => Sobmitdelete()} lang={lang} onHide={() => setmodalVisible(!modalVisible)} />
      <SucessRegisterModal successvisible={successvisible} />
    </View>
  );
};

export default MarketDetail;
