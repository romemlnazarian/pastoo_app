import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import { PodcastEpisodeLogic } from '../../Logic/PodcastLogic/PodcastEpisodeLogic';
import LinearGradient from 'react-native-linear-gradient';
import Divider from '../../Components/Divider/divider';
import FastImage from 'react-native-fast-image';
import { BlurView } from '@react-native-community/blur';
import PodcastDiscription from './PodcastDiscription'
import PodcastEpisodeList from './PodcastEpisodeList'
import HeaderCustom from '../../Navigation/HeaderCustom';
const PodcastEpisode = (route: any) => {
  const { item, lang, sobmit, changepagebtn, changepage, Styles, Height, Color, share, faveorite, Data } = PodcastEpisodeLogic(route);

  return (
    <View style={Styles.container}>
      <HeaderCustom
        favorite={() => faveorite()}
        fave={false}
        onClick={() => share()}
        colorheart={Color}
      />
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
        <Text style={[Styles.font_bold_h4, Styles.alignself]}>{item.title}</Text>
        {/* <Text style={[Styles.h4, Styles.alignself]}>{item.title}</Text> */}
        <Text style={[Styles.h4, Styles.alignself, { color: color.gray2 }]}>
          {item.publisher}
        </Text>
      </View>
      <Divider />
      <View
        style={[
          lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
          Styles.tabBox,
          Styles.alignCenter,
          Styles.fullwidth,
          { borderBottomColor: color.gray },
        ]}>
        <TouchableOpacity
          onPress={() => changepagebtn('discription')}
          style={[
            Styles.justycenter,

            lang == 'fa' ? Styles.marginright : Styles.marginleft,
            {
              width: '50%',
              height: 50,
              borderBottomWidth: changepage == 'discription' ? 2 : 0,
              borderBottomColor:
                changepage == 'discription' ? color.purple : 'none',
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'discription' ? color.purple : color.gray2 },
            ]}>
            {Language.discription}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changepagebtn('episode')}
          style={[
            Styles.justycenter,
            {
              height: 50,
              width: '50%',
              borderBottomWidth: changepage == 'episode' ? 2 : 0,
              borderBottomColor:
                changepage == 'episode' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'episode' ? color.purple : color.gray2 },
            ]}>
            {Language.episodelist}
          </Text>
        </TouchableOpacity>
      </View>
      {changepage == 'episode' ?
        <PodcastEpisodeList lang={lang} data={Data} sobmitItem={(item) => sobmit(item)} />
        :
        <PodcastDiscription discript={item.description} />
      }
    </View>
  );
};
export default PodcastEpisode;
