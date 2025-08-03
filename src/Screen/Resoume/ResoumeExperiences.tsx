// import React, {FC} from 'react';
// import {View, Text} from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import {Language} from '../../Utils/Language/i18n';
// import Bag from 'react-native-vector-icons/FontAwesome';

// export interface obj {
//   lang: string;
// }
// const ResoumeExperiences: FC<obj> = ({lang}) => {
//   return (
//     <View style={Styles.margintop}>
//       <View
//         style={[
//           Styles.semiwidth,
//           Styles.alignself,
//           lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
//           Styles.margintop,
//         ]}>
//         <Text style={[Styles.h5]}>سه تا پنج سال</Text>
//         <Text style={[Styles.h5, {color: color.gray2}]}>
//           مدت زمان سابقه کاری :
//         </Text>
//       </View>
//       <Text
//         style={[
//           Styles.semiwidth,
//           Styles.alignself,
//           Styles.h5,
//           Styles.margintop,
//           {color: color.gray2},
//         ]}>
//         {Language.work_experience}
//       </Text>
//       <View style={[Styles.inputcard, {borderRadius: 20, height: 35}]}>
//         <Text style={[Styles.h5, {width: '80%'}]}>
//           شرکت دانش بنیان فینیک از سال 95 -96
//         </Text>
//         <View
//           style={[
//             Styles.justycenter,
//             Styles.patern,
//             lang == 'fa'
//               ? {
//                   right: 0,
//                   borderTopRightRadius: 20,
//                   borderBottomRightRadius: 20,
//                 }
//               : {
//                   left: 0,
//                   borderTopLeftRadius: 20,
//                   borderBottomLeftRadius: 20,
//                 },
//           ]}>
//           <Bag name="briefcase" size={18} color={color.white} />
//         </View>
//       </View>
//     </View>
//   );
// };

// export default ResoumeExperiences;
