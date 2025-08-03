import React, { useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import { PodcastIndexLogic } from '../../Logic/PodcastLogic/PodcastIndexLogic';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import PodCastRender from '../../Components/RenderComponent/PodCastRender/PodCastRender';
import PodCastListRender from '../../Components/RenderComponent/PodCastRender/PodCastListRender';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { ResoumeListLogic } from '../../Logic/ResoumeLogic/ResoumeListLogic';

const PodcastIndex = (route: any) => {
  const {
    lang,
    sobmitTab,
    Data,
    refreshpodcastlist,
    active,
    setText,
    bestpodcast,
    withinput,
    hide,
    searchbtn,
    inputbtn,
    text,
    KeboardDismis,
    b,
    scroll,
    refreshin,
    doaction,
    setdo_action,
    ScrollToTop,
    Data2,
  } = PodcastIndexLogic(route);
  const { Styles } = StyleComponent();
  console.log('Podcast Index in line 44 Data2 >>> ', Data2);
  // console.log('romelbbbbbb===>>>',b)
  const flatListRef: any = React.useRef();

  const memo = useMemo(() => {
    return {
      input: (
        <TextInputComponent
          inputStyle={{ textAlign: lang == 'fa' ? 'right' : 'left' }}
          line={12}
          placehold={Language.search}
          containerStyle={{
            width: '95%',
            borderRadius: 20,
            backgroundColor: color.searchTextInputBackground,
            textAlignVertical: 'center',
          }}
          sobmitText={(val: string) => inputbtn(val)}
          maxlength={250}
          lineheight={false}
          keyboard="default"
          totalcontainer={{ width: withinput }}
          defaultval={text}
        />
      ),
    };
  }, [withinput, text]);

  let row: number = 0;
  let last_row: number = 0;
  let row_count: number = 8;
  const romel = async (e) => {
    console.log(e.nativeEvent.contentOffset);
    // if((e.nativeEvent.contentOffset.y/185) > page)
    // {
    row = parseInt(e.nativeEvent.contentOffset.y / 185);
    if (last_row + row_count <= row) {
      last_row = row;
      if (doaction == false) {
        setdo_action(true)
        await refreshpodcastlist();
        return
      }
    }
    // if (last_row + row_count > row) {
    //   last_row = row;
    //   console.warn('khodeti');
    // }
    //  refreshpodcastlist;
    // console.warn(row);
    console.log('row>>', row);
    console.log('last_row>>', last_row);
    console.log('last_count>>', row_count);
    // }
  };

  return (
    <View style={Styles.container} onStartShouldSetResponder={KeboardDismis}>
      <View
        style={[
          Styles.fullwidth,
          Styles.alignself,
          lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          Styles.margintop,
        ]}>
        {hide == true && (
          <TouchableOpacity style={{ width: '15%' }} onPress={() => searchbtn()}>
            <Text style={[Styles.font_bold_h4, { color: color.blue }]}>
              {Language.search}
            </Text>
          </TouchableOpacity>
        )}
        {memo.input}
      </View>
      <View
        style={[
          Styles.halfwidth,
          Styles.alignself,
          lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          Styles.margintop2,
        ]}>
        <Text style={[Styles.h4, { color: color.purple }]}>مشاهده همه</Text>
        <Text style={[Styles.h4]}>محبوب ترین ها</Text>
      </View>

      <View>
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[Styles.rowaround]}
          inverted={lang == 'fa' ? true : false}
          data={bestpodcast}
          renderItem={({ item }) => (
            <PodCastRender
              item={item}
              lang={lang}
              onclick={val => sobmitTab(val)}
            />
          )}
          keyExtractor={item => item.id}
        />
      </View>
      <View style={[Styles.halfwidth, Styles.alignself]}>
        <Text style={[Styles.h4]}>لیست پادکست ها</Text>
      </View>
      <ActivityIndicatorScreen Color={color.red} top={'35%'} />
      <FlatList
        data={Data}
        numColumns={2}
        initialScrollIndex={scroll}
        renderItem={({ item, index }) => (
          <PodCastListRender
            item={item}
            lang={lang}
            onclick={val => sobmitTab(val)}
          />
        )}
        onEndReached={refreshpodcastlist}
        onEndReachedThreshold={0.5}
        refreshing={refreshin}
        keyExtractor={item => item.id}
      // scrollsToTop={ScrollToTop()}
      // onScroll={e => romel(e)}
      />

      <ActivityIndicator size={'large'} color={color.red} animating={active} />
    </View>
  );
};
export default PodcastIndex;
