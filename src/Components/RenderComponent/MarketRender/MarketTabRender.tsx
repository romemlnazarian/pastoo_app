import React, { FC, useMemo } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import { marketTabRrenderProps } from '../../../PropsType/PropsType';

const MarketTabRender: FC<marketTabRrenderProps> = ({
  item,
  changecolorid,
  onclick,
}) => {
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
        onPress={() => onclick(item)}>
        <Text
          style={[
            Styles.h5,
            { color: changecolorid == item.id ? color.white : color.gray2 },
          ]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  }, [item, changecolorid]);
};
export default MarketTabRender;
