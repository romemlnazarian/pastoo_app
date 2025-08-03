import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Text,
} from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import LinearGradient from 'react-native-linear-gradient';
import HeaderCustom from '../../Navigation/HeaderCustom';
import { PodcastDetailLogic } from '../../Logic/PodcastLogic/PodcastDetailLogic';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import Slider from '@react-native-community/slider';
import PodCastSimilarItemRender from '../../Components/RenderComponent/PodCastRender/PodCastSimilarItemRender'
import FastImage from 'react-native-fast-image'
import { BlurView } from '@react-native-community/blur';

const PodcastDetail = (route: any) => {
  const { lang, item, player, sobmit, Styles, Height, faveorite, sharebtn, Color } = PodcastDetailLogic(route);
  return (
    <View style={Styles.container}>
      <HeaderCustom
        favorite={() => faveorite()}
        fave={false}
        onClick={() => sharebtn()}
        colorheart={Color}
      />
      <ScrollView>
        <View style={[Styles.backgrbox, { height: Height / 2.5 }]}>
          <FastImage
            source={{ uri: item.thumbnail }}
            // source={require('../../assets/image/wicher.png')}
            style={{
              width: 160,
              height: 165,
              bottom: -20,
              alignSelf: 'center',
              position: 'absolute',
              zIndex: 10,
              borderRadius: 10,
            }}
            resizeMode={FastImage.resizeMode.stretch}
          />

          <FastImage
            source={{ uri: item.thumbnail }}
            style={[Styles.image]}
            resizeMode={FastImage.resizeMode.stretch}
          />

          <BlurView
            style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
            blurType="light"
            blurAmount={5}
          />
          <LinearGradient
            colors={[
              'rgba(255,255,255,0)',
              'rgba(255,255,255,0)',
              'rgba(255,255,255,0)',
              'rgba(255,255,255,1)',
            ]}
            style={[
              Styles.gradiant,
              { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
            ]}></LinearGradient>
        </View>
        <Divider lineColor="transparent" />
        <View style={{ width: '90%', alignSelf: 'center' }}>
          {/* <Text style={[Styles.h4, Styles.alignself]}>{item.title}</Text> */}
          <Text style={[Styles.h4, Styles.alignself, { color: color.gray2 }]}>
            {/* {item.podcast.publisher_original} */}
            asdasd
          </Text>
          <Divider lineColor="transparent" marginTop={5} />
          <View style={[Styles.fullwidth]}>
            <View style={[Styles.fullwidth, Styles.justycenter]}>
              <Slider
                style={[Styles.fullwidth, { height: 40 }]}
                minimumValue={0}
                maximumValue={player.duration}
                value={player.currentTime}
                minimumTrackTintColor={color.blue}
                maximumTrackTintColor={color.gray2}
                thumbTintColor={color.blue}
                onTouchStart={player.pause}
                onTouchEnd={player.play}
                onSlidingComplete={seconds => player.seekToTime(seconds)}
              />
            </View>
            <View style={[Styles.semiwidth, Styles.rowtotal, Styles.alignself]}>
              <Text style={Styles.progressBarText}>
                {player.currentTimeString}
              </Text>

              <Text style={Styles.progressBarText}>
                {player.durationString}
              </Text>
            </View>

            <Divider lineColor="transparent" />

            <View style={[Styles.rowtotal, Styles.alignself, { width: '60%' }]}>
              <TouchableOpacity
                onPress={player.decreaseTime}
                style={{ justifyContent: 'center' }}
              >
                <FontAwesomeIcon
                  name='rotate-left'
                  size={40}
                  color={color.blue}
                />
                <Text style={[Styles.h6, Styles.alignself, { position: 'absolute' }]}>{player.timeRate}</Text>
              </TouchableOpacity>
              <TouchableOpacity
              //  onPress={player.decreaseTime}
              //  style={styles.button}
              >
                <FastImage source={require('../../assets/image/Leftreload.png')} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={player.status === 'play' ? player.pause : player.play}
                style={[
                  Styles.justycenter,
                  {
                    width: 48,
                    height: 48,
                    backgroundColor: color.purple,
                    borderRadius: 20,
                  },
                ]}>
                {player.status === 'play' ? (

                  <FontAwesomeIcon name="pause" color="white" size={20} />
                ) : (
                  <FontAwesomeIcon name="play" color="white" size={20} />
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={player.increaseTime}>
                <FastImage source={require('../../assets/image/Rightreload.png')} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={player.increaseTime}
                style={{ justifyContent: 'center' }}
              >
                <FontAwesomeIcon
                  name='rotate-right'
                  size={40}
                  color={color.blue}
                />
                <Text style={[Styles.h6, Styles.alignself, { position: 'absolute' }]}>{player.timeRate}</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Divider lineColor="transparent" />
          <Text
            style={[
              Styles.h4,
              {
                textAlign: lang == 'fa' ? 'right' : 'left',
                color: color.black,
              },
            ]}>
            {Language.discription}
          </Text>

          <Text style={[Styles.h4, { color: color.gray2, lineHeight: 25 }]}>
            {item.description_original}
          </Text>
        </View>

        <Divider lineColor="transparent" />
        <View style={[Styles.halfwidth, Styles.alignself, lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse]}>
          <Text style={[Styles.fullwidth, Styles.h4]}>پادکست های مشابه</Text>
        </View>
        <View>
          {/* <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[Styles.rowaround]}
          data={pordcastData}
          renderItem={({item}) => (
            <PodCastSimilarItemRender
              item={item}
              lang={lang}
              onclick={val => sobmit(val)}
            />
          )}
          initialScrollIndex={lang == 'fa' ? pordcastData.length - 1 : 0} // specify last index
          keyExtractor={item => item.id}
        /> */}
        </View>
      </ScrollView>
    </View>
  );
};

export default PodcastDetail;
