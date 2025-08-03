import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { HomeObj } from '../../../PropsType/PropsType';
export interface obj {
  item: HomeObj;
}

const HomePageDetailRender: FC<obj> = ({ item }) => {
  const { Styles } = StyleComponent()

  return useMemo(() => {
    return (
      <TouchableOpacity onPress={item.route} style={[Styles.horizontalCard, { height: 80 }]}>
        {item.img}
        {/* <Image source={item.img} style={{width: 35, height: 35}} /> */}
        <Text style={[Styles.h5, Styles.margintop2, { textAlign: 'center' }]}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  }, [item])

}
export default HomePageDetailRender;
