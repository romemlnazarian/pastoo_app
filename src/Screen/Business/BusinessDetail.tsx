import React, { useMemo, useEffect } from 'react';
import { View, TouchableOpacity, ScrollView, Text, } from 'react-native';
import color from '../../Utils/Color';
import Divider from '../../Components/Divider/divider';
import { Language } from '../../Utils/Language/i18n';
import Location from '../../assets/SVG/locationIcon.svg';
import { AirbnbRating, Rating } from 'react-native-ratings';
import HeaderCustom from '../../Navigation/HeaderCustom';
import { BusinessDetailLogic } from '../../Logic/BussinesLogic/BusinessDetailLogic';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import CommentComponent from '../../Components/CommentComponent/CommentComponent';
import BusinessCommentRender from '../../Components/RenderComponent/BusinessRender/BusinessCommentRender';
import WrappedComponent from '../../HOC/Container';
import Slider from '../../Components/SlidetComponent/Slider';

const BusinessDetail = (route: any) => {
  // const {Styles} = StyleComponent()
  const {
    Direction,
    lang,
    Sobmit,
    item,
    hide,
    sethide,
    sharebtn,
    ratebusines,
    setcomment,
    btncoment,
    favebtn,
    Color,
    comentdata,
    Onecomentdata,
    showAllComent,
    setShowAllComent,
    likebtnsobmit,
    dislikebtnsobmit,
    Styles,
    img,
    Height,
  } = BusinessDetailLogic(route);

  console.log("test item >>> ", item)

  let listComment = showAllComent ? comentdata : Onecomentdata;
  return (
    <View style={[Styles.container]}>
      <ScrollView>
        <HeaderCustom
          fave={true}
          onClick={() => sharebtn()}
          favorite={() => favebtn()}
          colorheart={Color}
        />
        <View style={[Styles.backgrbox]}>
          <Slider
            images={img}
            sliderStyles={{ width: '100%', height: Height / 2.2, marginVertical: 0 }}
          />
          <View>
            <View style={[Styles.gradiantbox]}>
              <Text
                style={[
                  Styles.h3,
                  Styles.margintop,
                  Direction == 'left' ? Styles.textleft : Styles.textright,
                  { color: color.white },
                ]}>
                {item?._source?.name?.M[lang]?.S}
              </Text>
            </View>

            <View
              style={[
                Styles.gradiantbottombox,
                Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
                Styles.alignself,
              ]}>
              <View
                style={[
                  Direction == 'left' ? Styles.rowEndrevers : Styles.rowEnd,
                  Styles.alignCenter,
                  {
                    width: '45%',
                    justifyContent: Direction == 'left' ? 'flex-start' : 'flex-start',
                  },
                ]}>
                <Text
                  style={[
                    Styles.h5,
                    Styles.margintop,
                    Direction == 'left' ? Styles.marginleft : Styles.marginright,
                    Direction == 'left' ? Styles.textleft : Styles.textright,
                    { color: color.white },
                  ]}>
                  {item?._source?.state?.M[lang]?.S}
                </Text>
                <Location />
              </View>

              <View
                style={[
                  Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
                  {
                    width: Direction == 'left' ? '55%' : '40%',
                  },
                ]}>
                <Text
                  style={[
                    Styles.h5,
                    {
                      color: color.gray2,
                    },
                    Direction == 'left' ? Styles.textleft : Styles.textright,
                  ]}>
                  ({item?._source?.user_comment?.L?.length} {Language.cm})
                </Text>
                <AirbnbRating
                  selectedColor={color.blue}
                  isDisabled={true}
                  count={5}
                  reviews={['']}
                  defaultRating={item?._source?.rank?.N}
                  size={10}
                  starContainerStyle={[
                    Direction == 'left' ? { left: 12 } : { right: 10 },
                    { position: 'absolute' },
                  ]}
                />
              </View>
            </View>
          </View>
        </View>
        <Divider lineColor="transparent" />
        <View style={{ width: '90%', alignSelf: 'center' }}>
          <Text
            style={[
              Styles.h4,
              Direction == 'left' ? Styles.textleft : Styles.textright,
            ]}>
            {Language.address}
          </Text>
          <Text
            style={[
              Styles.h4,
              { color: color.gray2, },
            ]}>
            {item?._source?.address?.S}
          </Text>
          <Divider lineColor="transparent" marginTop={5} />
          <Text
            style={[
              Styles.h4,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              {},
            ]}>
            {Language.discription}
          </Text>

          <Text
            style={[
              Styles.h4,
              Direction == 'left' ? Styles.textleft : Styles.textright,
              {
                color: color.gray2,
              },
            ]}>
            {item?._source?.description?.M[lang]?.S}
          </Text>
        </View>

        <Divider marginTop={5} width={'90%'} />
        <View
          style={[
            Direction == 'left' ? Styles.rowSpaceReverse : Styles.rowtotal,
            Styles.alignself,
            { width: '90%' },
          ]}>
          <TouchableOpacity
            onPress={() => sethide(!hide)}
            style={[Styles.boxdetail, Styles.justycenter, { width: '35%' }]}>
            <Text
              style={[
                Styles.h5,
                { color: color.blue },
              ]}>
              {Language.add_comment}
            </Text>
          </TouchableOpacity>

          <Text style={[Styles.h4]}>{Language.comments}</Text>
        </View>
        <View style={[Styles.margintop2, { position: 'relative', zIndex: 5 }]}>
          {listComment?.map((item, index) => {
            console.log('coment', item);
            return (
              <BusinessCommentRender
                key={index}
                item={item}
                lang={lang}
                likebtn={() => likebtnsobmit(index)}
                dislikebtn={() => dislikebtnsobmit(index)}
                likeCount={listComment[index].countLike}
                dislikeCount={listComment[index].countdisLike}
              />
            );
          })}
        </View>

        <TouchableOpacity onPress={() => setShowAllComent(!showAllComent)}>
          <Text
            style={[
              Styles.margintop2,
              Styles.halfwidth2,
              Styles.alignself,
              Styles.font_bold_h4,
              Direction == 'left' ? Styles.textright : Styles.textleft,
              {
                color: color.blueback,
              },
            ]}>
            {showAllComent ? Language.more : Language.more}
          </Text>
        </TouchableOpacity>

        <Divider lineColor="transparent" marginTop={8} />
        <CustombtnComponent
          titleStyle={{ fontSize: 16, color: color.white }}
          btnstyle={{ width: '90%' }}
          onClick={() => Sobmit()}
          title={Language.information_shop}
        />
        <Divider lineColor="transparent" />

        {hide && (
          <CommentComponent
            onClick={() => sethide(false)}
            ratebtn={(e: number) => ratebusines(e)}
            comentbtn={(e: string) => setcomment(e)}
            comentSobmit={() => btncoment()}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default WrappedComponent(BusinessDetail);
