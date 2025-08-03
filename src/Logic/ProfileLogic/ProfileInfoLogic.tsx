import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { pickerData } from '../../StaticData/StaticData';
import { UpdateProfileModel } from '../../Model/ProfileModel/UpdateProfileModel';
import { ProfileDeleteModel } from '../../Model/ProfileModel/ProfileDeleteModel';
import { LoginAction } from '../../Redux/Action/AuthAction';
import { UserProfileAction } from '../../Redux/Action/UserProfileAction';
import { ListCityModel } from '../../Model/AuthModel/RegisterModel';
import { cityProps, stateProps } from '../../PropsType/PropsType';

const { agegroupstaticdata } = pickerData();

export const ProfileInfoLogic = (props: any) => {
  const { Direction, lang, Apitoken, Userphone, profile, statedata, dispatch } = useRedux();
  const item = profile;
  const navigation = useNavigation();
  const [hide, sethide] = useState<boolean>(false);
  const [hidecity, sethidecity] = useState<boolean>(true);
  const [disable, setdisable] = useState<boolean>(false);
  const [visible, setvisible] = useState<boolean>(false);
  const [StateData, setStateData] = useState<stateProps[]>([]);
  const [cityData, setDatacity] = useState<cityProps[]>([]);
  const [name, setname] = useState<string>('');
  const [lastname, setlastname] = useState<string>('');
  const [age, setage] = useState<string>('');
  const [country, setcountry] = useState<string>('');
  const [city, setcity] = useState<string>('');
  const [Title, setTitle] = useState<string>('');
  const [changebtn, setchangebtn] = useState<boolean>(false);
  const [StateName, setStateName] = useState<string>('');
  const [CityName, setCityName] = useState<string>('');


  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.information,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }
  useEffect(() => {
    console.log("profile item >> ", item);

    var StateList: [{ label: string; }] = statedata.filter((state: { name: string; }) => state?.name == item?.state);
    var tempStateName = StateList[0]?.label;
    setStateName(tempStateName);

    ListCityModel(lang, item?.state, success => {
      setDatacity(success);
      var cityList: [{ label: string; }] = success.filter((city: { name: string; }) => city?.name == item?.city);
      var tempCityName = cityList[0]?.label;
      setCityName(tempCityName);
    });

    setStateData(statedata);

  }, [])

  useEffect(() => {
    if (
      name !== '' ||
      lastname !== '' ||
      age !== '' ||
      country !== ''
    ) {
      setchangebtn(true);
      setTitle(Language.profileSave)
    } else {
      setchangebtn(false);
      setTitle(Language.delete)
    }
  }, [name, lastname, age, country]);

  const Morebtn = () => {
    sethide(!hide);
    sethidecity(!hidecity);
    setcity('');
  };

  const selectCity = (val: string) => {
    dispatch(LoadingAction(true));
    setcountry(val);
    ListCityModel(lang, val, success => {
      setDatacity(success);
      dispatch(LoadingAction(false));
      sethidecity(true);
    });
  };

  const editbtn = () => {
    if (changebtn == true) {
      dispatch(LoadingAction(true));
      UpdateProfileModel(
        name == '' ? item.name : name,
        lastname == '' ? item.lastname : lastname,
        age == '' ? item.age : age,
        country == '' ? item.state : country,
        city == '' ? item.city : city,
        Apitoken,
        Userphone,
        success => {
          dispatch(LoadingAction(false));
          dispatch(UserProfileAction(success))
          // navigation.navigate('DrawerTab', { screen: 'home' });
        },
        error => {
          console.error(error);
        }
      );

    } else {
      setvisible(!visible)
    }
  };

  const DeleteAcountbtn = () => {
    dispatch(LoadingAction(true));
    ProfileDeleteModel(Apitoken, Userphone, async () => {
      dispatch(LoadingAction(false));
      await dispatch(LoginAction(false))
      navigation.navigate('Login', { screen: 'Login' });
    }, error => {
      console.error(error);
    })
  }

  return {
    Direction,
    lang,
    hide,
    StateData,
    hidecity,
    cityData,
    age,
    country,
    city,
    Morebtn,
    selectCity,
    setage,
    setcity,
    disable,
    item,
    setname,
    setlastname,
    editbtn,
    changebtn,
    agegroupstaticdata,
    visible,
    setvisible,
    DeleteAcountbtn,
    Title,
    StateName,
    CityName,
  };
};
