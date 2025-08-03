// import React from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import Divider from '../../Components/Divider/divider';
// import {ResoumeSkillsLogic} from '../../Logic/ResoumeLogic/ResoumeSkillsLogic';
// import {Language} from '../../Utils/Language/i18n';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
// import PaginationComponent from '../../Components/PaginationComponent/Pagination';
// import Icon from 'react-native-vector-icons/AntDesign';

// const ResoumeSkills = () => {
//   const {lang, memoinput, textvalue, onSobmit, value,Filter} = ResoumeSkillsLogic();

//   return (
//     <ScrollView
//       keyboardShouldPersistTaps={'handled'}
//       contentContainerStyle={Styles.container}>
//       <Divider lineColor="transparent" />
//       <PaginationComponent index={2} />
//       <Divider lineColor="transparent" />
//       <Text style={[Styles.h4, Styles.semiwidth, Styles.alignself,lang=='fa'?Styles.textright:Styles.textleft]}>
//         مهارت هایی فردی و کاری خود را اضافه کنید
//         {/* {lang == 'fa' ? fa.Enter_your_information : en.Enter_your_information} */}
//       </Text>
//       <Divider lineColor="transparent" marginTop={1} />
//         {memoinput.title}
//       <CustombtnComponent
//         titleStyle={{fontSize: 16, color: color.white}}
//         btnstyle={{width: '90%', position: 'absolute', bottom: 30}}
//         onClick={() => onSobmit()}
//         title={Language.confirm}
//       />
//       <View
//         style={[
//           Styles.semiwidth,
//           Styles.alignself,
//           Styles.rowtotalaround,
//           {flexWrap: 'wrap'},
//         ]}>
//         {textvalue.map(e => (
//           <View
//             style={[
//               Styles.margintop2,
//               Styles.filtercard,
//               Styles.alignCenter,
//               lang == 'fa'?Styles.rowEnd:Styles.rowEndrevers
//             ]}>
//             <Text
//               style={[
//                 Styles.h5,
//                 lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2,
//                 {color:color.blue}
//               ]}>
//               {e}
//             </Text>
//             <TouchableOpacity onPress={()=>Filter(e)}>
//             <Icon
//               name="closecircle"
//               size={16}
//               color={color.blue}
//               style={lang == 'fa' ? Styles.paddingright2 : Styles.paddingleft2}
//             />
//             </TouchableOpacity>
        
//           </View>
//         ))}
//       </View>

//       <Divider lineColor="transparent" marginTop={5} />
//     </ScrollView>
//   );
// };

// export default ResoumeSkills;
