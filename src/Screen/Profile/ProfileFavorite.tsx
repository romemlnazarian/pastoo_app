import React from 'react';
import { View, ScrollView } from 'react-native';
import { StyleComponent, Height } from '../../Utils/Styles';
import { Language } from '../../Utils/Language/i18n';
import color from '../../Utils/Color';
import { ProfilefavoriteLogic } from '../../Logic/ProfileLogic/ProfilefavoriteLogic';
import Divider from '../../Components/Divider/divider';
import FavoritePageRender from '../../Components/RenderComponent/FavoritePageRender/FavoritePageRender';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { favoritesProps } from '../../PropsType/PropsType';

const ProfileFavorite = (UserProfileProps: any) => {
  const {
    lang,
    SobmitItem,
    data,
    sobmitbtn,
    dataid,
    faveData,
    checkData,
    hide,
    getfavorite,

  } = ProfilefavoriteLogic(UserProfileProps);
  const { Styles } = StyleComponent()
  return (
    <View style={[Styles.container, Styles.alignCenter]}>
      <View
        style={[Styles.semiwidth, Styles.justycenter, { height: Height * 0.6 }]}>
        {checkData === 'false' ? (
          <ActivityIndicatorScreen Color={color.red} />
        ) : (
          <ScrollView
            contentContainerStyle={[
              Styles.rowtotal,
              {
                flexWrap: 'wrap',
              },
            ]}>
            {faveData.map(el => {
              return (
                <FavoritePageRender
                  key={el.id}
                  item={el}
                  onClick={(item: favoritesProps) => SobmitItem(item)}
                  dataid={dataid}
                  lang={lang}
                />
              );
            })}
          </ScrollView>
        )}
      </View>
      <Divider lineColor="transparent" />
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white, marginTop: '2%' }}
        btnstyle={{ width: '90%', marginTop: '2%' }}
        onClick={() => sobmitbtn()}
        title={Language.confirm}
        lenghtitem={data.length}
        active={true}
      />
      {hide && <ActivityIndicatorScreen Color={color.red} top={'5%'} />}
    </View>
  );
};

export default ProfileFavorite;
