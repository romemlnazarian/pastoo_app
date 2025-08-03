import React from 'react';
import { View, TouchableOpacity, Text, FlatList } from 'react-native';
import color from '../../Utils/Color';
import { FindjobLogic } from '../../Logic/FindjobLogic/FindjobLogic';
import { Language } from '../../Utils/Language/i18n';
import Icon from 'react-native-vector-icons/AntDesign';
import { OrderModal } from '../../Components/ModalComponent/OrderModal/OrderModal';
import { RecruitmentModal } from '../../Components/ModalComponent/RecruitmentModal/RecruitmentModal';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import Bag from 'react-native-vector-icons/FontAwesome';
import FindJobRender from '../../Components/RenderComponent/FindJobRender/FindJobRender';
import { JobProps } from '../../PropsType/PropsType';
import ActivityIndicator from '../../Helpers/ActivityIndicator/ActivityIndicator';
import Notfound from '../../assets/SVG/notfound.svg';
import WrappedComponent from '../../HOC/Container';

const FindjobIndex = (route: any) => {
  const {
    Direction,
    lang,
    check,
    modalsobmit,
    success,
    changemodal,
    Sobmit,
    successemploy,
    employNavigation,
    employbtn,
    searchjob,
    datajob,
    jobfilter,
    Styles,
    Height,
    sortByCreateDate,
  } = FindjobLogic(route);

  return (
    <View style={Styles.container}>
      <TouchableOpacity
        onPress={() => searchjob()}
        style={[
          Styles.btnCard,
          Styles.justycenter,
          {
            backgroundColor: color.opacityblue,
            flexDirection: Direction == 'left' ? 'row-reverse' : 'row',
          },
        ]}>
        <Text
          style={[
            Styles.h4,
            Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
            { color: color.blue },
          ]}>
          {Language.advanced_search}
        </Text>
        <Icon name="search1" size={25} color={color.blue} />
      </TouchableOpacity>

      {datajob === undefined ? (
        <ActivityIndicator Color={color.red} top={Height / 4} />
      ) : datajob === null ? (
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
          data={jobfilter !== undefined ? jobfilter : datajob}
          renderItem={({ item }) => (
            <FindJobRender
              item={item}
              Direction={Direction}
              onClick={(e: JobProps) => Sobmit(e)}
            />
          )}
          keyExtractor={item => item._source?.id.S}
        />
      )}

      <View
        style={[
          Styles.viewaddbtn,
          lang == 'fa' ? Styles.justystart : Styles.justyend,
          Styles.alignself,
        ]}>
        <CustombtnComponent
          titleStyle={{ fontSize: 12, color: color.white, marginTop: '2%' }}
          btnstyle={Styles.freeadbtn}
          onClick={() => employbtn()}
          title={Language.employment}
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
      <RecruitmentModal
        title={Language.employment}
        desc="  برای ثبت آگهی استخدام نیرو، به سایت ما .مراجعه کنید و درخواست خود را
            ثبت کنید بعد از بررسی های کارشناسان پستو، آگهی استخدام شما در اپ
            منتشر میشود"
        success={successemploy}
        onclick={() => employNavigation()}
        onclickModal={() => employbtn()}
        lang={lang}
        buttonTitle={Language.seetBusiness}
        icon={<Bag name="briefcase" size={18} color={color.blue} />}
      />

      <OrderModal
        success={success}
        onclick={(id, title) => modalsobmit(id, title)}
        checkid={check}
        onclickModal={() => changemodal()}
        sortOnClick={() => sortByCreateDate()}
        lang={lang}
      />
    </View>
  );
};

export default WrappedComponent(FindjobIndex);
