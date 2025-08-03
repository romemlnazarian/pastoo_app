// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import Divider from '../../Components/Divider/divider';
// import {ResoumeJobLogic} from '../../Logic/ResoumeLogic/ResoumeJobLogic';
// import {Language} from '../../Utils/Language/i18n';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
// import Picker from '../../Components/Pickercomponent/Picker';
// import PaginationComponent from '../../Components/PaginationComponent/Pagination';
// import Bag from 'react-native-vector-icons/FontAwesome';

// const ResoumeJob = () => {
//   const {lang, memoinput,textvalue,Sobmit,value,onSobmit} = ResoumeJobLogic();
//   console.warn(value)
//   const [data, setData] = useState([
//     {id: 1, name: '3 سال'},
//     {id: 2, name: '5 سال'},
//   ]);

//   return (
//     <ScrollView
//       keyboardShouldPersistTaps={'handled'}
//       contentContainerStyle={Styles.container}>
//       <Divider lineColor="transparent" />
//       <PaginationComponent index={1} />
//       <Divider lineColor="transparent" />
//       <Text style={[Styles.h4, Styles.halfwidth, Styles.alignself,lang=='fa'?Styles.textright:Styles.textleft]}>
//         سوابق کاری خود را اضافه کنید
//       </Text>
//       <Divider lineColor="transparent" marginTop={1} />

//       <Text
//         style={[
//           Styles.h4,
//           Styles.alignself,
//           Styles.margintop2,
//           lang=='fa'?Styles.textright:Styles.textleft,
//           {width: '90%'},
//         ]}>
//         مدت زمان سابقه کاری
//         {/* {lang == 'fa' ? fa.image : en.image} */}
//       </Text>

//         <Picker
//           list={data}
//           title={'مدت زمان سابقه کاری'}
//           //   title={lang == 'fa' ? fa.gender : en.gender}
//           width="100%"
//           onClose={() => console.warn('1')}
//           value={'state'}
//         />
//       <Divider lineColor="transparent" marginTop={1} />

//       {memoinput.title}
//       <CustombtnComponent
//         titleStyle={{fontSize: 16, color: color.white}}
//         btnstyle={{width: '90%', position: 'absolute', bottom: 30}}
//         onClick={() => onSobmit()}
//         title={Language.continues}
//       />
       
//        {textvalue.map(e=>
//             <View style={[Styles.searchCard, {borderRadius: 20,height:40}]}>
//             <Text style={[Styles.h4,lang=='fa'?{paddingRight:'12%'}:{paddingLeft:'12%'},{width:'80%'}]}>{e}</Text>
//           <View
//             style={[
//               Styles.justycenter,
//               Styles.patern,
//               lang == 'fa'
//                 ? {
//                     right: 0,
//                     borderTopRightRadius: 20,
//                     borderBottomRightRadius: 20,
//                   }
//                 : {
//                     left: 0,
//                     borderTopLeftRadius: 20,
//                     borderBottomLeftRadius: 20,
//                   },
//             ]}>
//                 <Bag name="briefcase" size={20} color={color.white} />
//           </View>
//         </View>
//     )}
 
//       <Divider lineColor="transparent" marginTop={5} />
//     </ScrollView>
//   );
// };

// export default ResoumeJob;
