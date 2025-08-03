import React, { useEffect, useState } from 'react';
import { Dimensions, PixelRatio, Text, View, ActivityIndicator } from 'react-native';
import { Icon } from 'react-native-elements';
import Modal from 'react-native-modal';
import { WheelPicker } from 'react-native-wheel-picker-android';
import color from '../Utils/Color';
import { res } from '../Utils/res';
import Styles from '../Utils/Styles';
import CustombtnComponent from '../Components/BtnComponent/CustombtnComponent';
import { VerticalDivider } from '../Components/Divider/divider';
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;
const height = i => {
  return PixelRatio.roundToNearestPixel((screenHeight * i) / 100);
};
const moment = require('moment-jalaali');
moment.loadPersian({ dialect: 'persian-modern' });
moment.loadPersian({ dialect: 'persian-modern', usePersianDigits: false });

const FaltlistComponent = ({ Data = [], setValue, selected }) => {
  if (Data)
    return (
      <View style={{ width: res.width(30), alignItems: 'center' }}>
        <WheelPicker
          selectedItem={Data.findIndex(i => i == selected) || 0}
          data={Data}
          hideIndicator={true}
          itemTextFontFamily={'IRANSansMobileFaNum-Medium'}
          selectedItemTextFontFamily={'IRANSansMobileFaNum-Medium'}
          selectedItemTextColor={color.purple}
          initPosition={0}
          itemStyle={{ color: 'white', fontFamily: 'IRANSansMobileFaNum-Medium' }}
          onItemSelected={val =>
            setValue(Data.find((i, index) => index == val))
          }
        />
      </View>
    );
};

const DatePickerPersion = ({
  setSelectedvalue,
  selectedValue,
  setShowModule,
  visible,
  hasLine,
  fromYear = 1368,
  toYear = 1450,
  momentFormat = 'jYYYY/jMM/jD',
  showText = true,
  backgroundColor = color.white,
  text,
  mindate,
}) => {
  const [loading, setloading] = useState(true);
  const [Day, setDay] = useState();
  const [Month, setMonth] = useState();
  const [Year, setYear] = useState();
  const [YearsData, setYearsData] = useState([]);
  const [monthArray] = useState([
    'فروردین',
    'اردیبهشت',
    'خرداد',
    'تیر',
    'مرداد',
    'شهریور',
    'مهر',
    'آبان',
    'آذر',
    'دی',
    'بهمن',
    'اسفند',
  ]);
  const [DaysData, setdaysData] = useState([]);
  useEffect(() => {
    async function yearsArray() {
      let years = [];
      for (let index = parseInt(fromYear); index <= parseInt(toYear); index++) {
        years.push(`${index}`);
      }
      setYearsData(years);
    }
    yearsArray();
  }, []);

  useEffect(() => {
    const monthDays = moment.jDaysInMonth(
      parseInt(Year),
      monthArray.indexOf(Month),
    );
    async function daysArray() {
      let days = [];
      for (let index = 1; index <= monthDays; index++) {
        days.push(`${index}`);
      }
      setdaysData(days);
      setloading(false);
    }
    daysArray();
  }, [Year, Month]);
  useEffect(() => {
    if (selectedValue) {
      setDay(parseInt(moment(selectedValue.text, momentFormat).format('jD')));
      setMonth(moment(selectedValue.text, momentFormat).format('jMMMM'));
      setYear(
        parseInt(moment(selectedValue.text, momentFormat).format('jYYYY')),
      );
    } else {
      setDay(parseInt(moment(new Date()).format('jD')));
      setMonth(moment(new Date()).format('jMMMM'));
      setYear(parseInt(moment(new Date()).format('jYYYY')));
    }
  });
  return (
    <Modal
      isVisible={visible}
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        padding: 0,
        margin: 0,
        flex: 1,
      }}
      onBackButtonPress={() => setShowModule(false)}
      onBackdropPress={() => setShowModule(false)}>
      <View
        style={{
          paddingVertical: height(7),
          backgroundColor: backgroundColor,
          width: screenWidth,
          height: height(40),
          alignItems: 'center',
          paddingHorizontal: screenWidth * 0.15,
          justifyContent: 'center',
          opacity: 1,
          zIndex: 55,
          borderTopRightRadius: 15,
          borderTopLeftRadius: 15,
        }}>
        <View style={{ position: 'absolute', top: -10 }}>
          <Icon
            type={'ionicon'}
            name={'remove-outline'}
            color={color.gray}
            size={60}
          />
        </View>
        {showText && (
          <Text style={[Styles.h2, { marginBottom: 10 }]}>
            {text
              ? text
              : moment(
                `${parseInt(Year)}/${monthArray.indexOf(Month) + 1}/${Day}`,
                'jYYYY/jMM/jD',
              ).isValid()
                ? moment(
                  `${parseInt(Year)}/${monthArray.indexOf(Month) + 1}/${Day}`,
                  'jYYYY/jMM/jD',
                ).format('dddd jD jMMMM jYYYY')
                : 'تاریخ را به صورت کامل انتخاب نمایید'}
          </Text>
        )}
        <View style={[Styles.rowSpace]}>
          {loading ? (
            <ActivityIndicator size='large' />
          ) : (
            <>
              <FaltlistComponent
                Data={YearsData}
                setValue={setYear}
                selected={Year}
              />
              {hasLine && (
                <VerticalDivider
                  lineColor={color.white}
                  height={'90%'}
                  width={2}
                />
              )}
              <FaltlistComponent
                Data={monthArray}
                setValue={setMonth}
                selected={Month}
              />
              {hasLine && (
                <VerticalDivider
                  lineColor={color.white}
                  height={'90%'}
                  width={2}
                />
              )}
              <FaltlistComponent
                Data={DaysData}
                setValue={setDay}
                selected={Day}
              />
            </>
          )}
        </View>
        <View style={{ position: 'absolute', bottom: 20 }}>
          <CustombtnComponent
            titleStyle={{ color: color.white, fontSize: 12 }}
            title={'تایید'}
            btnstyle={{
              height: 35,
              width: res.width(35),
              marginBottom: 5,
              backgroundColor: color.purple,
            }}
            onClick={() => {
              if (Day && Month && Year) {
                if (mindate) {
                  if (
                    moment(
                      `${Year}/${monthArray.indexOf(Month) + 1}/${Day}`,
                      'jYYYY/jMM/jD',
                    ).isBefore(moment(mindate))
                  ) {
                    alert('تاریخ انتخابی نمی تواند قبل از امروز باشد');
                  } else {
                    setSelectedvalue({
                      text: moment(
                        `${Year}/${monthArray.indexOf(Month) + 1}/${Day}`,
                        'jYYYY/jMM/jD',
                      ).format(momentFormat),
                    });
                    setShowModule(false);
                  }
                } else {
                  setSelectedvalue({
                    text: moment(
                      `${Year}/${monthArray.indexOf(Month) + 1}/${Day}`,
                      'jYYYY/jMM/jD',
                    ).format(momentFormat),
                  });
                  setShowModule(false);
                }
              }
            }}
          />
        </View>
      </View>
    </Modal>
  );
};
export default DatePickerPersion;
