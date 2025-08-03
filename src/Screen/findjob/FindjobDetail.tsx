import React from 'react';
import { View, TouchableOpacity, Text, ScrollView, FlatList } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { FindjobDetailLogic } from '../../Logic/FindjobLogic/FindjobDetailLogic';
import { Language } from '../../Utils/Language/i18n';
import Date from 'react-native-vector-icons/Fontisto';
import Aboutjob from './Aboutjob';
import AboutCompany from './AboutCompany';
import FindJobDetailRender from '../../Components/RenderComponent/FindJobRender/FindJobDetailRender';
import { JobProps } from '../../PropsType/PropsType';
import FastImage from 'react-native-fast-image';
import WrappedComponent from '../../HOC/Container';

const findjobDetail = (route: any) => {
  const {
    lang,
    Sobmit,
    item,
    changepagebtn,
    changepage,
    dateEnglish,
    datepersion,
    ExpiryDate,
    datajob,
    Styles,
  } = FindjobDetailLogic(route);
  
  return (
    <View style={Styles.container}>
      <ScrollView>
        <View style={[Styles.card2, Styles.betweencolumn]}>
          <View
            style={[
              Styles.fullwidth,
              lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
            ]}>
            <View
              style={[
                lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
                Styles.rowcolumn,
                { width: '65%' },
              ]}>
              <Text
                style={[
                  Styles.h3,
                  {
                    textAlign: lang == 'fa' ? 'right' : 'left',
                  },
                ]}>
                {item?._source?.title?.S}
              </Text>
              <View>
                <Text
                  style={[
                    Styles.h4,
                    {
                      color: color.gray2,
                      textAlign: lang == 'fa' ? 'right' : 'left',
                    },
                  ]}>
                  {item?._source?.business?.S}
                </Text>
              </View>
            </View>

            <View style={[Styles.imageitetwo]}>
              <FastImage
                source={{ uri: item._source.logo.L[0].M.url.S }}
                style={Styles.image}
                resizeMode={FastImage.resizeMode.stretch}
              />
            </View>
          </View>
          <Divider marginTop={5} />

          <View
            style={[
              Styles.betweencolumn,
              Styles.alignself,
              Styles.margintop2,
              Styles.semiwidth,
              // lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
            ]}>
            <View
              style={[
                lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
                Styles.margintop2,
                Styles.fullwidth,
              ]}>
              <Text
                style={[
                  Styles.h3,
                  {
                    color: color.blue,
                  },
                ]}>
                {item?._source.price?.N} $
              </Text>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language.sallery} :
              </Text>
            </View>
            <View
              style={[
                lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
                Styles.margintop2,
                Styles.fullwidth,
              ]}>
              <Text style={[Styles.h4]}>{item?._source?.type_cooperation?.S}</Text>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language.cooperation} :
              </Text>
            </View>
            <View
              style={[
                lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
                Styles.margintop2,
                Styles.fullwidth,
              ]}>
              <Text style={[Styles.h5]}>
                {item._source?.state.S}/{item?._source?.country?.S}
              </Text>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language?.locaton} :
              </Text>
            </View>
            <View
              style={[
                lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
                Styles.margintop2,
                Styles.fullwidth,
              ]}>
              <Text
                style={[
                  Styles.h4 /*{fontFamily: lang == 'fa' ? mediumFont : 'Roboto',}*/,
                ]}>
                {item._source?.work_hours?.S}
              </Text>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language.timework} :
              </Text>
            </View>
            <View
              style={[
                lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
                Styles.margintop2,
                Styles.fullwidth,
              ]}>
              <Text style={[Styles.h4]}>{item?._source?.benefits}</Text>
              <Text style={[Styles.h4, { color: color.gray2 }]}>
                {Language.Benefits} :
              </Text>
            </View>
          </View>

          <Divider marginTop={5} />
          <View
            style={[
              lang == 'fa'
                ? Styles.rowtotalaround
                : Styles.rowtotalaroundrevers,
              // lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
              Styles.fullwidth,
            ]}>
            <View style={[Styles.boxdetail, Styles.justycenter]}>
              <Text style={[Styles.font_bold_h5, { color: color.blue }]}>
                {Language.resumetime} - {ExpiryDate} {Language.day}
              </Text>
            </View>

            <View
              style={[
                //   lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
                Styles.rowcolumn,
                { width: '35%' },
              ]}>
              <Text
                style={[
                  Styles.h5,
                  {
                    textAlign: lang == 'fa' ? 'right' : 'left',
                  },
                ]}>
                {dateEnglish}
              </Text>
              <View>
                <Text
                  style={[
                    Styles.h5,
                    {
                      // alignSelf:'flex-end',
                      color: color.gray2,
                      textAlign: lang == 'fa' ? 'right' : 'left',
                    },
                  ]}>
                  {Language.ad_date}
                </Text>
              </View>
            </View>

            <Date
              name="date"
              size={28}
              color={color.darkGray}
            />
          </View>
        </View>

        <View style={[Styles.card2]}>
          <View
            style={[
              lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
              Styles.tabBox,
              Styles.alignCenter,
            ]}>
            <TouchableOpacity
              onPress={() => changepagebtn('company')}
              style={[
                Styles.justycenter,

                lang == 'fa' ? Styles.marginright : Styles.marginleft,
                {
                  height: 50,
                  borderBottomWidth: changepage == 'company' ? 2 : 0,
                  borderBottomColor:
                    changepage == 'company'
                      ? color.purple
                      : 'none',
                },
              ]}>
              <Text
                style={[
                  Styles.font_bold_h4,
                  {
                    color:
                      changepage == 'company'
                        ? color.purple
                        : color.gray2,
                  },
                ]}>
                {Language.aboutcompany}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => changepagebtn('job')}
              style={[
                Styles.justycenter,
                {
                  height: 50,
                  borderBottomWidth: changepage == 'job' ? 2 : 0,
                  borderBottomColor:
                    changepage == 'job'
                      ? color.purple
                      : color.gray2,
                },
              ]}>
              <Text
                style={[
                  Styles.font_bold_h4,
                  {
                    color:
                      changepage == 'job'
                        ? color.purple
                        : color.gray2,
                  },
                ]}>
                {Language.aboutjob}
              </Text>
            </TouchableOpacity>
          </View>
          {changepage == 'job' ? (
            <Aboutjob lang={lang} item={item?._source?.about_job?.M} />
          ) : (
            <AboutCompany lang={lang} item={item?._source?.about_business?.M} />
          )}
        </View>
        <Text
          style={[
            lang == 'fa' ? Styles.marginright : Styles.marginleft,
            lang == 'fa' ? Styles.textright : Styles.textleft,
            Styles.h3,
            Styles.margintop,
          ]}>
          {Language.Similar_jobs}
        </Text>

        <FlatList
          horizontal={true}
          inverted={lang == 'fa' ? true : false}
          showsHorizontalScrollIndicator={false}
          data={datajob}
          onScrollToIndexFailed={() => { }}
          renderItem={({ item }) => (
            <FindJobDetailRender
              item={item}
              lang={lang}
              onClick={(e: JobProps) => Sobmit(e)}
            />
          )}
          keyExtractor={item => item?._source?.id.toString()}
        />

        {/* {datajob?.map((item, index) => {
          return (
            <FindJobDetailRender
              item={item}
              lang={lang}
              onClick={(e: JobProps) => Sobmit(e)}
            />
          );
        })} */}
      </ScrollView>

      <Divider lineColor="transparent" marginTop={5} />
    </View>
  );
};

export default WrappedComponent(findjobDetail);
