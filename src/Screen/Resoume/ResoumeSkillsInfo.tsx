// import React, {FC} from 'react';
// import {View, Text} from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import {Language} from '../../Utils/Language/i18n';

// export interface obj {
//   lang: string;
// }
// const ResoumeSkillsInfo: FC<obj> = ({lang}) => {
//   return (
//     <View style={Styles.margintop}>
//       <Text
//         style={[
//           Styles.semiwidth,
//           Styles.alignself,
//           Styles.h5,
//           Styles.margintop,
//           {color: color.gray2},
//         ]}>
//         {Language.skills}
//       </Text>
//       <View
//         style={[
//           Styles.semiwidth,
//           Styles.alignself,
//           Styles.rowtotalaround,
//           {flexWrap: 'wrap'},
//         ]}>
//         <View
//           style={[
//             Styles.margintop,
//             Styles.filtercard,
//             Styles.alignCenter,
//             lang == 'fa' ? Styles.rowEnd : Styles.rowEndrevers,
//           ]}>
//           <Text style={[Styles.h5, {color: color.purple}]}>
//             مسلط به امر فروش و مشتری مداری
//           </Text>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default ResoumeSkillsInfo;
