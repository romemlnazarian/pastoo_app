import React from 'react';
import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Text,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { MovieDetailLogic } from '../../Logic/MovieLogic/MovieDetailLogic';
import Showplay from 'react-native-vector-icons/AntDesign';
import MovieDetailRender from '../../Components/RenderComponent/MovieRender/MovieDetailRender';
import { MovieListRenderProps } from '../../Components/RenderComponent/MovieRender/MovieListRenderProps';

const MovieDetail = (route: any) => {
  const { lang, sobmit, detailitem, play } = MovieDetailLogic(route);
  const { Styles } = StyleComponent()

  return (
    <View style={[Styles.container]}>
      <ScrollView>
        <View style={[Styles.videobox, Styles.justycenter]}>
          <Image
            source={detailitem.bgimage}
            style={[Styles.image, Styles.justycenter]}
            resizeMode="stretch"
          />
          <TouchableOpacity
            onPress={() => play(detailitem.videosource)}
            style={{ position: 'absolute', zIndex: 5 }}>
            <Showplay name="playcircleo" color={color.white} size={40} />
          </TouchableOpacity>
        </View>
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            Styles.margintop,
            { textAlign: lang == 'fa' ? 'right' : 'left' },
          ]}>
          {detailitem.title}
        </Text>
        <View
          style={[
            Styles.halfwidth,
            lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
            Styles.alignself,
            Styles.margintop2,
          ]}>
          <Text style={[Styles.h4, { color: color.gray2 }]}>224k views</Text>
          <Text style={[Styles.h4, { color: color.gray2 }]}>
            {detailitem.category}
          </Text>
        </View>
        <Divider width={'90%'} />
        <View style={[Styles.halfwidth, Styles.alignself, Styles.margintop2]}>
          <Text
            style={[Styles.h4, { textAlign: lang == 'fa' ? 'right' : 'left' }]}>
            توضیحات
          </Text>
          <Text
            style={[
              Styles.h4,
              {
                color: color.darkGray2,
                textAlign: lang == 'fa' ? 'right' : 'left',
              },
            ]}>
            {detailitem.discription}
          </Text>
        </View>
        <Text
          style={[
            Styles.h4,
            Styles.halfwidth,
            Styles.alignself,
            Styles.margintop,
            { textAlign: lang == 'fa' ? 'right' : 'left' },
          ]}>
          ویدیو های مشابه
        </Text>

        {/* <FlatList
          // showsVerticalScrollIndicator={false}
          data={MovietData}
          renderItem={({item}) => (
            <MovieDetailRender
              item={item}
              lang={lang}
              onclick={(item: MovieListRenderProps) => sobmit(item)}
            />
          )}
          keyExtractor={item => item.id}
        /> */}
      </ScrollView>
    </View>
  );
};

export default MovieDetail;
