// import React, {useState, useMemo} from 'react';
// import {
//   View,
//   TouchableOpacity,
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles,{Height} from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import Divider from '../../Components/Divider/divider';
// import {ResoumeIndexLogic} from '../../Logic/ResoumeLogic/ResoumeIndexLogic';
// import {Language} from '../../Utils/Language/i18n';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
// import Picker from '../../Components/Pickercomponent/Picker';
// import Upload from '../../assets/SVG/uploadImage.svg';
// import {ModalCameraComponent} from '../../Components/ModalComponent/ModalCamera/ModalCameraComponent';
// import {ModalPan} from '../../Components/ModalComponent/ModalCamera/ModalPan';
// import Close from 'react-native-vector-icons/AntDesign';
// import Zoom from 'react-native-vector-icons/Feather';
// import Arrowdown from 'react-native-vector-icons/MaterialIcons';
// import PaginationComponent from '../../Components/PaginationComponent/Pagination';
// import TextInputComponent from '../../Components/TextInputComponent/TextInputComponent';
// import FastImage from 'react-native-fast-image'

// const ResoumeIndex = () => {
//   const {
//     lang,
//     onSobmit,
//     Camera,
//     Galery,
//     Sobmitcamera,
//     Closemodal,
//     visiblemodal,
//     state,
//     filterdata,
//     image,
//     indexval,
//     zoom,
//     visiblemodalpan,
//     cancel,
//     setDiscription,
//     setPhone,
//     setPrice,
//     disable,
//     datememo,
//     datebtn,
//     englishdate,
//   } = ResoumeIndexLogic();

//   const [data, setData] = useState([
//     {id: 1, name: 'مرد'},
//     {id: 2, name: 'زن'},
//   ]);
//   const [data2, setData2] = useState([
//     {id: 1, name: 'دیپلم'},
//     {id: 2, name: 'لیسانس'},
//     {id: 3, name: 'فوق لیسانس'},
//     {id: 4, name: 'دکترا'},,
//   ]);
//   const memoinput = useMemo(() => {
//     return {
//       title: (
//         <TextInputComponent
//           titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//           title={Language.name_last}
//           inputStyle={{textAlign: lang == 'fa' ? 'right' : 'left',width:'100%'}}
//           line={12}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,
//           }}
//           sobmitText={(val: string) => setPhone(val)}
//           maxlength={25}
//           lineheight={false}
//           keyboard="default"
//         />
//       ),
//       phone: (
//         <TextInputComponent
//           title={Language.ad_phone}
//           inputStyle={{textAlign: lang == 'fa' ? 'right' : 'left',width:'100%',}}
//           titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//           line={12}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,

//           }}
//           totalcontainer={Styles.margintop2}
//           // sobmitText={(val: string) => setPhone(val)}
//           maxlength={25}
//           lineheight={false}
//           keyboard="numeric"
//         />
//       ),
//       email: (
//         <TextInputComponent
//           titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//           title={Language.email}
//           inputStyle={{textAlign: lang == 'fa' ? 'right' : 'left',width:'100%'}}
//           line={12}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,
//           }}
//           totalcontainer={Styles.margintop2}
//           sobmitText={(val: string) => setPhone(val)}
//           maxlength={25}
//           lineheight={false}
//           keyboard="default"
//         />
//       ),
//       city: (
//         <TextInputComponent
//           titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//           title={Language.city}
//           inputStyle={{textAlign: lang == 'fa' ? 'right' : 'left',width:'100%'}}
//           line={12}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,
//           }}
//           totalcontainer={Styles.margintop2}
//           sobmitText={(val: string) => setPhone(val)}
//           maxlength={25}
//           lineheight={false}
//           keyboard="default"
//         />
//       ),
//       study: (
//         <TextInputComponent
//           titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//           title={Language.study}
//           inputStyle={{textAlign: lang == 'fa' ? 'right' : 'left',width:'100%'}}
//           line={12}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,
//           }}
//           totalcontainer={Styles.margintop2}
//           sobmitText={(val: string) => setPhone(val)}
//           maxlength={25}
//           lineheight={false}
//           keyboard="default"
//         />
//       ),
//       discription: (
//         <TextInputComponent
//         titleStyle={{width:'90%',textAlign: lang == 'fa' ? 'right' : 'left'}}
//         title={Language.aboutyou}
//           inputStyle={{
//             textAlign: lang == 'fa' ? 'right' : 'left',
//             height: Height / 5,
//             width:'100%',
//           }}
//           placehold={'-  -  -  -  -  -'}
//           containerStyle={{
//             width: '95%',
//             borderRadius: 20,
//             height: Height / 5,
//           }}
//           totalcontainer={Styles.margintop2}
//           sobmitText={(val: string) => setDiscription(val)}
//           maxlength={250}
//           lineheight={false}
//           keyboard="default"
//         />
//       ),
//     };
//   }, []);

