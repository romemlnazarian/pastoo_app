// import React, {FC} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import {Language} from '../../Utils/Language/i18n';
// import FastImage from 'react-native-fast-image'

// export interface obj{
//   lang:string
// }

// const ResoumeInformation:FC<obj> = ({lang}) => {
//   return (
//     <View style={Styles.margintop}>
//      <TouchableOpacity
//         //   onPress={() => Sobmit(e)}

//         style={[ Styles.betweencolumn]}
//         activeOpacity={0.6}>
//         <View
//           style={[
//             lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
//             // lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
//             {width: '100%'},
//           ]}>
//           <View
//             style={[
//               Styles.columncenter,
//               //   lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
//               {width: '65%', height: 60},
//             ]}>
//             <Text
//               style={[
//                 Styles.h4,
//                 {
//                   textAlign: lang == 'fa' ? 'right' : 'left',
//                   color: color.black,
//                 },
//               ]}>
//               افشین کنکاش
//             </Text>
//           </View>

//           <View style={Styles.imageitetwo}>
//             <FastImage
//               source={require('../../assets/image/user.png')}
//               style={Styles.image}
//               resizeMode="cover"
//             />
//           </View>
//         </View>
//         </TouchableOpacity>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop]}> 
//            <Text style={[Styles.h5]}>مرد</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.gender} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]} >1376/04/29</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.birth} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]}>09211991074</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.ad_phone} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]}>Afshinkankash@gmail.com</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.email} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]}>سیدنی، استرالیا</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.city} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]}>لیسانس</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.degree} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,lang == 'fa'?Styles.rowtotal:Styles.rowSpaceReverse,Styles.margintop2]}> 
//            <Text style={[Styles.h5,]}>گرافیک</Text>
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.study} :</Text>
//         </View>
//         <View style={[Styles.semiwidth,Styles.alignself,Styles.margintop2]}> 
//            <Text style={[Styles.h5,{color:color.gray2}]}>{Language.discription} :</Text>
//            <Text style={[Styles.h5,]}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد</Text>

//         </View>

//         </View>
//   );
// };

// export default ResoumeInformation;
