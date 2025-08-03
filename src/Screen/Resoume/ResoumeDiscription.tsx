// import React from 'react';
// import {
//   Text,
//   ScrollView,
// } from 'react-native';
// import Styles from '../../Utils/Styles';
// import color from '../../Utils/Color';
// import Divider from '../../Components/Divider/divider';
// import {ResoumeDiscriptionLogic} from '../../Logic/ResoumeLogic/ResoumeDiscriptionLogic';
// import {Language} from '../../Utils/Language/i18n';
// import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
// import FastImage from 'react-native-fast-image'

// const ResoumeSkills = () => {
//   const {lang,} = ResoumeDiscriptionLogic();

//   return (
//     <ScrollView
//       keyboardShouldPersistTaps={'handled'}
//       contentContainerStyle={Styles.container}>
//       <Divider lineColor="transparent" />
//       <FastImage source={require('../../assets/image/resoumebg.png')} style={Styles.alignself}/>
//       <Text style={[Styles.h4,Styles.alignself,Styles.margintop,{color:color.purple}]}>برای پیدا کردن کار خوب، نیاز به رزومه خوب دارید</Text>
//       <Text style={[Styles.h4,Styles.alignself,Styles.margintop,Styles.textalign,Styles.semiwidth]}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد</Text>
//       <CustombtnComponent
//         titleStyle={{fontSize: 16, color: color.white}}
//         btnstyle={{width: '90%', position: 'absolute', bottom: 30}}
//         // onClick={() => onSobmit()}
//         title={Language.continues}
//       />
//     </ScrollView>
//   );
// };

// export default ResoumeSkills;
