import React from 'react';
import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import Color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { homeflatlist } from '../../StaticData/StaticData';
import { homeLogic } from '../../Logic/HomeLogic/HomeLogic';
import HomePageDetailRender from '../../Components/RenderComponent/HomePageRender/HomePageDetailRender';
import Slider from '../../Components/SlidetComponent/Slider';
import { ExitApp } from '../../Helpers/BackHandler/ExitApp';
import ExitModal from '../../Components/ExitModal/ExitModal';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { ScrollView } from 'react-native-gesture-handler';
import WrappedComponent from '../../HOC/Container'
import { Language } from '../../Utils/Language/i18n';
const HomeIndex = () => {
  const {
    lang,
    SliderData,
    hide,
    dataTab,
    dataMarketTab,
    dataJobTab,
    Styles,
    DataBestPodcast,
  } = homeLogic();
  const { homefirstscroll, homeSecendscroll, videopodcastitem } = homeflatlist(
    dataTab,
    dataMarketTab,
    dataJobTab,
    DataBestPodcast,
  );
  const { exit, exitapp, Noexitapp } = ExitApp();

  return (
    <View style={Styles.container}>
      <ScrollView>
        <View style={[Styles.justycenter, { height: 200 }]}>
          {hide == 'false' ? (
            <ActivityIndicator Color={Color.red} />
          ) : (
            <Slider images={SliderData} auto={true} />
          )}
        </View>
        <Divider lineColor={'transparent'} />
        <View style={{ height: 200 }}>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            inverted={lang == 'fa' ? true : false}
            data={homefirstscroll}
            renderItem={({ item }) => <HomePageDetailRender item={item} />}
            keyExtractor={item => item.id}
          />
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            inverted={lang == 'fa' ? true : false}
            data={homeSecendscroll}
            renderItem={({ item }) => <HomePageDetailRender item={item} />}
            keyExtractor={item => item.id}
          />
        </View>
        <Divider lineColor={'transparent'} />
        <View style={[Styles.rowtotal, Styles.alignself, Styles.semiwidth]}>
          {videopodcastitem.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={item.route}
              style={[Styles.horizontalCard, { height: 80 }]}>
              {item.img}
              <Text
                style={[Styles.h5, Styles.margintop2, { textAlign: 'center' }]}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Divider lineColor="transparent" />
        <ExitModal
          visible={exit}
          onLogout={exitapp}
          onHide={() => Noexitapp()}
          title={Language.logout}
        />
      </ScrollView>
    </View>
  );
};

export default WrappedComponent(HomeIndex);
