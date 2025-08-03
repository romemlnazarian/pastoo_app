import React, { useMemo } from 'react';
import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import color from '../../Utils/Color';
import Icon from 'react-native-vector-icons/AntDesign';
import Divider from '../../Components/Divider/divider';
import { MarketIndexLogic } from '../../Logic/MarketLogic/MarketIndexLogic';
import MarketTabRender from '../../Components/RenderComponent/MarketRender/MarketTabRender';
import { Language } from '../../Utils/Language/i18n';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Bag from 'react-native-vector-icons/FontAwesome';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';
import MarketRender from '../../Components/RenderComponent/MarketRender/MarketRender';
import { MarketplaceElasticProps, marketTabProps } from '../../PropsType/PropsType';
import Notfound from '../../assets/SVG/notfound.svg';
import WrappedComponent from '../../HOC/Container'


const MarketIndex = (route: any) => {
  const {
    Direction,
    lang,
    sobmitTab,
    id,
    onSobmit,
    Sobmit,
    dataTab,
    datamarket,
    datafilter,
    hide,
    inputbtn,
    cleanbtn,
    text,
    withinput,
    Styles,
    Height,
    KeboardDismis
  } = MarketIndexLogic(route);

  const memo = useMemo(() => {
    return {
      input: (
        <TextInputComponent
          inputStyle={{ textAlign: Direction == 'left' ? 'left' : 'right' }}
          line={12}
          placehold={Language.search}
          containerStyle={{
            width: '95%',
            borderRadius: 20,
            backgroundColor: color.gray
          }}
          sobmitText={(val: string) => inputbtn(val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          totalcontainer={{ width: withinput }}
          leftIcon={<Icon name={'search1'} size={25} color={color.gray2} />}

        />
      ),

      btn: (
        <CustombtnComponent
          titleStyle={{ fontSize: 12 }}
          btnstyle={[Styles.freeadbtn]}
          onClick={() => onSobmit()}
          title={Language.free_ad}
        />
      ),
    };
  }, [text, withinput]);

  return (
    <View style={Styles.container} onStartShouldSetResponder={KeboardDismis}>
      <View
        style={[
          Styles.fullwidth,
          Styles.alignself,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
        ]}>
        {hide == true && (
          <TouchableOpacity style={{ width: '15%' }} onPress={() => cleanbtn()}>
            <Text style={[Styles.h4, { color: color.gray2 }]}>
              {Language.clean}
            </Text>
          </TouchableOpacity>
        )}
        {memo.input}
      </View>
      <View style={{ height: 50 }}>
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[Styles.rowaround]}
          inverted={Direction == 'left' ? false : true}
          data={dataTab}
          onScrollToIndexFailed={() => { }}
          renderItem={({ item }) => (
            <MarketTabRender
              item={item}
              onclick={(e: marketTabProps) => sobmitTab(e)}
              changecolorid={id}
            />
          )}
          keyExtractor={item => item?.id?.toString()}
        />
      </View>
      {datamarket === undefined ? (
        <ActivityIndicator Color={color.red} top={Height / 4} />
      ) : datamarket === null ? (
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
          data={datafilter !== undefined ? datafilter : datamarket}
          onScrollToIndexFailed={() => { }}
          renderItem={({ item }) => (
            <MarketRender
              Direction={Direction}
              item={item}
              lang={lang}
              onclick={(item: MarketplaceElasticProps) => Sobmit(item)}
            />
          )}
          keyExtractor={item => item._source.id.S}
        />
      )}

      <View
        style={[
          Styles.viewaddbtn,
          Direction == 'left' ? Styles.justyend : Styles.justystart,
          Styles.alignself,
        ]}>
        <CustombtnComponent
          titleStyle={{ fontSize: 12, color: color.white }}
          btnstyle={Styles.freeadbtn}
          onClick={() => onSobmit()}
          title={Language.free_ad}
          icon={
            <Bag
              name="briefcase"
              size={16}
              color={color.white}
              style={{ marginHorizontal: 5 }}
            />
          }
        />
      </View>
      <Divider lineColor="transparent" />
    </View>
  );
};

export default WrappedComponent(MarketIndex);
