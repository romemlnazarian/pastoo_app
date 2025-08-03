import React from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { BusinessInformationLogic } from '../../Logic/BussinesLogic/BusinessInformationLogic';
import Phone from 'react-native-vector-icons/FontAwesome';
import Printer from 'react-native-vector-icons/AntDesign';
import Gmail from 'react-native-vector-icons/Fontisto';
import Location from 'react-native-vector-icons/Entypo';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import IconTitle from 'react-native-vector-icons/AntDesign';
import { SocialNetwork } from '../../StaticData/StaticData';
import FastImage from 'react-native-fast-image';
import WrappedComponent from '../../HOC/Container';
import { HeaderCustomTwo } from '../../Navigation/HeaderCustomTwo';
import { Language } from '../../Utils/Language/i18n';
const BusinessInformation = (route: any) => {
  const { Styles } = StyleComponent();
  const { Direction, lang, item } = BusinessInformationLogic(route);
  const { socialData } = SocialNetwork();
  return (
    <ScrollView style={Styles.container}>
      <HeaderCustomTwo
        arrowright={true}
        badge={false}
        Addtext={Language.information_shop}
      />
      <View
        style={[
          Styles.card2,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
          { borderRadius: 50 },
        ]}>
        <Text
          style={[
            Styles.h4,
            Direction == 'left' ? Styles.marginright : Styles.marginleft,
            Direction == 'left' ? Styles.textright : Styles.textleft,
            {
              color: color.darkGray,
            },
          ]}>
          {item._source.phone.S}
        </Text>
        <View
          style={[
            Styles.comentimage,
            Styles.justycenter,
            Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
            { backgroundColor: color.purple },
          ]}>
          <Phone name="phone" size={20} color={color.white} />
        </View>
      </View>
      <View
        style={[
          Styles.card2,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
          { borderRadius: 50 },
          Styles.margintop2,
        ]}>
        <Text
          style={[
            Styles.h4,
            Direction == 'left' ? Styles.marginright : Styles.marginleft,
            Direction == 'left' ? Styles.textright : Styles.textleft,
            {
              color: color.darkGray,
            },
          ]}>
          {item._source.fax.S}
        </Text>
        <View
          style={[
            Styles.comentimage,
            Styles.justycenter,
            Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
            { backgroundColor: color.purple },
          ]}>
          <Printer name="printer" size={20} color={color.white} />
        </View>
      </View>
      <View
        style={[
          Styles.card2,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
          { borderRadius: 50 },
          Styles.margintop2,
        ]}>
        <Text
          style={[
            Styles.h4,
            Direction == 'left' ? Styles.marginright : Styles.marginleft,
            Direction == 'left' ? Styles.textright : Styles.textleft,
            {
              color: color.darkGray,
            },
          ]}>
          {item._source.email.S}
        </Text>
        <View
          style={[
            Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
            Styles.comentimage,
            Styles.justycenter,
            { backgroundColor: color.purple },
          ]}>
          <Gmail name="email" size={20} color={color.white} />
        </View>
      </View>
      <View
        style={[
          Styles.card2,
          Styles.margintop2,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
          { borderRadius: 50 },
        ]}>
        <Text
          style={[
            Styles.h4,
            Direction == 'left' ? Styles.marginright : Styles.marginleft,
            Direction == 'left' ? Styles.textright : Styles.textleft,
            {
              color: color.darkGray,
              width: '50%',
            },
          ]}>
          {item._source.address.S}
        </Text>
        <View
          style={[
            Direction == 'left' ? Styles.marginleft2 : Styles.marginright2,
            Styles.comentimage,
            Styles.justycenter,
            Styles.marginright2,
            { backgroundColor: color.purple },
          ]}>
          <Location name="location-pin" size={20} color={color.white} />
        </View>
      </View>
      <View style={[Styles.mapbox, Styles.margintop, { height: 300 }]}>
        <MapView
          zoomControlEnabled={true}
          showsUserLocation={true}
          showsMyLocationButton={true}
          zoomEnabled={true}
          provider={PROVIDER_GOOGLE}
          showsBuildings={true}
          style={[Styles.map]}
          region={{
            latitude: Math.floor(item._source.lat.S),
            longitude: Math.floor(item._source.long.S),
            latitudeDelta: 0.005,
            longitudeDelta: 0.005,
          }}>
          <Marker
            coordinate={{
              latitude: Math.floor(item._source.lat.S),
              longitude: Math.floor(item._source.long.S),
            }}>
            <View
              style={{
                height: 70,
                paddingRight: 20,
                paddingLeft: 20,

                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  // height: 30,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={[
                    Styles.h4,
                    {
                      backgroundColor: color.white,
                      paddingRight: 20,
                      paddingLeft: 20,
                      marginTop: 10,
                    },
                  ]}>
                  {item?._source?.name?.M[lang]?.S}
                </Text>
                <IconTitle
                  name={'caretdown'}
                  size={20}
                  color={color.white}
                  style={{ marginTop: -5 }}
                />
              </View>

              <FastImage
                source={{ uri: item._source.logo?.S }}
                style={{ width: 30, height: 30 }}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>
          </Marker>
        </MapView>
      </View>
      <View style={[Styles.fullwidth, Styles.rowtotalaround, Styles.margintop]}>
        {socialData?.map(e => (
          <TouchableOpacity onPress={e.route} key={e.id}>
            <FastImage source={e.img} />
          </TouchableOpacity>
        ))}
      </View>
      <Divider lineColor="transparent" />
    </ScrollView>
  );
};

export default WrappedComponent(BusinessInformation);
