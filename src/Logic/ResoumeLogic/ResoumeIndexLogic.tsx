import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import DatePickerPersion from '../../Helpers/DatePicker';
import color from '../../Utils/Color';
import DatePicker from 'react-native-date-picker'

const options: any = {
  fileName: 'name',
};

export const ResoumeIndexLogic = () => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [visiblemodal, setvisiblemodal] = useState(false);
  const [visiblemodalpan, setvisiblemodalpan] = useState(false);
  const [state, setState] = useState<any[]>([]);
  const [indexval, setindexval] = useState<number | undefined>();
  const [image, setimage] = useState<string | undefined>();
  const [Phone, setPhone] = useState<string | undefined>('');
  const [Price, setPrice] = useState<string | undefined>('');
  const [Discription, setDiscription] = useState<string | undefined>('');
  const [disable, setdisable] = useState<boolean>(false)
  const [datevisible, setdatevisible] = useState<boolean>(false)
  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState<boolean>(false)

  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.create_cv,
      title: false
    });

  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }



  const Camera = () => {
    setvisiblemodal(!visiblemodal);
    launchCamera(options, response => {
      response?.assets?.map(e => {
        setState(el => {
          return [...el, e.uri];
        });
      });
    });
  };

  const Galery = () => {
    setvisiblemodal(!visiblemodal);
    launchImageLibrary(options, response => {
      // console.warn(response);
      response?.assets?.map(e => {
        setState(el => {
          return [...el, e.uri];
        });
      });
    });
  };

  const Sobmitcamera = () => {
    setdisable(!disable)
    setvisiblemodal(!visiblemodal);
  };

  const Closemodal = () => {
    setvisiblemodal(!visiblemodal);
  };


  const filterdata = (val: string) => {
    const array = state?.filter(p => p != val);
    setState(array);
    setdisable(!disable)
  };

  const zoom = (val: string, index: number) => {
    setvisiblemodalpan(!visiblemodalpan);
    setimage(val);
    setindexval(index);
  };


  const cancel = () => {
    setvisiblemodalpan(false);
  };

  const onSobmit = () => {
    navigation.navigate('resoumejob')
  }

  const datememo = useMemo(() => {
    return <DatePickerPersion
      visible={datevisible}
      setSelectedvalue={(e: any) => { console.warn(e) }}
      setShowModule={() => setdatevisible(false)}
    />
  }, [datevisible])


  const englishdate = useMemo(() => {
    return <DatePicker
      title='Date'
      textColor={color.purple}
      mode='date'
      modal
      open={open}
      date={date}
      onConfirm={(date) => {
        setOpen(false)
        setDate(date)
      }}
      onCancel={() => {
        setOpen(false)
      }}
    />
  }, [open])

  const datebtn = () => {
    if (lang == 'fa') {
      setdatevisible(!datevisible)
    } else {
      setOpen(true)
    }
  }

  return {
    lang,
    onSobmit,
    Camera,
    Galery,
    Sobmitcamera,
    Closemodal,
    visiblemodal,
    state,
    filterdata,
    zoom,
    image,
    indexval,
    visiblemodalpan,
    cancel,
    setDiscription,
    setPhone,
    setPrice,
    disable,
    datevisible,
    datememo,
    datebtn,
    englishdate
  };
};
