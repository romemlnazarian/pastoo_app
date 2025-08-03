import React from 'react';
import { View, TouchableOpacity, Text, FlatList } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import { FavoritesListLogic } from '../../Logic/FavoritesLogic/FavoritesListLogic';
import { Language } from '../../Utils/Language/i18n';
import FavoritesFindjob from './FavoritesFindjob';
import FavoritesBusiness from './FavoritesBusiness';
import FavoritesMarket from './FavoritesMarket';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import Notfound from '../../assets/SVG/notfound.svg';

// TODO: this screen must check and review code 
// localizatian an copmonent not good 

const FavoritesList = () => {
  const {
    Direction,
    lang,
    changepagebtn,
    changepage,
    Sobmitjob,
    Sobmitbusiness,
    databusiness,
    datajob,
    datamarket,
    Sobmitmarket
  } = FavoritesListLogic();
  const { Styles, Height } = StyleComponent();

  return (
    <View style={Styles.container}>
      <View
        style={[
          Direction == 'left' ? Styles.rowtotalaroundrevers : Styles.rowtotalaround,
          Styles.tabBox,
          Styles.alignCenter,
          Styles.fullwidth,
          { borderBottomColor: color.gray },
        ]}>
        <TouchableOpacity
          onPress={() => changepagebtn('job')}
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
          onPress={() => changepagebtn('company')}
          style={[
            Styles.justycenter,

            {
              width: '30%',
              height: 50,
              borderBottomWidth: changepage == 'company' ? 2 : 0,
              borderBottomColor:
                changepage == 'company' ? color.purple : color.gray2,
            },
          ]}>
          <Text
            style={[
              Styles.font_bold_h4,
              { color: changepage == 'company' ? color.purple : color.gray2 },
            ]}>
            {Language.business}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => changepagebtn('market')}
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
      {changepage == 'job' ? (
        datajob == undefined ? (
          <ActivityIndicatorScreen Color="red" top={Height / 4} />
        ) : datajob.length == 0 ? (
          <View style={[Styles.justycenter, { height: Height / 1.5 }]}>
            <Notfound />
          </View>
        ) : (
          <FlatList
            data={datajob}
            renderItem={({ item }) => (
              <FavoritesFindjob
                item={item}
                lang={lang}
                Sobmit={item => Sobmitjob(item)}
              />
            )}
            keyExtractor={item => item.id}
          />
        )
      )
        : changepage == 'company' ?
          databusiness == undefined ? (
            <ActivityIndicatorScreen Color="red" top={Height / 4} />
          ) : databusiness.length == 0 ? (
            <View style={[Styles.justycenter, { height: Height / 1.5 }]}>
              <Notfound />
            </View>
          ) : (
            <FlatList
              data={databusiness}
              renderItem={({ item }) => (
                <FavoritesBusiness
                  item={item}
                  lang={lang}
                  onclick={item => Sobmitbusiness(item)}
                />
              )}
              keyExtractor={item => item.business.id}
            />
          )
          :
          datamarket == undefined ? (
            <ActivityIndicatorScreen Color="red" top={Height / 4} />
          ) : datamarket.length == 0 ? (
            <View style={[Styles.justycenter, { height: Height / 1.5 }]}>
              <Notfound />
            </View>
          ) : (
            <FlatList
              data={datamarket}
              renderItem={({ item }) => (
                <FavoritesMarket
                  item={item}
                  lang={lang}
                  onclick={item => Sobmitmarket(item)}
                />
              )}
              keyExtractor={item => item.id}
            />
          )
      }
    </View>
  );
};

export default FavoritesList;
