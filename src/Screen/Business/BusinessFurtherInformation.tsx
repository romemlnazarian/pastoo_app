import React, { useMemo } from 'react';
import { ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { BusinessFurtherInformationLogic } from '../../Logic/BussinesLogic/BusinessFurtherInformationLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import WrappedComponent from '../../HOC/Container';
import { HeaderCustomTwo } from '../../Navigation/HeaderCustomTwo';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';

const BusinessFurtherInformation = (route: any) => {
  const { lang, Styles, KeboardDismis, inputbtn, sobmit, sotial } =
    BusinessFurtherInformationLogic(route);
  const input = useMemo(() => {
    return {
      email: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          title={Language.email}
          sobmitText={(val: string) => inputbtn('email', val)}
          titleStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            marginTop: '5%',
          }}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={sotial.email}
        />
      ),
      site: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          title={Language.site}
          sobmitText={(val: string) => inputbtn('site', val)}
          titleStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            marginTop: '5%',
          }}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={sotial.site}
        />
      ),
      linkidn: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          title={Language.linkedin}
          sobmitText={(val: string) => inputbtn('linkdin', val)}
          titleStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            marginTop: '5%',
          }}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={sotial.linkdin}
        />
      ),
      instagram: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          title={Language.instagram}
          sobmitText={(val: string) => inputbtn('instagram', val)}
          titleStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            marginTop: '5%',
          }}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={sotial.instagram}
        />
      ),
      telegram: (
        <TextInputComponent
          inputStyle={{ textAlign: 'center' }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '93%',
            borderRadius: 20,
          }}
          title={Language.telegram}
          sobmitText={(val: string) => inputbtn('telegram', val)}
          titleStyle={{
            textAlign: lang == 'fa' ? 'right' : 'left',
            marginTop: '5%',
          }}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          defaultval={sotial.telegram}
        />
      ),
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={Styles.container}
      onStartShouldSetResponder={KeboardDismis}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <HeaderCustomTwo
        arrowright={true}
        badge={false}
        Addtext={Language.createBusiness}
      />
      <ScrollView>
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.blue}
          thirdcolor={color.lightgray3}
          firstcheck={true}
          secendcheck={false}
          lang={lang}
        />
        {input.email}
        {input.site}
        {input.linkidn}
        {input.instagram}
        {input.telegram}
        <Divider lineColor="tranparent" />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => sobmit()}
          title={Language.continue}
          active={false}
        />
        <Divider lineColor="tranparent" marginTop={5} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default WrappedComponent(BusinessFurtherInformation);
