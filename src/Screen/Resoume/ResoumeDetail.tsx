// import React, {useMemo} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import {ResoumeDetailLogic} from '../../Logic/ResoumeLogic/ResoumeDetailLogic';
// import {Language} from '../../Utils/Language/i18n';
// import ResoumeInformation from './ResoumeInformation';
// import ResoumeExperiences from './ResoumeExperiences';
// import ResoumeSkillsInfo from './ResoumeSkillsInfo';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent'
// import Download from 'react-native-vector-icons/Feather';


// const ResoumeDetail = () => {
  
//   const {lang, changepagebtn, changepage} = ResoumeDetailLogic();
//   const btn = useMemo(() => {
//     return {
//       edit: <CustombtnComponent
//       titleStyle={{fontSize: 14,color:color.white}}
//       btnstyle={{width: '60%',borderRadius:20,height:35,}}
//       // onClick={()=>Sobmit()}
//       title={Language.edit}
//     />,
//       dowload: <CustombtnComponent
//       titleStyle={{fontSize: 14,color:color.purple}}
//       btnstyle={{width: '35%',borderRadius:20,height:35,backgroundColor:color.purpleopacity,borderColor:color.purpleopacity}}
//       // onClick={()=>setmodalVisible(!modalVisible)}
//       title={Language.download}
//       icon={ <Download name="download" color={color.purple} size={16} /> }
//     />,
//     }
//   }, [])
//   return (
//     <ScrollView contentContainerStyle={[Styles.container,]}>
//       <View style={[Styles.card2]}>
//         <View
//           style={[
//             lang == 'fa' ? Styles.rowtotalaround : Styles.rowtotalaroundrevers,
//             Styles.tabBox,
//             Styles.alignCenter,
//             Styles.fullwidth,
//             {borderBottomColor: color.gray},
//           ]}>
//           <TouchableOpacity
//             onPress={() => changepagebtn('skills')}
//             style={[
//               Styles.justycenter,

//               lang == 'fa' ? Styles.marginright : Styles.marginleft,
//               {
//                 width: '35%',
//                 height: 50,
//                 borderBottomWidth: changepage == 'skills' ? 2 : 0,
//                 borderBottomColor:
//                   changepage == 'skills' ? color.purple : 'none',
//               },
//             ]}>
//             <Text
//               style={[
//                 Styles.h3,
//                 {color: changepage == 'skills' ? color.purple : color.gray2},
//               ]}>
//               {Language.skills}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => changepagebtn('experiences')}
//             style={[
//               Styles.justycenter,
//               {
//                 height: 50,
//                 width: '35%',
//                 borderBottomWidth: changepage == 'experiences' ? 2 : 0,
//                 borderBottomColor:
//                   changepage == 'experiences' ? color.purple : color.gray2,
//               },
//             ]}>
//             <Text
//               style={[
//                 Styles.h4,
//                 {
//                   color:
//                     changepage == 'experiences' ? color.purple : color.gray2,
//                 },
//               ]}>
//               {Language.experiences}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => changepagebtn('information')}
//             style={[
//               Styles.justycenter,
//               {
//                 height: 50,
//                 width: '35%',
//                 borderBottomWidth: changepage == 'information' ? 2 : 0,
//                 borderBottomColor:
//                   changepage == 'information' ? color.purple : color.gray2,
//               },
//             ]}>
//             <Text
//               style={[
//                 Styles.h4,
//                 {
//                   color:
//                     changepage == 'information' ? color.purple : color.gray2,
//                 },
//               ]}>
//               {Language.information}
//             </Text>
//           </TouchableOpacity >
//         </View>
//         {changepage == 'information' ? (
//           <ResoumeInformation lang={lang} />
//         ) : changepage == 'experiences' ? (
//           <ResoumeExperiences lang={lang} />
//         ) : (
//           <ResoumeSkillsInfo lang={lang}/>
//         )}
//       </View>
//       <View style={[Styles.semiwidth,Styles.alignself, lang=='fa'?Styles.rowtotal:Styles.rowSpaceReverse,{position:'absolute',bottom:20}]}>
//         {btn.dowload}
//         {btn.edit}
//         </View>
//     </ScrollView>
//   );
// };

// export default ResoumeDetail;
