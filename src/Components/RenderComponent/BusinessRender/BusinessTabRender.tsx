import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity, } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { businessTabProps } from '../../../PropsType/PropsType';


export interface obj {
  item: businessTabProps;
  changecolorid: number;
  onclick(id: number, name: string): void;
}

const HomePageDetailRender: FC<obj> = ({ item, changecolorid, onclick }) => {
  const { Styles } = StyleComponent()
  return useMemo(() => {
    return (
      <TouchableOpacity
        style={[
          Styles.horizontalTabCard,
          {
            backgroundColor:
              changecolorid == item.id ? color.purple : color.white,
          },
        ]}
        onPress={() => onclick(item.id, item.name)}>
        <Text
          style={[
            Styles.h5,
            { color: changecolorid == item.id ? color.white : color.gray2 },
          ]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  }, [changecolorid, item]);
};
export default HomePageDetailRender;