//   return (
//     <ScrollView style={Styles.container} keyboardShouldPersistTaps={'handled'}>
//       <Divider lineColor="transparent" />
//       <PaginationComponent index={0}/>
//       <Divider lineColor="transparent" />
//       {/* <Text style={[Styles.h4, Styles.semiwidth, Styles.alignself]}>
//         {lang == 'fa' ? fa.Enter_your_information : en.Enter_your_information}
//       </Text> */}
//       <Divider lineColor="transparent" marginTop={5} />
//       {memoinput.title}
//       <Text
//         style={[
//           Styles.h4,
//           Styles.alignself,
//           Styles.margintop2,
//           {width: '90%'},
//         ]}>
//         {Language.image}
//       </Text>
//       <View
//         style={[
//           Styles.semiwidth,
//           lang == 'fa' ? Styles.rowEnd : Styles.rowStart,
//           Styles.alignself,
//           Styles.margintop2,
//         ]}>
//         <TouchableOpacity onPress={() => Sobmitcamera()} disabled={disable}>
//           <Upload />
//         </TouchableOpacity>
//       </View>
//       <ScrollView contentContainerStyle={[Styles.margintop, Styles.scrollview]}>
//         {state?.map((e, index) => {
//           return (
//             <View key={index} style={[Styles.mapidcardview]}>
//               <TouchableOpacity
//                 onPress={() => filterdata(e)}
//                 style={{
//                   position: 'absolute',
//                   top: 5,
//                   left: 5,
//                   zIndex: 15,
//                 }}>
//                 <Close name="closecircleo" size={25} color={color.purple} />
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={() => zoom(e, index)}
//                 style={Styles.imagezoom}>
//                 <Zoom name="minimize" size={25} color={color.purple} />
//               </TouchableOpacity>
//               <FastImage source={{uri: e}} style={Styles.uploadimage} />
//             </View>
//           );
//         })}
//       </ScrollView>
//       <Divider lineColor="transparent" marginTop={5} />
//       <Text
//         style={[
//           Styles.h4,
//           Styles.alignself,
//           Styles.margintop2,
//           {width: '90%'},
//         ]}>
//         {Language.gender}
//       </Text>
//         <Picker
//           list={data}
//           title={Language.gender}
//           width="100%"
//           onClose={() => console.warn('1')}
//           value={'state'}
//         />
//       <Text
//         style={[
//           Styles.h4,
//           Styles.alignself,
//           Styles.margintop2,
//           {width: '90%'},
//         ]}>
//         {Language.birth}
//       </Text>
//       <TouchableOpacity
//         onPress={() => datebtn()}
//         style={[Styles.inputcard, {borderRadius: 20}]}>
//         <View
//           style={[
//             lang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
//             Styles.alignself,
//             Styles.fullwidth
//           ]}>
//           <Arrowdown
//             name="arrow-drop-down"
//             size={25}
//             color={color.gray2}
//             // style={[lang == 'fa' ? Styles.marginleft2 : Styles.marginright2]}
//           />
//           <Text style={[Styles.h4, {color: color.darkGray}]}>
//             {Language.select}
//           </Text>
//         </View>
//       </TouchableOpacity>
//       {memoinput.phone}
//       {memoinput.email}
//       {memoinput.city}
//       {memoinput.study}
//       <Text
//         style={[
//           Styles.h4,
//           Styles.alignself,
//           {width: '90%'},
//         ]}>
//         {Language.degree}
//       </Text>
//         <Picker
//           list={data2}
//           title={Language.degree}
//           width="100%"
//           onClose={() => console.warn('1')}
//           value={'state'}
//         />
//       {memoinput.discription}
//       <Divider lineColor="transparent" marginTop={5} />
//       <CustombtnComponent
//         titleStyle={{fontSize: 16, color: color.white}}
//         btnstyle={{width: '90%'}}
//         onClick={() => onSobmit()}
//         title={Language.continues}
//       />
//       <Divider lineColor="transparent" marginTop={5} />
//       <ModalPan
//         visiblemodalpan={visiblemodalpan}
//         cancel={() => cancel()}
//         imagepan={image}
//         indexnumber={indexval}
//       />
//       <ModalCameraComponent
//         lang={lang}
//         onclickModalcamera={() => Camera()}
//         onclickModalgalery={() => Galery()}
//         modalVisible={visiblemodal}
//         CloseModal={() => Closemodal()}
//       />
//       {datememo}
//       {englishdate}
//     </ScrollView>
//   );
// };

// export default ResoumeIndex;
