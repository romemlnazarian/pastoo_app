import React, { useMemo, } from 'react';
import { View, FlatList, Text, TouchableOpacity, } from 'react-native';
import color from '../../Utils/Color';
import Icon from 'react-native-vector-icons/AntDesign';
import Divider from '../../Components/Divider/divider';
import { BussinesLogic } from '../../Logic/BussinesLogic/BussinesLogic';
import BusinessTabRender from '../../Components/RenderComponent/BusinessRender/BusinessTabRender';
import BusinessRender from '../../Components/RenderComponent/BusinessRender/BusinessRender';
import { Language } from '../../Utils/Language/i18n';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import { BusinessElasticProps } from '../../PropsType/PropsType';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Business from 'react-native-vector-icons/FontAwesome5';
import Notfound from '../../assets/SVG/notfound.svg';
import WrappedComponent from '../../HOC/Container';
import { HeaderCustomTwo } from '../../Navigation/HeaderCustomTwo';

const BusinessIndex = (route: any) => {
  const {
    Direction,
    lang,
    sobmitTab,
    id,
    Sobmit,
    dataTab,
    databusiness,
    businessModalbtn,
    text,
    hide,
    inputbtn,
    withinput,
    cleanbtn,
    datafilter,
    Styles,
    Height,
    KeboardDismis,
    Filter,
  } = BussinesLogic(route);
  console.log("BusinessIndex in line 39 databusiness >> ", databusiness);
  const memoinput = useMemo(() => {
    return (
      <TextInputComponent
        inputStyle={{ textAlign: Direction }}
        line={12}
        placehold={Language.search}
        containerStyle={{
          borderRadius: 20,
          backgroundColor:
            color.searchTextInputBackground,
        }}
        sobmitText={(val: string) => inputbtn(val)}
        maxlength={50}
        lineheight={false}
        keyboard="default"
        defaultval={text}
        totalcontainer={{ width: withinput }}
      />
    );
  }, [text, withinput]);
  const header = useMemo(() => {
    return (
      <HeaderCustomTwo
        pervious={
          <Icon
            name="filter"
            size={26}
            color={color.black}
          />
        }
        onClick={Filter}
        arrowright={true}
        badge={false}
        Addtext={Language.business}
      />
    );
  }, []);
  return (
    <View style={Styles.container} onStartShouldSetResponder={KeboardDismis}>
      {header}
      <View
        style={[
          Styles.fullwidth,
          Styles.alignself,
          Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
          Styles.margintop2,
        ]}>
        {hide == true && (
          <TouchableOpacity style={{ width: '15%' }} onPress={() => cleanbtn()}>
            <Text style={[Styles.h4, { color: color.gray2 }]}>
              {Language.clean}
            </Text>
          </TouchableOpacity>
        )}
        {memoinput}
      </View>
      <View style={{ height: 50 }}>
        <FlatList
          horizontal={true}
          inverted={Direction == 'left' ? false : true}
          showsHorizontalScrollIndicator={false}
          data={dataTab}
          onScrollToIndexFailed={() => { }}
          renderItem={({ item }) => (
            <BusinessTabRender
              item={item}
              onclick={(id: number, name: string) => sobmitTab(id, name)}
              changecolorid={id}
            />
          )}
          keyExtractor={item => item._source?.id.S}
        />
      </View>
      {databusiness === undefined ? (
        <ActivityIndicatorScreen Color={color.red} top={Height / 4} />
      ) : databusiness === null ? (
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
          data={datafilter !== undefined ? datafilter : databusiness}
          renderItem={({ item }) => (
            <BusinessRender
              Direction={Direction}
              item={item}
              lang={lang}
              onclick={(item: BusinessElasticProps) => Sobmit(item)}
            />
          )}
          onScrollToIndexFailed={() => { }}
          keyExtractor={item => item._source.id?.S}
        />
      )}
      <View
        style={[
          Styles.viewaddbtn,
          Direction == 'left' ? Styles.justyend : Styles.justystart,
          Styles.alignself,
        ]}>
        <CustombtnComponent
          titleStyle={{ fontSize: 12, color: color.white, marginTop: '2%' }}
          btnstyle={Styles.freeadbtn}
          onClick={() => businessModalbtn()}
          title={Language.createBusiness}
          icon={
            <Business
              name="map-marked-alt"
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

export default WrappedComponent(BusinessIndex);
