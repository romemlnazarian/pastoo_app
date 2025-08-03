import React from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { BusinessConfirmLogic } from '../../Logic/BussinesLogic/BusinessConfirmLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import WrappedComponent from '../../HOC/Container';
import { HeaderCustomTwo } from '../../Navigation/HeaderCustomTwo';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import { SucessRegisterModal } from '../../Components/ModalComponent/SuccessModal/SuccessRegisterModal';

import RenderHtml from 'react-native-render-html';

const BusinessConfirm = (route: any) => {
  const { Direction, lang, terms, Styles, sobmit, successvisible } = BusinessConfirmLogic(route);
  const { width } = useWindowDimensions();
  const source = {
    html: terms
  };
  return (
    <View style={Styles.container}>
      <HeaderCustomTwo
        arrowright={true}
        badge={false}
        Addtext={Language.createBusiness}
      />
      <ScrollView>
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.blue}
          thirdcolor={color.blue}
          firstcheck={true}
          secendcheck={true}
          lang={lang}
        />
        <RenderHtml
          contentWidth={width}
          source={source}
        />
        <Divider lineColor='transparent' />
        <Divider lineColor='transparent' />
        <Divider lineColor='transparent' />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => sobmit()}
          title={Language.confirm}
          active={false}
        />
        <ActivityIndicatorScreen Color={color.red} top={'2%'} />
        <Divider lineColor='transparent' marginTop={5} />
      </ScrollView>
      <SucessRegisterModal successvisible={successvisible} />
    </View>
  );
};

export default WrappedComponent(BusinessConfirm);
