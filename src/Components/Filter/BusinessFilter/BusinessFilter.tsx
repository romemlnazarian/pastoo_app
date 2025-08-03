import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { BusinessFilterLogic } from '../../../Logic/BussinesLogic/BusinessFilterLogic';
import Divider from '../../Divider/divider';
import color from '../../../Utils/Color';
import Picker from '../../Pickercomponent/Picker';
import { Language } from '../../../Utils/Language/i18n';
import CustombtnComponent from '../../BtnComponent/CustombtnComponent';
import { Rating } from 'react-native-ratings';
import ActivityIndicator from '../../../Helpers/ActivityIndicator/ActivityIndicator';
import { HeaderCustomTwo } from '../../../Navigation/HeaderCustomTwo';
import Icon from 'react-native-vector-icons/AntDesign';

const BusinessFilter = (route: any) => {
  const {
    Direction,
    lang,
    setSliderNumber,
    SliderNumber,
    onSobmit,
    cityData,
    statedata,
    dataTab,
    selectCountry,
    setcity,
    hidecity,
    setCategory,
    setRank,
    Styles,
    Cancel
  } = BusinessFilterLogic(route);

  return (
    <View style={Styles.container}>
      <ScrollView>
        <HeaderCustomTwo
          pervious={
            <Icon name="close" size={26} color={color.black} />
          }
          onClick={() => Cancel()}
          arrowright={true}
          badge={false}
          Addtext={Language.filter}
        />
        <Text
          style={[
            Styles.halfwidth2,
            Styles.h3,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
            Styles.textbold
          ]}>
          {Language.businessinfo}
        </Text>
        <Divider lineColor="transparent" marginTop={5} />
        <Text
          style={[
            Styles.halfwidth2,
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            Direction == 'left' ? Styles.textleft : Styles.textright,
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
                Styles.halfwidth2,
                Styles.h4,
                Styles.alignself,
                Styles.margintop2,
                Direction == 'left' ? Styles.textleft : Styles.textright,
              ]}>
              {Language.district}
            </Text>
            <Picker
              list={cityData}
              title={Language.district}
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

        <Divider width={'93%'} />

        <View
          style={[
            Styles.alignself,
            Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
            { width: '90%' },
          ]}>
          <Rating
            fractions={5}
            type="custom"
            ratingCount={5}
            imageSize={22}
            startingValue={0}
            ratingColor={color.blue}
            ratingBackgroundColor="#c8c7c8"
            tintColor={color.white}
            onFinishRating={(val: number) => setRank(val)}
          />

          <Text style={[Styles.h4]}>
            {lang == 'fa'
              ? ` ${Language.rate} ${Language.business}`
              : Language.rate}
          </Text>
        </View>

        <Divider width={'93%'} />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%', marginTop: '8%' }}
          onClick={() => onSobmit()}
          title={Language.filter}
        />
        <ActivityIndicator Color={color.red} top={'5%'} />
        <Divider lineColor={'transparent'} />
      </ScrollView>
    </View>
  );
};

export default BusinessFilter;
