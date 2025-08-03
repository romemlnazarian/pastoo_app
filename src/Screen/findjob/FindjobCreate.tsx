import React, { useMemo } from 'react';
import { View, TouchableOpacity, ScrollView, Text, Platform, KeyboardAvoidingView, } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import { FindjobCreateLogic } from '../../Logic/FindjobLogic/FindjobCreateLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import WrappedComponent from '../../HOC/Container';
import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
import Picker from '../../Components/Pickercomponent/Picker';
import BusinessPagination from '../../Components/PaginationComponent/BusinessPagination';
import Dollar from 'react-native-vector-icons/FontAwesome';
import { s } from 'react-native-size-matters';
import Pluse from 'react-native-vector-icons/AntDesign'
import Icon from 'react-native-vector-icons/AntDesign';

const FindjobCreate = (route: any) => {
  const {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    disable,
    sobmit,
    inputbtn,
    cooperation,
    workexperience,
    langlevel,
    setvalue,
    value,
    skilbtn,
    Filter,
    skills,
    salerydata,
    set_advantages_value,
    advantages_value,
    advantages,
    advantagesbtn,
    advantagesFilter,
    catdata,
    categorybtn,
    Textinput
  } = FindjobCreateLogic(route);
  const input = useMemo(() => {
    return {
      name: (
        <TextInputComponent
          inputStyle={{ textAlign: 'right' }}
          line={1}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          titleStyle={Styles.rowStartReverse}
          totalcontainer={{ width: '50%' }}
          title={Language.title_fa}
          sobmitText={(val: string) => inputbtn('title_fa', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={Textinput.title_fa}
        />
      ),
      english_name: (
        <TextInputComponent
          titleStyle={Styles.rowStart}
          line={12}
          placehold={''}
          containerStyle={{
            borderRadius: 20,
          }}
          totalcontainer={{ width: '50%' }}
          title={Language.title_en}
          sobmitText={(val: string) => inputbtn('title', val)}
          maxlength={25}
          lineheight={false}
          keyboard="default"
          multiline={false}
          require={true}
          defaultval={Textinput.title}
        />
      ),

      price: (
        <TextInputComponent
          inputStyle={{
            textAlign: 'center',
            width: '50%',
          }}
          line={12}
          placehold={''}
          containerStyle={{
            borderTopRightRadius: Direction == 'left' ? 20 : 0,
            borderTopLeftRadius: Direction == 'left' ? 0 : 20,
            borderBottomRightRadius: Direction == 'left' ? 20 : 0,
            borderBottomLeftRadius: Direction == 'left' ? 0 : 20,
            width: '100%',
          }}
          totalcontainer={{ width: '69%' }}
          sobmitText={(val: string) => inputbtn('price', val)}
          maxlength={25}
          icon={
            <Dollar
              name="dollar"
              size={18}
              color={color.gray2}
              style={{ marginHorizontal: 10 }}
            />
          }
          lineheight={true}
          keyboard="numeric"
          defaultval={Textinput.price}
        // require={true}
        />
      ),
      aboutjob: (
        <TextInputComponent
          inputStyle={{
            textAlign: Direction == 'left' ? 'left' : 'right',
            width: '100%',
            height: '100%',
          }}
          line={12}
          placehold={''}
          containerStyle={{
            width: '95%',
            height: 180,
          }}
          title={Language.aboutjob}
          sobmitText={(val: string) => inputbtn('aboutjob', val)}
          maxlength={500}
          lineheight={false}
          keyboard="default"
          require={true}
          defaultval={Textinput.aboutjob}
        />
      ),
    };
  }, []);

  const skillsmemo = useMemo(() => {
    return <TextInputComponent
      titleStyle={{
        width: '90%',
        textAlign: Direction == 'left' ? 'left' : 'right'
      }}
      title={Language.skills}
      // title={lang == 'fa' ? fa.name_last : en.name_last}
      inputStyle={{
        textAlign: Direction == 'left' ? 'left' : 'right',
        width: '100%'
      }}
      line={12}
      placehold={''}
      // placehold={lang == 'fa' ? fa.name_last : en.name_last}
      containerStyle={{
        width: '95%',
        borderRadius: 20,
      }}
      sobmitText={(val: string) => setvalue(val)}
      maxlength={25}
      lineheight={false}
      keyboard="default"
      defaultval={value}
      icon={
        <TouchableOpacity
          onPress={() => skilbtn()}
          disabled={value == '' ? true : false}
        >
          <Pluse name="pluscircle" size={20} color={value.length > 0 ? color.purple : color.gray} />
        </TouchableOpacity>
      }
      require={true}
    />
  }, [value])
  const advantagesmemo = useMemo(() => {
    return <TextInputComponent
      titleStyle={{ width: '90%', textAlign: Direction == 'left' ? 'left' : 'right' }}
      title={Language.advantages}
      // title={lang == 'fa' ? fa.name_last : en.name_last}
      inputStyle={{
        textAlign: Direction == 'left' ? 'left' : 'right',
        width: '100%'
      }}
      line={12}
      placehold={''}
      // placehold={lang == 'fa' ? fa.name_last : en.name_last}
      containerStyle={{
        width: '95%',
        borderRadius: 20,
      }}
      sobmitText={(val: string) => set_advantages_value(val)}
      maxlength={25}
      lineheight={false}
      keyboard="default"
      defaultval={advantages_value}
      icon={
        <TouchableOpacity
          onPress={() => advantagesbtn()}
          disabled={advantages_value == '' ? true : false}
        >
          <Pluse name="pluscircle" size={20} color={advantages_value.length > 0 ? color.purple : color.gray} />
        </TouchableOpacity>
      }
      require={true}
    />
  }, [advantages_value])
  return (
    <KeyboardAvoidingView
      style={Styles.container}
      onStartShouldSetResponder={KeboardDismis}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView>
        <BusinessPagination
          firstcolor={color.blue}
          secendcolor={color.lightgray3}
          thirdcolor={color.lightgray3}
          firstcheck={false}
          secendcheck={false}
          lang={lang}
        />
        <View
          style={[
            Styles.semiwidth,
            Styles.rowSpaceReverse,
            Styles.alignself,
            Styles.margintop,
          ]}>
          {input.name}
          {input.english_name}
        </View>
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.category}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={catdata}
          title={Language.category}
          width="100%"
          onClose={(val: any) => categorybtn(val.name)}
          value={'state'}
          disable={disable}
          select={Textinput.category == '' ? Language.select : Textinput.category}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.cooperation}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={cooperation}
          title={Language.cooperation}
          width="100%"
          onClose={(val: any) => inputbtn('coop', val.name)}
          value={'state'}
          disable={disable}
          select={Textinput.coop == '' ? Language.select : Textinput.coop}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.sallery}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <View
          style={[
            Styles.alignself,
            Styles.semiwidth,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
            Styles.alignCenter,
          ]}>
          <Picker
            list={salerydata}
            title={Language.sallery}
            width="100%"
            onClose={(val: any) => inputbtn('salary', val.name)}
            value={'state'}
            disable={disable}
            select={Language.select_}
            titlecolor={color.black}
            coloricon={color.darkGray}
            containerStyle={[
              Styles.sallery,
              Direction == 'left' ? { borderTopRightRadius: 0 } : { borderTopLeftRadius: 0 },
              Direction == 'left' ? { borderBottomRightRadius: 0 } : { borderBottomLeftRadius: 0 },
              {
                height: Platform.OS == 'android' ? s(38) : 42,
              },
            ]}
            icon={'arrow-drop-down'}
          />
          {input.price}
        </View>
        <Divider width={'95%'} lineColor="transparent" marginTop={5} />
        <View style={{ backgroundColor: color.lightgray4, height: 20 }} />
        <Divider width={'95%'} lineColor="transparent" marginTop={5} />

        <Text
          style={[
            Styles.halfwidth2,
            Styles.alignself,
            Styles.font_bold_h3,
            Direction == 'left' ? Styles.textleft : Styles.textright,
          ]}>
          {Language.aboutjob}
        </Text>

        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.Language_level}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={langlevel}
          title={Language.Language_level}
          width="100%"
          onClose={(val: any) => inputbtn('langlevel', val.name)}
          value={'state'}
          disable={disable}
          select={Textinput.langlevel == '' ? Language.select : Textinput.langlevel}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        <View
          style={[
            Styles.halfwidth,
            Styles.alignself,
            Styles.alignCenter,
            Direction == 'left' ? Styles.flexrow : Styles.flexrevers,
          ]}>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.work_experience}
          </Text>
          <Text
            style={[
              Styles.h4,
              Styles.alignself,
              Styles.margintop2,
              Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              { color: color.red },
            ]}>
            *
          </Text>
        </View>
        <Picker
          list={workexperience}
          title={Language.work_experience}
          width="100%"
          onClose={(val: any) => inputbtn('workexperience', val.name)}
          value={'state'}
          disable={disable}
          select={Language.select}
          titlecolor={color.black}
          coloricon={color.darkGray}
          containerStyle={Styles.pickcard}
          icon={'arrow-drop-down'}
        />
        {input.aboutjob}
        {skillsmemo}
        <View
          style={[
            Styles.semiwidth,
            Styles.alignself,
            Styles.rowtotalaround,
            Styles.margintop2,
            { flexWrap: 'wrap' },
          ]}>
          {skills?.map(e => (
            <View
              style={[
                Styles.margintop2,
                Styles.filtercard,
                Styles.alignCenter,
                Direction == 'left' ? Styles.rowEndrevers : Styles.rowEnd
              ]}>
              <Text
                style={[
                  Styles.h5,
                  Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
                  { color: color.blue }
                ]}>
                {e}
              </Text>
              <TouchableOpacity onPress={() => Filter(e)}>
                <Icon
                  name="closecircle"
                  size={16}
                  color={color.blue}
                  style={Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        {advantagesmemo}
        <View
          style={[
            Styles.semiwidth,
            Styles.alignself,
            Styles.rowtotalaround,
            Styles.margintop2,
            { flexWrap: 'wrap' },
          ]}>
          {advantages?.map(e => (
            <View
              style={[
                Styles.margintop2,
                Styles.filtercard,
                Styles.alignCenter,
                Direction == 'left' ? Styles.rowEndrevers : Styles.rowEnd
              ]}>
              <Text
                style={[
                  Styles.h5,
                  Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2,
                  { color: color.blue }
                ]}>
                {e}
              </Text>
              <TouchableOpacity onPress={() => advantagesFilter(e)}>
                <Icon
                  name="closecircle"
                  size={16}
                  color={color.blue}
                  style={Direction == 'left' ? Styles.paddingleft2 : Styles.paddingright2}
                />
              </TouchableOpacity>

            </View>
          ))}
        </View>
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

export default WrappedComponent(FindjobCreate);
