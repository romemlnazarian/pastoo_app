import React from 'react';
import { View, FlatList } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import { CreditAwardsLogic } from '../../Logic/CreditLogic/CreditAwardsLogic';
import CreditReceiveRender from '../../Components/RenderComponent/CreditRender/CreditReceiveRender'
import { GetofferProps } from '../../PropsType/PropsType';

const CreditReceive = (props: any) => {
  const { lang, onSobmit, item } = CreditAwardsLogic(props);
  const { Styles } = StyleComponent()

  return (
    <View style={[Styles.container, Styles.margintop]}>
      <FlatList
        data={item}
        renderItem={({ item }) => (
          <CreditReceiveRender lang={lang} item={item} onClick={(data: GetofferProps) => onSobmit(item)} />
        )}
        keyExtractor={item => item?.id.toString()}
      />
    </View>
  );
};

export default CreditReceive;
