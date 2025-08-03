import color from './Color';
import { Dimensions, Platform, TextStyle } from 'react-native';
import { ScaledSheet, s, vs, ms, mvs } from 'react-native-size-matters';
import { store } from '../Redux/store/Store';
const lang = store.getState()['Lang'].Language;
export const Height = Dimensions.get('screen').height;
export const Width = Dimensions.get('screen').width;
// export const mediumFont =
//   Platform.OS == 'android' ? 'Medium' : 'IRANSansMobileFaNum-Medium';
// export const lightFont = Platform.OS == 'ios' ?'Normal':'Light';
// export const normalFont = 'Normal';
// export const boldFont = Platform.OS == 'ios' ?'Normal':'Bold';

export const reqular_Font = {
  fontFamily: 'IRANSansMobile',
};

export const medium_Font: any = {
  fontFamily:
    Platform.OS == 'android' ? 'IRANSansMobile_Medium' : 'IRANSansMobile',
  fontWeight: Platform.OS == 'ios' ? 'bold' : 'normal',
};

export const shadow3 = {
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 1,
  },
  shadowOpacity: 0.22,
  shadowRadius: 2.22,
  elevation: 4,
};
export const StyleComponent = () => {
  const Styles = ScaledSheet.create({
    //-----------------GLOBAL-----------------//
    container: {
      flex: 1,
      backgroundColor: color.white,
    },
    containermodal: {
      flex: 1,
      backgroundColor: color.red,
    },
    backcolor: {
      backgroundColor: color.white,
    },
    arrow: {
      backgroundColor: color.black,
    },
    containerpagination: {
      width: Width,
      height: 40,
      // marginBottom: 20,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    fullwidth: {
      width: '100%',
    },

    semiwidth: {
      width: '95%',
    },

    halfwidth: {
      width: '92%',
    },
    halfwidth2: {
      width: '90%',
    },
    title: {
      // fontFamily: boldFont,
      ...medium_Font,
      fontSize: 16,
      color: color.white,
    },
    margintop: {
      marginTop: '5%',
    },
    view: {
      width: '93%',
      alignSelf: 'center',
    },
    margintop2: {
      marginTop: '2%',
    },

    marginright: {
      marginRight: '5%',
    },
    marginleft: {
      marginLeft: '5%',
    },

    marginright2: {
      marginRight: '2%',
    },
    marginleft2: {
      marginLeft: '2%',
    },
    marginbottom: {
      marginBottom: '5%',
    },
    marginbottom2: {
      marginBottom: '2%',
    },
    paddingright: {
      paddingRight: '5%',
    },
    paddingleft: {
      paddingLeft: '5%',
    },

    paddingright2: {
      paddingRight: '2%',
    },
    paddingleft2: {
      paddingLeft: '2%',
    },

    textright: {
      textAlign: 'right',
    },
    textleft: {
      textAlign: 'left',
    },
    bold: {
      ...medium_Font,
      fontSize: 14,
      // fontFamily: boldFont,
      // ...medium_Font
    },
    text: {
      // fontFamily: mediumFont,
      ...medium_Font,
      fontSize: 12,
      color: color.white,
    },
    textbold: {
      ...medium_Font,
    },

    textnormal: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 15,
      color: color.black,
    },
    h1: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 22,
      color: color.black,
    },
    h2: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 18,
      color: color.black,
    },

    h3: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 16,
      color: color.black,
    },
    font_bold_h3: {
      // fontFamily: normalFont,
      ...medium_Font,
      fontSize: 16,
      color: color.black,
    },

    h4: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 14,
      color: color.black,
    },
    font_bold_h4: {
      // fontFamily: normalFont,
      ...medium_Font,
      fontSize: 14,
      color: color.black,
    },
    h5: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 12,
      color: color.black,
    },

    font_bold_h5: {
      // fontFamily: normalFont,
      ...medium_Font,
      fontSize: 12,
      color: color.black,
    },

    h6: {
      // fontFamily: normalFont,
      ...reqular_Font,
      fontSize: 10,
      color: color.black,
    },

    btntext: {
      // fontFamily: mediumFont,
      ...medium_Font,
      fontSize: 18,
      color: color.black,
    },
    image: {
      width: '100%',
      height: '100%',
    },

    uploadimage: {
      width: '100%',
      height: '100%',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: color.gray,
    },
    btncomponent: {
      width: '50%',
      backgroundColor: color.purple,
      height: 50,
      borderRadius: 5,
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
    },
    padding: {
      paddingRight: 10,
    },
    display: {
      flexDirection: 'row',
    },
    rowEnd: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },

    rowEndrevers: {
      flexDirection: 'row-reverse',
      justifyContent: 'flex-end',
    },

    rowStart: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
    },

    rowStartReverse: {
      flexDirection: 'row-reverse',
      justifyContent: 'flex-start',
    },

    rowSpace: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },

    rowtotalaround: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    rowtotalaroundrevers: {
      flexDirection: 'row-reverse',
      justifyContent: 'space-around',
      alignItems: 'center',
    },

    rowtotalevenly: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      alignItems: 'center',
    },
    rowtotalevenlyrevers: {
      flexDirection: 'row-reverse',
      justifyContent: 'space-evenly',
      alignItems: 'center',
    },

    rowaround: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    rowcolumn: {
      flexDirection: 'column',
      justifyContent: 'space-around',
    },
    betweencolumn: {
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    betweencolumnreverse: {
      flexDirection: 'column-reverse',
      justifyContent: 'space-between',
    },
    columncenter: {
      flexDirection: 'column',
      justifyContent: 'center',
    },

    columnevenly: {
      flexDirection: 'column',
      justifyContent: 'space-evenly',
      alignItems: 'center',
    },

    justycenter: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    rowcenter: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    rowrewerscenter: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row-reverse',
    },
    justyend: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    justyendrewers: {
      flexDirection: 'row-reverse',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },

    justystart: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    justystartrewers: {
      flexDirection: 'row-reverse',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },

    rowtotal: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowSpaceReverse: {
      flexDirection: 'row-reverse',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    textalign: {
      textAlign: 'center',
    },
    alignCenter: {
      alignItems: 'center',
    },
    alignself: {
      alignSelf: 'center',
    },
    selfend: {
      alignSelf: 'flex-end',
    },
    selstart: {
      alignSelf: 'flex-start',
    },
    columnStart: {
      flexDirection: 'column',
      justifyContent: 'flex-start',
    },
    headerTitle: {
      fontSize: 14,
      color: color.black,
      textAlign: 'center',
      alignSelf: 'center',
      flex: 10,
      // fontFamily: boldFont,
      ...medium_Font,
    },
    flexrevers: {
      flexDirection: 'row-reverse',
    },
    flexrow: {
      flexDirection: 'row',
    },
    headerContainer: {
      justifyContent: 'center',
      paddingHorizontal: '2%',
      backgroundColor: color.white,
      height: '60@ms',
      // elevation: 3,
    },
    textfooter: {
      fontSize: 14,
      // color: color.black,
    },

    logoutModalContainer: {
      justifyContent: 'center',
      backgroundColor: color.white,
      width: Width * 0.9,
      alignSelf: 'center',
      borderRadius: 17,
      paddingVertical: '14@vs',
      paddingHorizontal: '5%',
      minHeight: 100,
    },

    logoview: {
      backgroundColor: 'white',
      width: 80,
      height: 80,
      borderRadius: 80,
      justifyContent: 'center',
      alignItems: 'center',
    },

    card: {
      width: '100%',
      height: Height / 1.6,
      backgroundColor: color.white,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      position: 'absolute',
      bottom: 0,
    },

    grayView: {
      width: '95%',
      alignSelf: 'center',
      borderRadius: 12,
      backgroundColor: color.white,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: '8@s',
      paddingVertical: '10@vs',
      height: '60@vs',
      borderColor: color.border,
      borderWidth: 1,
      ...shadow3,
      alignItems: 'center',
    },

    searchCard: {
      backgroundColor: color.white,
      width: '90%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: '42@vs',
      borderRadius: 10,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderBottomWidth: 1,
      alignItems: 'center',
      ...shadow3,
    },

    inputcard: {
      backgroundColor: color.white,
      width: '95%',
      alignSelf: 'center',
      marginVertical: 5,
      paddingHorizontal: 10,
      height: Platform.OS == 'android' ? '38@s' : 42,
      borderRadius: 10,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderWidth: 1,
      alignItems: 'center',
      // ...shadow3,
    },
    pickcard: {
      backgroundColor: color.white,
      width: '95%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: Platform.OS == 'android' ? 40 : 42,
      borderRadius: 20,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderWidth: 1,
      alignItems: 'center',
      // ...shadow3,
    },

    semipickcard: {
      backgroundColor: color.white,
      width: '45%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: Platform.OS == 'android' ? 40 : 42,
      borderRadius: 20,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderWidth: 1,
      alignItems: 'center',
      // ...shadow3,
    },
    sallery: {
      backgroundColor: color.white,
      width: '30%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: Platform.OS == 'android' ? 40 : 42,
      borderRadius: 20,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderWidth: 1,
      alignItems: 'center',
    },
    littlepicker: {
      width: '98%',
      backgroundColor: color.white,
      alignSelf: 'center',
      // marginVertical: 10,
      paddingHorizontal: 10,
      height: Platform.OS == 'android' ? 45 : 42,
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    normalCard: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'space-between',
      borderRadius: 10,
      backgroundColor: color.white,
      marginHorizontal: 5,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
      height: '10%',
      ...shadow3,
    },
    horizontalCard: {
      width: Width / 4.2,
      alignItems: 'center',
      alignSelf: 'center',
      // flexDirection: 'column',
      // justifyContent: 'space-around',
      borderRadius: 10,
      // backgroundColor: color.white,
      marginHorizontal: 8,
      marginVertical: '8@vs',
      // paddingHorizontal: 6,
      paddingVertical: 6,
      // borderColor: color.lightGray,
      // borderWidth: 1,
      // ...shadow3,
    },

    horizontalTabCard: {
      width: Width / 3.4,
      alignItems: 'center',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'space-around',
      borderRadius: 19,
      marginHorizontal: 8,
      height: 30,
      // marginVertical: '6@vs',
      paddingHorizontal: 6,
      // paddingVertical: 6,
      borderColor: color.gray,
      borderWidth: 1,
      ...shadow3,
      backgroundColor: color.white,
    },

    btnCard: {
      backgroundColor: color.searchTextInputBackground,
      width: '95%',
      alignSelf: 'center',
      height: '42@vs',
      borderRadius: 50,
      justifyContent: 'space-between',
      flexDirection: 'row',
      borderColor: color.border,
      borderWidth: 1,
      alignItems: 'center',
    },

    datecard: {
      width: '30%',
      alignSelf: 'flex-end',
      flexDirection: 'row',
      justifyContent: 'space-around',
      borderRadius: 10,
      backgroundColor: color.white,
      marginHorizontal: 5,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
      borderColor: color.border,
      borderWidth: 1,
      ...shadow3,
    },
    card2: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      borderRadius: 10,
      backgroundColor: color.white,
      // marginHorizontal: 5,
      // marginVertical: '8@vs',
      // paddingHorizontal: 6,
      paddingVertical: 6,
      borderColor: color.border,
      borderWidth: 1,
      // ...shadow3,
    },

    nojustycard2: {
      width: '95%',
      alignSelf: 'center',
      borderRadius: 10,
      backgroundColor: color.white,
      paddingVertical: 6,
      borderColor: color.border,
      borderWidth: 1,
      // ...shadow3,
    },

    fullcard: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      borderRadius: 10,
      backgroundColor: color.white,
      marginVertical: '8@vs',
      paddingVertical: 6,
      borderColor: color.border,
      borderWidth: 1,
    },

    cardnoshadow: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      borderRadius: 10,
      backgroundColor: color.white,
      marginHorizontal: 5,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
      borderColor: color.border,
      // borderWidth: 1,
    },
    noShadowcard: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      borderRadius: 10,
      marginHorizontal: 8,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
    },

    columcard: {
      width: '45%',
      backgroundColor: color.white,
      borderRadius: 10,
      marginHorizontal: 9,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
      ...shadow3,
    },

    nobordercard: {
      width: '95%',
      alignSelf: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      borderRadius: 10,
      backgroundColor: color.white,
      marginHorizontal: 5,
      marginVertical: '8@vs',
      paddingHorizontal: 6,
      paddingVertical: 6,
    },

    textmodal: {
      height: Height / 2,
      backgroundColor: color.white,
      borderRadius: 10,
    },

    generalButton: {
      width: '80%',
      borderRadius: 20,
      height: '40@s',
      alignSelf: 'center',
      borderWidth: 2,
      borderColor: color.purple,
      backgroundColor: color.purple,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },

    modalButton: {
      width: '80%',
      borderRadius: 15,
      height: '40@s',
      alignSelf: 'center',
      borderWidth: 1,
      borderColor: color.blue,
      backgroundColor: color.white,
      justifyContent: 'center',
      alignItems: 'center',
    },

    lineview: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '90%',
      alignSelf: 'center',
      // backgroundColor: 'blue',
    },
    line: {
      width: 100,
      height: 2,
      backgroundColor: color.gray,
      borderRadius: 20,
    },
    pickerline: {
      width: 40,
      height: 3,
      backgroundColor: color.gray,
    },
    lableview: {
      width: '90%',
      //  backgroundColor:'lightblue',
      textAlign: 'right',
      alignSelf: 'center',
    },

    input: {
      color: color.black,
      height: Platform.OS == 'android' ? '42@s' : 42,
      // fontFamily: 'Roboto',
      fontSize: 14,
      // color: color.black,
      width: '90%',
      ...reqular_Font,
    },

    codeinput: {
      backgroundColor: color.searchTextInputBackground,
      height: '42@vs',
      borderRadius: 10,
      borderColor: color.gray,
      borderBottomWidth: 1,
      width: '42@vs',
      marginLeft: 2,
      // ...shadow3,
    },

    codeinputcontainer: {
      alignSelf: 'center',
      width: '80%',
      alignItems: 'center',
      justifyContent: 'space-around',
      height: '55@vs',
    },

    modalView: {
      width: '95%',
      height: Height * 0.14,
      backgroundColor: color.white,
      borderRadius: 10,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      // position: 'absolute',
      // bottom: 60,
    },
    cancelmodalbtn: {
      width: '95%',
      height: 40,
      backgroundColor: color.white,
      borderRadius: 10,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      position: 'absolute',
      bottom: 20,
    },
    h2Gray: {
      // fontFamily: mediumFont,
      ...medium_Font,
      textAlign: 'right',
      fontSize: '13@ms',
    },
    ModalContainer: {
      // justifyContent: 'space-between',
      backgroundColor: color.white,
      width: Width,
      alignSelf: 'center',
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      paddingVertical: '14@vs',
      // marginTop: 50,
      minHeight: 100,
      maxHeight: '80%',
      // position:'absolute',
      // bottom:0
    },
    radioButtonContainer: {
      backgroundColor: color.white,
      width: 20,
      height: 20,
    },
    exitview: {
      position: 'absolute',
      bottom: 20,
      width: '100%',
      backgroundColor: color.lightgray3,
      borderWidth: 1,
    },
    indicator: {
      // position: 'absolute',
      alignSelf: 'center',
      // zIndex: 10,
      // left: Width * 0.4,
    },

    boximage: {
      width: '95%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: '50@vs',
      borderRadius: 10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      flexDirection: 'row',
    },
    backimage: {
      marginTop: '5%',
      alignSelf: 'center',
      width: '95%',
      height: '200@vs',
      borderRadius: 10,
      borderWidth: 1,
    },
    lineheight: {
      width: 1,
      height: 25,
      backgroundColor: color.border,
    },
    lnagapp: {
      width: '100%',
      height: 50,
      position: 'absolute',
      bottom: 0,
      borderTopWidth: 1,
      borderTopColor: color.border,
      zIndex: 2,
    },
    circleCheck: {
      width: 18,
      height: 18,
      borderRadius: 20,
      backgroundColor: color.blue,
    },

    badge: {
      width: 18,
      height: 18,
      backgroundColor: 'red',
      borderRadius: 20,
      position: 'absolute',
      left: 12,
      bottom: 10,
      zIndex: 5,
    },
    badgerewers: {
      width: 18,
      height: 18,
      backgroundColor: 'red',
      borderRadius: 20,
      position: 'absolute',
      right: 12,
      bottom: 10,
      zIndex: 5,
    },
    sliderbox: {
      backgroundColor: color.body,
      width: '95%',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      height: 200,
      borderRadius: 10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: color.border,
    },


    mapbox: {
      backgroundColor: color.body,
      width: '95%',
      alignSelf: 'center',
      height: 150,
      borderRadius: 10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: color.border,
      overflow: 'hidden'
    },



    boxbackimage: {
      marginVertical: 0,
      paddingHorizontal: 0,
    },

    circlarrow: {
      width: 30,
      height: 30,
      backgroundColor: '#F8EFFB',
      borderRadius: 30,
    },

    imageitem: {
      width: 90,
      height: 90,
      borderRadius: 10,
      overflow: 'hidden',
    },
    imageitetwo: {
      width: 65,
      height: 65,
      borderRadius: 10,
      overflow: 'hidden',
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      // marginTop: 22,
      backgroundColor: color.modalBackDrop,
      // position:'absolute',
      height: '100%',
    },
    circletwo: {
      width: 25,
      height: 25,
      backgroundColor: color.gray,
      borderRadius: 20,
    },

    boxdetail: {
      width: '45%',
      backgroundColor: color.opacityblue,
      height: '35@vs',
      borderRadius: 19,
      borderColor: color.opacityblue,
      borderWidth: 0,
    },

    tabBox: {
      alignSelf: 'center',
      width: '95%',
      borderBottomColor: 'gray',
      borderBottomWidth: 1,
      height: 50,
    },

    litlebox: {
      width: '30%',
      height: '35@vs',
      backgroundColor: color.searchTextInputBackground,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: color.white,
    },

    freeadbtn: {
      width: '42%',
      borderRadius: 20,
      height: 40,
    },
    profilebtn: {
      width: '42%',
      borderRadius: 20,
      height: 40,
      backgroundColor: color.darkGray3,
      borderColor: color.darkGray3,
    },
    viewaddbtn: {
      width: '90%',
      zIndex: 5,
      position: 'absolute',
      bottom: 20,
    },
    textmodalview: {
      borderBottomWidth: 1,
      borderBottomColor: color.gray,
      height: 70,
      width: '100%',
    },
    scrollview: {
      borderWidth: 1,
      borderColor: color.border,
      width: '95%',
      borderRadius: 10,
    },

    imagescroll: {
      alignSelf: 'center',
      // height: '50%',
      flexDirection: 'row',
      justifyContent: 'space-around',
      flexWrap: 'wrap',
    },

    mapidcardview: {
      width: '48%',
      height: 130,
      // backgroundColor: 'blue',
      marginTop: 10,
      marginBottom: 10,
      borderRadius: 10,
      position: 'relative',
      zIndex: -1,
    },
    imagezoom: {
      position: 'absolute',
      bottom: 5,
      right: 5,
      zIndex: 15,
    },
    backgrbox: {
      height: Height / 2.2,
      overflow: 'visible',
    },

    gradiant: {
      position: 'absolute',
      zIndex: 5,
      bottom: 0,
      height: '100%',
      width: '100%',
      borderBottomLeftRadius: 26,
      borderBottomRightRadius: 26,
    },
    favgradiant: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      height: 35,
    },
    gradiantbox: {
      height: 40,
      position: 'absolute',
      bottom: 40,
      width: '85%',
      alignSelf: 'center',
    },
    gradiantbottombox: {
      height: 40,
      position: 'absolute',
      bottom: 0,
      flexDirection: 'row',
      width: '85%',
    },
    comentimage: {
      backgroundColor: color.gray,
      borderRadius: 50,
      width: 40,
      height: 40,
    },
    checkbox: {
      width: 18,
      height: 18,
      borderRadius: 5,
      borderWidth: 1,
    },
    primaryBox: {
      backgroundColor: color.primaryOpacity,
      height: '8%',
      width: '95%',
      alignSelf: 'center',
      borderRadius: 10,
    },
    bordercircle: {
      width: 18,
      height: 18,
      borderWidth: 2,
      borderRadius: 18,
    },
    circlecheck2: {
      width: 10,
      height: 10,
      borderRadius: 10,
    },
    circlecheck3: {
      width: 12,
      height: 12,
    },
    status: {
      position: 'absolute',
      zIndex: 5,
      justifyContent: 'space-around',
      height: 40,
    },

    map: {
      width: '100%',
      height: '100%',
    },
    imagedrawer: {
      width: '100%',
      height: 100,
      borderBottomWidth: 1,
      borderBottomColor: color.gray,
    },

    viewdrawer: {
      width: '98%',
      alignSelf: 'center',
      marginTop: '10%',
    },
    Creditdrawer: {
      width: '100%',
      height: 50,
      borderBottomWidth: 1,
      borderBottomColor: color.gray,
    },
    boxdrawer: {
      height: 40,
      width: '40%',
      alignSelf: 'flex-end',
    },

    drawertext: {
      position: 'absolute',
      right: '5%',
      top: '10%',
    },

    linepagination: {
      height: 4,
      backgroundColor: color.gray2,
      marginTop: 30 / 2,
    },
    patern: {
      width: 40,
      height: '100%',
      backgroundColor: color.blue,
      position: 'absolute',
    },
    filtercard: {
      minWidth: '20%',
      backgroundColor: color.opacityblue,
      minHeight: 30,
      borderRadius: 5,
    },
    square: {
      backgroundColor: color.white,
      position: 'absolute',
      right: 10,
      bottom: 10,
      width: 25,
      height: 25,
      borderRadius: 10,
    },

    progressBarText: {
      color: 'black',
      alignSelf: 'center',
    },

    videobox: {
      width: '100%',
      height: Height / 4,
    },

    langimage: {
      width: 30,
      height: 30,
    },

    circlepicker: {
      width: 16,
      height: 16,
      borderWidth: 1,
      borderRadius: 50,
      marginHorizontal: 15,
      position: 'absolute',
    },

    favorite: {
      width: '48%',
      height: Height * 0.13,
      margin: 1,
      borderRadius: 18,
      // marginTop: '5%',
      overflow: 'hidden',
    },
    creditdrawer: {
      backgroundColor: color.yellow,
      borderRadius: 20,
      width: '30%',
      height: 30,
    },

    headercustom: {
      width: '90%',
      height: 60,
      position: 'absolute',
      zIndex: 15,
    },
    arrowcustomheader: {
      width: 26,
      height: 26,
      backgroundColor: color.white,
      borderRadius: 30,
    },
    animated: {
      width: '100%',
      height: 480,
      backgroundColor: color.white,
      position: 'absolute',
      bottom: 0,
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      borderWidth: 2,
      borderBottomWidth: 0,
      borderColor: color.gray2,
      zIndex: 10
    },
    solidborder: {
      height: 30,
      borderStyle: 'dashed',
      borderRadius: 1,
      borderWidth: 1,
      borderColor: color.gray2,
    },
    dashedbtn: {
      width: '40%',
      height: 40,
      borderWidth: 1,
      borderRadius: 20,
      borderStyle: 'dashed',
      borderColor: color.gray2,
    },
    pickclose: {
      position: 'absolute',
      top: 20,
      zIndex: 10,
    },
    search: {
      position: 'absolute',
      zIndex: -1,
    },
    searchinput: {
      textAlign: lang == 'fa' ? 'right' : 'left',
    },
    adsbtn: {
      width: '45%',
      borderRadius: 20,
      height: 35,
      backgroundColor: color.white,
      borderColor: color.white,
    },
    searchbox: {
      height: 40,
      borderTopWidth: 1,
      borderTopColor: color.border,
    },

  });

  return {
    Styles,
    Width,
    Height,
  };
};
