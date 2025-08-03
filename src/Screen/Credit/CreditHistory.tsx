import React from 'react';
import { View, FlatList, Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { CreditHistoryLogic } from '../../Logic/CreditLogic/CreditHistoryLogic';
import CreditHistoryRender from '../../Components/RenderComponent/CreditRender/CreditHistoryRender';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import color from '../../Utils/Color';
import Notfound from '../../assets/SVG/notfound.svg';

const CreditReceive = () => {
  const { lang, item } = CreditHistoryLogic();
  const { Styles, Height } = StyleComponent();
  return (
    <View style={[Styles.container, Styles.margintop]}>
      {item == undefined ? (
        <ActivityIndicatorScreen Color={color.red} top={'50%'} />
      ) : item.length == 0 ? (
        <View
          style={[
            Styles.halfwidth2,
            Styles.alignself,
            Styles.justycenter,
            { height: Height / 2 },
          ]}>
          <Notfound />
        </View>
      ) : (
        <FlatList
          data={item}
          renderItem={({ item }) => (
            <CreditHistoryRender lang={lang} item={item} />
          )}
          keyExtractor={item => item?.id.toString()}
        />
      )}
    </View>
  );
};

export default CreditReceive;
