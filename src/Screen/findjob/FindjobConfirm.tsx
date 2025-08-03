import React from 'react';
import { ScrollView, View, Text, useWindowDimensions} from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { FindjobConfirmLogic } from '../../Logic/FindjobLogic/FindjobConfirmLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import WrappedComponent from '../../HOC/Container';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';
import Circle from 'react-native-vector-icons/FontAwesome';
import { SucessRegisterModal } from '../../Components/ModalComponent/SuccessModal/SuccessRegisterModal';
import ActivityIndicatorScreen from '../../Helpers/ActivityIndicator/ActivityIndicator';
import RenderHtml from 'react-native-render-html';
const FindjobConfirm = (route: any) => {
  const { Direction,terms,  lang, Styles, sobmit, successvisible } = FindjobConfirmLogic(route);
  const { width } = useWindowDimensions();
  const source = {
    html: terms
  };
  return (
    <View style={Styles.container}>
      <ScrollView>
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.blue}
          thirdcolor={color.blue}
          firstcheck={true}
          secendcheck={true}
          lang={lang}
        />
        <Text
          style={[
            Styles.h3,
            Styles.halfwidth2,
            Styles.alignself,
            Styles.margintop,
          ]}>
          {Language.rules}
        </Text>
        <RenderHtml
          contentWidth={width}
          source={source}
        />
        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" />
        <Divider lineColor="transparent" />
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

export default WrappedComponent(FindjobConfirm);
