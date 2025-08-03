import React, { useMemo } from 'react';
import { View, FlatList, ScrollView, Text } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { MarketDetailLogic } from '../../Logic/MarketLogic/MarketDetailLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Slider from '../../Components/SlidetComponent/Slider';
import Chat from 'react-native-vector-icons/FontAwesome';
import MarketDetailRender from '../../Components/RenderComponent/MarketRender/MarketDetailRender';
import { MarketplaceProps } from '../../PropsType/PropsType';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import WrappedComponent from '../../HOC/Container'


const MarketDetail = (route: any) => {
  const {
    Direction,
    lang,
    Sobmit,
    item,
    hours,
    minutes,
    day,
    datamarket,
    img,
    Styles,
  } = MarketDetailLogic(route);

  console.log("MarketDetail in line 30 item.lat.N >> ", item?._source.lat?.N);
  console.log("MarketDetail in line 30 item.long.N >> ", item?._source.long?.N);

  const btn = useMemo(() => {
    return (
      <CustombtnComponent
        titleStyle={{ fontSize: 14, color: color.white }}
        btnstyle={{ width: '25%', borderRadius: 5, height: 35 }}
        onClick={() => Sobmit()}
        title={Language.call}
      />
    );
  }, []);


  return (
    <View style={Styles.container}>
      <ScrollView>
        <Slider images={img} sliderStyles={{ width: '100%', height: 300 }} />
        <Text
          style={[
            Styles.h3,
            Styles.view,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {item?._source?.title?.S}
        </Text>
        <View
          style={[
            Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
            Styles.view,
            Styles.margintop2,
          ]}>
          <Text
            style={[
              Styles.h2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              {
                color: color.blue,
                fontWeight: 'bold',
              },
            ]}>
            {item?._source?.price?.S} $
          </Text>
          <Text
            style={[
              Styles.h4,
              {
                color:
                  color.gray2
              },
            ]}>
            {minutes > 60 ? hours : hours > 24 ? day : minutes}
            {minutes > 60
              ? lang == 'fa'
                ? 'ساعت'
                : 'h'
              : hours > 24
                ? lang == 'fa'
                  ? 'روز'
                  : 'd'
                : lang == 'fa'
                  ? 'دقیقه'
                  : 'm'}{' '}
            {Language.ago} {item?._source?.state?.S}
          </Text>
        </View>
        <Divider lineColor="transparent" marginTop={5} />
        <View style={[Styles.card2]}>
          <View
            style={[
              Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
              Direction == 'left' ? Styles.selstart : Styles.selfend,
            ]}>
            <Text
              style={[
                Styles.h4,
                Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              ]}>
              {Language.phonecall}
            </Text>
            <Chat
              name="phone"
              size={22}
              color={color.blue}
              style={Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2}
            />
          </View>
          <View
            style={[
              Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
              ,
              Styles.margintop,
            ]}>
            {btn}
            <View
              style={[
                Styles.btnCard,
                Styles.justycenter,
                {
                  backgroundColor: color.lightgray4,
                  width: '65%',
                  height: 40,
                },
              ]}>
              <Text style={[Styles.h5]}>444********</Text>
            </View>
          </View>
        </View>
        <Divider marginTop={10} width={'93%'} />
        <View
          style={[
            Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
            Styles.view,
          ]}>
          <Text style={[Styles.h4]}>{item?._source?.category?.L[1]?.S}</Text>
          <Text style={[Styles.h4, { color: color.gray2 }]}>
            {Language.ad_category}
          </Text>
        </View>
        <Divider marginTop={10} />
        <Text
          style={[
            Styles.h3,
            Styles.view,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.discription}
        </Text>
        <Text
          style={[
            Styles.h4,
            Styles.view,
            Direction == 'left' ? Styles.textleft : Styles.textright,
            { color: color.gray2 },
          ]}>
          {item?._source?.description?.S}
        </Text>
        <Divider marginTop={10} />
        <Text
          style={[
            Styles.h3,
            Styles.view,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.locaton}
        </Text>
        <View style={[Styles.mapbox, Styles.margintop2]}>
          <MapView
            zoomControlEnabled={true}
            showsUserLocation={true}
            showsMyLocationButton={true}
            zoomEnabled={true}
            provider={PROVIDER_GOOGLE}
            showsBuildings={true}
            style={[Styles.map, { overflow: 'hidden' }]}
            region={{
              latitude: (item?._source?.lat?.N * 1) == 0 || item?._source?.lat?.N == undefined || item?._source?.lat?.N == null || item?._source?.lat?.N == NaN ? 40.2890447 : (item?._source?.lat?.N * 1),
              longitude: (item?._source?.long?.N * 1) == 0 || item?._source?.long?.N == undefined || item?._source?.long?.N == null || item?._source?.long?.N == NaN ? -84.2021798 : (item?._source?.long?.N * 1),
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            }}>
            {/* TODO: now if lant & long = 0 set ceer of the sidney */}
            <Marker
              coordinate={{
                latitude: (item?._source?.lat?.N * 1) == 0 || item?._source?.lat?.N == undefined || item?._source?.lat?.N == null || item?._source?.lat?.N == NaN ? 40.2890447 : (item?._source?.lat?.N * 1),
                longitude: (item?._source?.long?.N * 1) == 0 || item?._source?.long?.N == undefined || item?._source?.long?.N == null || item?._source?.long?.N == NaN ? -84.2021798 : (item?._source?.long?.N * 1),
              }}></Marker>
          </MapView>
        </View>
        <Divider marginTop={10} />
        <Text style={[Styles.h4, Styles.view]}>{Language.similar_ads}</Text>
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[Styles.rowaround]}
          data={datamarket}
          renderItem={({ item }) => (
            <MarketDetailRender
              item={item}
              onclick={(item: MarketplaceProps) => Sobmit()}
              lang={lang}
            />
          )}
          keyExtractor={item => item._source?.id.S}
        />
        <Divider lineColor="transparent" marginTop={10} />
      </ScrollView>
    </View>
  );
};

export default WrappedComponent(MarketDetail);
