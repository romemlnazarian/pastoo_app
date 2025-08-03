// import React, {useEffect, useState, useMemo} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import Divider from '../../Components/Divider/divider';
// import {ResoumeListLogic} from '../../Logic/ResoumeLogic/ResoumeListLogic';
// import {Language} from '../../Utils/Language/i18n';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
// import Download from 'react-native-vector-icons/Feather';
// import FastImage from 'react-native-fast-image'

// const ResoumeList = () => {
//   const {lang} = ResoumeListLogic();

//   return (
//     <ScrollView
//       keyboardShouldPersistTaps={'handled'}
//       contentContainerStyle={Styles.container}>
//       <Divider lineColor="transparent" />
//       <TouchableOpacity
//         //   onPress={() => Sobmit(e)}

//         style={[Styles.card2, Styles.betweencolumn]}
//         activeOpacity={0.6}>
//         <View
//           style={[
//             lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
//             // lang == 'fa' ? Styles.rowEnd : Styles.rowStartReverse,
//             {width: '100%'},
//           ]}>
//           <View
//             style={[
//               //   lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
//               Styles.betweencolumn,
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
//             <View>
//               <Text
//                 style={[
//                   Styles.h4,
//                   {
//                     // alignSelf:'flex-end',
//                     color: color.gray2,
//                     textAlign: lang == 'fa' ? 'right' : 'left',
//                   },
//                 ]}>
//                 سه تا پنج سال سابقه کاری
//               </Text>
//             </View>
//           </View>

//           <View style={Styles.imageitetwo}>
//             <FastImage
//               source={require('../../assets/image/user.png')}
//               style={Styles.image}
//               resizeMode={FastImage.resizeMode.stretch}
//             />
//           </View>
//         </View>
//         <View style={[Styles.rowtotalaround, Styles.margintop2]}>
//           <View
//             style={[
//               ,
//               Styles.circlarrow,
//               Styles.justycenter,
//               {backgroundColor: color.purple},
//             ]}>
//             <Download name="download" color={color.white} size={16} />
//           </View>
//           <CustombtnComponent
//             titleStyle={{fontSize: 14, color: color.purple}}
//             btnstyle={{
//               width: '80%',
//               backgroundColor: color.purpleopacity,
//               borderColor: color.purpleopacity,
//               height: 35,
//             }}
//             // onClick={() => onSobmit()}
//             title={Language.details}
//           />
//         </View>
//       </TouchableOpacity>
//       <CustombtnComponent
//         titleStyle={{fontSize: 16, color: color.white}}
//         btnstyle={{width: '90%', position: 'absolute', bottom: 30}}
//         // onClick={() => onSobmit()}
//         title={Language.create_cv}
//       />
//     </ScrollView>
//   );
// };

// export default ResoumeList;
