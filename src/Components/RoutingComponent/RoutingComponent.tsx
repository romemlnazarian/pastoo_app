import React from 'react';
import {
  View,
  Text,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { RoutingLogic } from '../../Logic/RoutingLogic/RoutingLogic';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import IconTitle from 'react-native-vector-icons/AntDesign';
import FastImage from 'react-native-fast-image'


const RoutingComponent = (route: any) => {
  const { Styles } = StyleComponent()
  const { item } = RoutingLogic(route);
  return (
    <View style={[Styles.container]}>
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
          longitude: Math.floor((item.long)),
          // latitude:Math.floor(item.lat.S),
          // longitude:Math.floor(item.long.S),
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}>
        <Marker
          coordinate={{
            latitude: Math.floor(item.lat),
            longitude: Math.floor((item.long)),
            // latitude:Math.floor(item.lat.S),
            // longitude:Math.floor(item.long.S),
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
                height: 35,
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
                {item?.title}
              </Text>
              <IconTitle
                name={'caretdown'}
                size={20}
                color={color.white}
                style={{ marginTop: -10 }}
              />
            </View>

            <FastImage
              source={{ uri: item?.image }}
              // source={{uri:img}}
              style={{ width: 30, height: 30, marginTop: 10 }}
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
        </Marker>
      </MapView>
    </View>
  );
};

export default RoutingComponent;
