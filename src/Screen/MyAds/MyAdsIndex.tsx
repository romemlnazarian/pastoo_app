import React from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { MyAdsLogic } from '../../Logic/MyAdsLogic/MyAdsLogic';
import MyAdsRender from '../../Components/RenderComponent/MyAdsRender/MyAdsRender';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import Notfound from '../../assets/SVG/notfound.svg';
import color from '../../Utils/Color';
import WrappedComponent from '../../HOC/Container';
import { Language } from '../../Utils/Language/i18n';
import MyAdsBusinessRender from '../../Components/RenderComponent/MyAdsRender/MyAdsBuisnessRender';
import MyAdsJobRender from '../../Components/RenderComponent/MyAdsRender/MyAdsJobRender';
const MyAdsIndex = (route: any) => {
  const {
    lang,
    Sobmit,
    data,
    changepage,
    business,
    job,
    market,
    changeadspagebtn,
    Sobmitbusiness,
    Sobmitjob
  } = MyAdsLogic(route);
  const { Styles, Height } = StyleComponent();
  return (
    <View style={Styles.container}>
      <View
        style={[
          lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
          Styles.tabBox,
          Styles.alignCenter,
          Styles.fullwidth,
          { borderBottomColor: color.gray },
        ]}>
        <TouchableOpacity
          onPress={() => changeadspagebtn('job')}
          style={[
            Styles.justycenter,
            {
              height: 50,
              width: '30%',
              borderBottomWidth: changepage == 'job' ? 2 : 0,
              borderBottomColor:
                changepage == 'job' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'job' ? color.purple : color.gray2 },
            ]}>
            {Language.findjob}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeadspagebtn('business')}
          style={[
            Styles.justycenter,

            {
              width: '30%',
              height: 50,
              borderBottomWidth: changepage == 'business' ? 2 : 0,
              borderBottomColor:
                changepage == 'business' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'business' ? color.purple : color.gray2 },
            ]}>
            {Language.business}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changeadspagebtn('market')}
          style={[
            Styles.justycenter,

            {
              width: '30%',
              height: 50,
              borderBottomWidth: changepage == 'market' ? 2 : 0,
              borderBottomColor:
                changepage == 'market' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'market' ? color.purple : color.gray2 },
            ]}>
            {Language.market}
          </Text>
        </TouchableOpacity>
      </View>
      {changepage == 'business' ? (
        business == undefined ? (
          <ActivityIndicatorScreen Color="red" top={Height / 4} />
        ) : !business.length? (
          <View style={[Styles.justycenter, {height: Height / 1.5}]}>
            <Notfound />
          </View>
        ) : (
          <FlatList
            data={business}
            renderItem={({ item }) => (
              <MyAdsBusinessRender
                item={item}
                lang={lang}
                onclick={item => Sobmitbusiness(item)}
              />
            )}
            keyExtractor={item => item.id}
          />
        )
      ) : changepage == 'market' ? (
        market == undefined ? (
          <ActivityIndicatorScreen Color="red" top={Height / 4} />
        ) : !market.length ? (
          <View style={[Styles.justycenter, {height: Height / 1.5}]}>

            <Notfound />
          </View>
        ) : (
          <FlatList
           data={market}
          renderItem={({item}) => (
            <MyAdsRender
              item={item}
              lang={lang}
              onclick={(item) => Sobmit(item)}
            />
          )}
          keyExtractor={item => item.id}
        /> 
        )
      ) : job == undefined ? (
        <ActivityIndicatorScreen Color="red" top={Height / 4} />
      ) : job.length == 0 ? (
        <View style={[Styles.justycenter, {height: Height / 1.5}]}>
          <Notfound />
        </View>
      ) : (
        <FlatList
          data={job}
          renderItem={({ item }) => (
            <MyAdsJobRender
              item={item}
              lang={lang}
              onclick={item => Sobmitjob(item)}
            />
          )}
          keyExtractor={item => item.id}
        />
      )}
      {/* {data === undefined ? (
        <ActivityIndicatorScreen Color={color.red} top={Height / 4} />
      ) : data.length == 0 ? (
        <View
          style={[
            Styles.halfwidth2,
            Styles.alignself,
            Styles.justycenter,
            {height: Height / 2},
          ]}>
          <Notfound />
        </View>
      ) : (
              <FlatList
           data={data}
          renderItem={({item}) => (
            <MyAdsRender
              item={item}
              lang={lang}
              onclick={(item) => Sobmit(item)}
            />
          )}
          keyExtractor={item => item.id}
        /> 
      )} */}
    </View>
  );
};

export default WrappedComponent(MyAdsIndex);
