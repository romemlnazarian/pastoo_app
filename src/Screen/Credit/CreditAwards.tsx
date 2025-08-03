import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { CreditAwardsLogic } from '../../Logic/CreditLogic/CreditAwardsLogic';
import Gift from '../../assets/SVG/gift.svg';
import CreditAwardsRender from '../../Components/RenderComponent/CreditRender/CreditAwardsRender'
import CreditDetail from './CreditDetail'
import FastImage from 'react-native-fast-image'
import { GetofferProps } from '../../PropsType/PropsType';
const CreditAwards = (props: any) => {
  const { lang, onSobmit, dataDetail, hide, sobmitCode, item } = CreditAwardsLogic(props);
  const { Styles } = StyleComponent()
  return (
    <View style={[Styles.container, Styles.margintop]}>
      <View
        style={[
          Styles.primaryBox,
          { backgroundColor: color.opacityblue, height: 120 },
        ]}>
        <FastImage
          source={require('../../assets/image/giftback.png')}
          style={[
            lang == 'fa' ? { left: 0 } : { right: 0 },
            { position: 'absolute', bottom: 0 },
          ]}
        />
        <View
          style={[
            lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
            Styles.margintop,
          ]}>
          <Text
            style={[
              Styles.h4,
              lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
              { color: color.blueback },
            ]}>
            شرکت در قرعه کشی پستو
          </Text>
          <View
            style={[
              Styles.circlarrow,
              Styles.justycenter,
              { backgroundColor: color.blue },
            ]}>
            <Gift />
          </View>
        </View>
        <Text
          style={[
            Styles.h4,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
            Styles.margintop2,
            { color: color.blueback },
          ]}>
          برای شرکت در قرعه کشی پستو و برنده شدن آیفون 13 کافیست تا 250 امتیاز
          تا 28 اسفند جمع کرده باشید
        </Text>
      </View>
      <Divider lineColor='transparent' marginTop={2} />
      <FlatList
        data={item}
        renderItem={({ item }) => (
          <CreditAwardsRender lang={lang} item={item} onClick={(data: GetofferProps) => onSobmit(item)} />
        )}
        keyExtractor={item => item?.id.toString()}
      />

      {hide == true &&
        <CreditDetail item={dataDetail} lang={lang} SobmitCode={(e) => sobmitCode(e)} />
      }
    </View>
  );
};

export default CreditAwards;
