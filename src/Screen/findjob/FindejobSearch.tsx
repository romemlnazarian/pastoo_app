import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { FindejobSearchLogic } from '../../Logic/FindjobLogic/FindejobSearchLogic';
import { Language } from '../../Utils/Language/i18n';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Picker from '../../Components/Pickercomponent/Picker';
import WrappedComponent from '../../HOC/Container';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';

const FindejobSearch = (route: any) => {
  const {
    lang,
    onSobmit,
    cooperationdata,
    statedata,
    finaldata,
    setcategorytitle,
    setTitle,
    setcoop,
    selectCountry,
    hidecity,
    setcity,
    cityData,
    cooperationfinal,
  } = FindejobSearchLogic(route);
  const { Styles } = StyleComponent();
  const memoinput = useMemo(() => {
    return (
      <TextInputComponent
        title={Language.job_title}
        titleStyle={Styles.h4}
        inputStyle={lang == 'fa' ? Styles.textright : Styles.textleft}
        line={12}
        placehold={'- - - - '}
        containerStyle={{
          borderRadius: 20,
        }}
        sobmitText={(val: string) => setTitle(val)}
        maxlength={25}
        lineheight={false}
        keyboard="default"
      />
    );
  }, []);

  return (
    <View style={Styles.container}>
      <ScrollView>
        <Text
          style={[
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.h3,
            Styles.semiwidth,
            Styles.alignself,
            Styles.margintop,
          ]}>
          {Language.advanced_search_title}
        </Text>
        <Divider lineColor="transparent" marginTop={5} />
        {memoinput}
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            { width: '90%' },
          ]}>
          {Language.jobtitle}
        </Text>
        <Picker
          list={finaldata}
          title={Language.jobtitle}
          width="100%"
          onClose={(e: any) => setcategorytitle(e.name)}
          value={'state'}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            { width: '90%' },
          ]}>
          {Language.cooperation}
        </Text>
        <Picker
          list={cooperationfinal}
          title={Language.cooperation}
          width="100%"
          onClose={(e: any) => setcoop(e.name)}
          value={'state'}
          showdefaultOption={true}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <Text
          style={[
            Styles.h4,
            Styles.alignself,
            Styles.margintop2,
            lang == 'fa' ? Styles.textright : Styles.textleft,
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
                lang == 'fa' ? Styles.textright : Styles.textleft,
                { width: '90%' },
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
        <Divider lineColor="transparent" />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => onSobmit()}
          title={Language.advanced_search}
        />
        <ActivityIndicator Color={color.red} />
        <Divider lineColor="transparent" />
      </ScrollView>
    </View>
  );
};

export default WrappedComponent(FindejobSearch);
