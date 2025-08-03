import React, { FC } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import FastImage from 'react-native-fast-image';
import { PodcastEpisodeListProps } from '../../PropsType/PropsType';
import Icon from 'react-native-vector-icons/AntDesign';
import HeaderCustom from '../../Navigation/HeaderCustom';
import { isTemplateExpression } from 'typescript';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';

const PodcastEpisodeList: FC<PodcastEpisodeListProps> = ({ lang, data, sobmitItem }) => {
  const { Styles } = StyleComponent();
  return (
    <View style={Styles.container}>
      <Text
        style={[
          Styles.font_bold_h3,
          Styles.halfwidth2,
          Styles.alignself,
          lang == 'fa' ? Styles.textright : Styles.textleft,
          Styles.margintop,
        ]}>
        {data?.count == undefined ? '' : data?.count} {Language.episode}
      </Text>
      <ScrollView>
        {data == undefined ?
          <ActivityIndicatorScreen Color={color.red} top={'35%'} />
          :
          data?.results?.map((el: any, index: number) => (
            <TouchableOpacity
              key={el.id}
              onPress={() => sobmitItem(el)}
              style={[
                Styles.fullcard,
                Styles.halfwidth2,
                lang == 'fa' ? Styles.rowStart : Styles.rowStartReverse,
                Styles.alignCenter,
              ]}>
              <View
                style={[
                  Styles.imageitem,
                  lang == 'fa' ? Styles.marginleft2 : Styles.marginright2,
                ]}>
                <FastImage
                  source={{ uri: el.thumbnail }}
                  style={Styles.image}
                  resizeMode={FastImage.resizeMode.stretch}
                />
              </View>
              <View
                style={[
                  { width: '60%' },
                  Styles.columnevenly,
                  lang == 'fa' ? Styles.marginleft2 : Styles.marginright2,
                  { height: 65 },
                ]}>
                <Text
                  style={[
                    Styles.font_bold_h4,
                    Styles.fullwidth,
                    lang == 'fa' ? Styles.textleft : Styles.textright,
                  ]}>
                  {el.title_original}
                </Text>
                <View style={[Styles.fullwidth, lang == 'fa' ? Styles.rowStart : Styles.rowStartReverse]}>
                  <Icon name="filter" size={26} />
                  <Text
                    style={[
                      Styles.h4,
                      lang == 'fa' ? Styles.textleft : Styles.textright,
                      { color: color.gray2 },
                    ]}>
                    episode {index + 1}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))


        }

      </ScrollView>
    </View>
  );
};
export default PodcastEpisodeList;
