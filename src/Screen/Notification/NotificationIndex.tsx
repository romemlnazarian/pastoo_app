import React from 'react';
import { View, FlatList } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { NotificationLogic } from '../../Logic/NotificationLogic/NotificationLogic';
import NotificationRender from '../../Components/RenderComponent/NotificationRender/NotificationRender';
// import { noti } from '../../FakeData/fakeData';
import { NotificationIndexProps } from '../../Components/RenderComponent/NotificationRender/NotificationIndexProps';
import Notfound from '../../assets/SVG/notfound.svg';
import Divider from '../../Components/Divider/divider';
import Color from '../../Utils/Color';

const NotificationIndex = () => {
  const { lang, data, sobmit, sobmitdelete } = NotificationLogic();
  const { Styles, Height } = StyleComponent();

  return (
    <View style={[Styles.container]}>
      <View
        style={[Styles.fullwidth, { height: 1, backgroundColor: Color.default }]}
      />
      {data.length == 0 ? (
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
          data={data}
          renderItem={({ item }) => (
            <NotificationRender
              item={item}
              lang={lang}
              onclick={(val: NotificationIndexProps) => sobmit(val)}
              ondelete={(val: NotificationIndexProps) => sobmitdelete(val)}
            />
          )}
        />
      )}
    </View>
  );
};

export default NotificationIndex;
