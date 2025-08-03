import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MarketFilterLogic } from '../../../Logic/MarketLogic/MarketFilterLogic';
import Divider from '../../Divider/divider';
import color from '../../../Utils/Color';
import { Switch } from 'react-native-switch';
import Picker from '../../Pickercomponent/Picker';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
import Slider from '@react-native-community/slider';
import ActivityIndicator from '../../../Helpers/ActivityIndicator/ActivityIndicator';

const MarketFilter = () => {
  const {
    lang,
    setSliderNumber,
    SliderNumber,
    onSobmit,
    statedata,
    selectCountry,
    setcity,
    cityData,
    hidecity,
    setprice,
    setval,
    val,
    Styles,
    price,
  } = MarketFilterLogic();
  console.warn(price)
  return (
    <View style={Styles.container}>
      <ScrollView>
        {val === false && (
          <View>
            <Divider width={'93%'} />
            <Text
              style={[
                Styles.font_bold_h4,
                Styles.marginbottom,
                Styles.alignself,
                lang === 'fa' ? Styles.textright : Styles.textleft,
                { width: '93%' },
              ]}>
              {Language.price_range}
            </Text>
            <View style={[Styles.alignself, { width: '93%' }]}>
              <Slider
                thumbTintColor={color.blue}
                minimumTrackTintColor={color.blue}
                style={{ width: '100%', height: 15 }}
                minimumValue={0}
                maximumValue={300000}
                onValueChange={(value: number) => setprice(Math.floor(value))}
              />
            </View>
            <View
              style={[
                Styles.alignself,
                Styles.rowtotal,
                Styles.margintop,
                { width: '90%' },
              ]}>
              <Text style={[Styles.h4]}>{price} $</Text>
              <Text style={[Styles.h4]}>300/000 $</Text>
            </View>
          </View>
        )}

        <Divider width={'93%'} />
        <View
          style={[
            Styles.semiwidth,
            Styles.alignself,
            lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
            { height: 50 },
          ]}>
          <Switch
            value={val}
            onValueChange={val => setval(val)}
            activeText={'On'}
            inActiveText={'Off'}
            circleSize={18}
            barHeight={23}
            circleBorderWidth={0}
            backgroundActive={color.blue}
            backgroundInactive={color.lightgray3}
            circleActiveColor={color.white}
            circleInActiveColor={color.white}
            switchLeftPx={5}
            switchRightPx={5}
            switchWidthMultiplier={3.2}
          />
          <Text style={[Styles.font_bold_h4]}>نمایش آگهی رایگان</Text>
        </View>
        <Divider width={'93%'} />
        <Text
          style={[
            Styles.font_bold_h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.marginbottom2,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            { width: '93%' },
          ]}>
          {Language.add_location}
        </Text>
        <Text
          style={[
            Styles.h5,
            Styles.alignself,
            Styles.margintop2,
            lang === 'fa' ? Styles.textright : Styles.textleft,
            { width: '90%' },
          ]}>
          {Language.state}
        </Text>
        <Picker
          list={statedata}
          title={Language.state}
          width="100%"
          onClose={(e: any) => selectCountry(e.name)}
          value={'state'}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        {hidecity == true && (
          <View>
            <Text
              style={[
                Styles.h4,
                Styles.alignself,
                Styles.margintop2,
                lang === 'fa' ? Styles.textright : Styles.textleft,
                { width: '90%' },
              ]}>
              {Language.citics}
            </Text>
            <Picker
              list={cityData}
              title={Language.citics}
              width="100%"
              onClose={(e: any) => setcity(e.name)}
              value={'state'}
              showdefaultOption={true}
              select={Language.select}
              titlecolor={color.black}
              coloricon={color.darkGray}
              containerStyle={Styles.pickcard}
              icon={'arrow-drop-down'}
            />
          </View>
        )}
        {/* <Divider width={'93%'} />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Styles.marginbottom,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            {width: '93%'},
          ]}>
          فاصله ی مکانی تا شما
        </Text> */}
        {/* <View style={[Styles.alignself, {width: '93%'}]}>
          <Slider
            thumbTintColor={color.blue}
            minimumTrackTintColor={color.blue}
            style={{width: '100%', height: 15}}
            minimumValue={0}
            maximumValue={100}
            onValueChange={(value: number) =>
              setSliderNumber(Math.floor(value))
            }
          />
        </View> */}
        {/* <View style={[Styles.alignself, Styles.rowtotal,Styles.margintop, {width: '90%'}]}>
          <Text style={[Styles.h4]}>
            {SliderNumber} {Language.km}
          </Text>
          <Text style={[Styles.h4]}>100 {Language.km}</Text>
        </View> */}
        <Divider width={'93%'} />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%', marginTop: '8%' }}
          onClick={() => onSobmit()}
          title={Language.filter}
        />
        <ActivityIndicator Color={color.red} />
      </ScrollView>
    </View>
  );
};

export default MarketFilter;
