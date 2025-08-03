import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { ToastFunction } from '../../Components/Toast/toast';
import { Language } from '../../Utils/Language/i18n';
import { StyleComponent } from '../../Utils/Styles';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction';
import { RegxName } from '../../Model/DataValidation/DataVaidationRegx';
import { pickerData } from '../../StaticData/StaticData';
import { JobTabModel } from '../../Model/JobModel/JobTabModel';
const options: any = {
  fileName: 'name',
  includeBase64: true,
};
export const FindjobCreateLogic = (route: any) => {
  const { Direction, lang, backHandle, Global, JobCategories, Userphone, Apitoken, dispatch } = useRedux();
  const navigation = useNavigation();

  const { Styles } = StyleComponent();
  const { salerydata } = pickerData()
  const adsjobitem = route?.route?.params?.item

  const [catdata, setcatdata] = useState<any[]>([])
  const [cooperation, setcooperation] = useState<CooperationProps[]>([])
  const [workexperience, setworkexperience] = useState<WorkexperienceProps[]>([])
  const [langlevel, setlanglevel] = useState<LanglevelProps[]>([])
  const [Textinput, setTextinput] = useState<objectinputjob>({
    id: adsjobitem?.id == undefined ? '' : adsjobitem?.id,
    title_fa: adsjobitem?.title_fa == undefined ? '' : adsjobitem?.title_fa,
    title: adsjobitem?.title == undefined ? '' : adsjobitem?.title,
    coop: adsjobitem?.type_cooperation == undefined ? '' : adsjobitem?.type_cooperation,
    category: adsjobitem?.category[1] == undefined ? '' : adsjobitem?.category[1],
    salary: '',
    langlevel: adsjobitem?.lang_level == undefined ? '' : adsjobitem?.lang_level,
    workexperience: '',
    aboutjob: adsjobitem?.about_job == undefined ? '' : adsjobitem?.about_job,
    price: adsjobitem?.pay == undefined ? '' : adsjobitem?.pay,

  });
  const [disable, setdisable] = useState<boolean>(false);
  const [value, setvalue] = useState<string>('');
  const [advantages_value, set_advantages_value] = useState<string>('');

  const [skills, setskills] = useState<string[]>(adsjobitem?.skills == undefined ? [] : adsjobitem?.skills)
  const [advantages, setadvantages] = useState<string[]>(adsjobitem?.advantages == undefined ? [] : adsjobitem?.advantages)

  useBackHandler(onBackPress);
  
  function onBackPress() {
    if (backHandle == true) {
      navigation.navigate('DrawerTab', { screen: 'home' });
      dispatch(BackHandleAction(false));
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  }
  
  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      badge: false,
      Addtext: Language.AddJobs,
    });
  }, []);

  const categorybtn = (val: string) => {
    const catarray = ['all', val]
    inputbtn('category', catarray)
  }

  const inputbtn = (key: string, value: any) => {
    setTextinput((e: any) => {
      return { ...e, [key]: value };
    });
  };
  // type_cooperation_mobile
  useEffect(() => {

    console.log("job creator in line 81 JobCategories >>> ", JobCategories);
    JobTabModel(lang, Apitoken, Userphone,
      category => {
        setcatdata(category);
      },
      error => {

      });

    const finalworkexperience = Global?.const?.work_experience;
    const finalcoopration = Global?.const?.type_cooperation;
    const finalLanglevel = Global?.const?.lang_level;
    console.log("findjob in line 95 finalLanglevel >> ", finalLanglevel);


    setcooperation(finalcoopration?.sort((a: { rank: number }, b: { rank: number }) => { return b.rank - a.rank; }))
    setworkexperience(finalworkexperience?.sort((a: { rank: number }, b: { rank: number }) => { return b.rank - a.rank; }))
    setlanglevel(finalLanglevel?.sort((a: { rank: number }, b: { rank: number }) => { return b.rank - a.rank; }))

  }, [])

  const skilbtn = () => {
    setskills([...skills, value])
    setvalue('')
  }

  const Filter = (val: string) => {
    if (skills.includes(val)) {
      const filtervalue = skills.filter(f => f != val)
      setskills(filtervalue)
    }
  }
  const advantagesbtn = () => {
    setadvantages([...advantages, advantages_value])
    set_advantages_value('')
  }

  const advantagesFilter = (val: string) => {
    if (advantages.includes(val)) {
      const filtervalue = advantages.filter(f => f != val)
      setadvantages(filtervalue)
    }
  }

  const sobmit = () => {

    if (!RegxName.fa.test(Textinput.title_fa)) {

      ToastFunction(
        Language.error,
        Language.persion_name_reg,
        'error',
      );
      return;
    }
    if (!RegxName.en.test(Textinput.title)) {
      ToastFunction(
        Language.error,
        Language.english_name_reg,
        'error',
      );
      return;
    }
    if (Textinput.category.length <= 0) {
      ToastFunction(
        Language.error,
        Language.select_category,
        'error',
      );
      return;
    }
    if (Textinput.salary == "") {
      ToastFunction(
        Language.error,
        Language.select_category, // TODO: select message
        'error',
      );
      return;
    }
    if (Textinput.langlevel == "") {
      ToastFunction(
        Language.error,
        Language.select_category, // TODO: select message
        'error',
      );
      return;
    }
    if (Textinput.workexperience == "") {
      ToastFunction(
        Language.error,
        Language.select_category, // TODO: select message
        'error',
      );
      return;
    }
    if (Textinput.aboutjob == "") {
      ToastFunction(
        Language.error,
        Language.select_category, // TODO: select message
        'error',
      );
      return;
    }

    // if (Textinput.skills.length <= 0) {
    //   ToastFunction(
    //     Language.error,
    //     Language.select_category, // TODO: select message
    //     'error',
    //   );
    //   return;
    // }
    // if (Textinput.advantages.length <= 0) {
    //   ToastFunction(
    //     Language.error,
    //     Language.select_category, // TODO: select message
    //     'error',
    //   );
    //   return;
    // }

    navigation.navigate('furtherinformationjob', { item: Textinput, skills: skills, advantages: advantages, adsjobitem: adsjobitem == undefined ? '' : adsjobitem })

  };

  return {
    Direction,
    lang,
    Styles,
    KeboardDismis,
    disable,
    sobmit,
    inputbtn,
    cooperation,
    workexperience,
    langlevel,
    setvalue,
    value,
    Textinput,
    skills,
    skilbtn,
    Filter,
    salerydata,
    set_advantages_value,
    advantages_value,
    advantages,
    advantagesbtn,
    advantagesFilter,
    catdata,
    categorybtn,
  };
};
