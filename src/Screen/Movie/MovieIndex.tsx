import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, FlatList } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { Language } from '../../Utils/Language/i18n';
import { MovieIndexLogic } from '../../Logic/MovieLogic/MovieIndexLogic';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Icon from 'react-native-vector-icons/AntDesign';
import MovieListRender from '../../Components/RenderComponent/MovieRender/MovieListRender';
import Slider from '../../Components/SlidetComponent/Slider'
const MovieIndex = () => {
  const { lang, sobmitTab, KeboardDismis } = MovieIndexLogic();
  const { Styles } = StyleComponent()

  const images = [
    require('../../assets/image/gasht.png'),
    require('../../assets/image/neysanabi.png'),
    require('../../assets/image/wicher.png'),
    require('../../assets/image/walkingdead.png'),
  ];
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
            marginTop: '5%'
          }}
          // sobmitText={(val: string) => setPhone(val)}
          maxlength={250}
          lineheight={false}
          keyboard="numeric"
          icon={<Icon name="search1" size={22} color={color.gray2} />}
        />
      ),

      btn: (
        <CustombtnComponent
          titleStyle={{ fontSize: 12 }}
          btnstyle={[Styles.fullwidth]}
          onClick={() => console.log()}
          title={Language.free_ad}
        />
      ),
    };
  }, []);

  return (
    <View style={Styles.container} onAccessibilityAction={KeboardDismis}>

      {memo.input}
      <Slider images={images} auto={true} />
      <View style={[Styles.halfwidth, Styles.alignself, Styles.margintop]}>
        <Text style={[Styles.h4,]}>{Language.movie}</Text>
      </View>
      {/* <FlatList
          data={MovietData}
          renderItem={({item}) => (
            <MovieListRender
              item={item}
              lang={lang}
              onclick={val => sobmitTab(val)}
            />
          )}
          keyExtractor={item => item.id}
        /> */}

    </View>
  );
};
export default MovieIndex;
