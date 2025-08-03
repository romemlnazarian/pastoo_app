import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { NotificationIndexProps } from '../../Components/RenderComponent/NotificationRender/NotificationIndexProps';
import { NotificationAction } from '../../Redux/Action/NotificationAction';
import PushNotification from "react-native-push-notification";

export const NotificationLogic = () => {
  const { lang, Notifdata } = useRedux();
  const [data, setdata] = useState<NotificationIndexProps[]>(Notifdata);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [permision, setpermision] = useState<boolean>(false)
  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: Language.notification,
      title: false,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  useEffect(() => {
    if (!permision) {
      PushNotification.configure({
        onNotification: function (notification) {
          console.log("NOTIFICATION_orgin:", notification);
        },
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },
        popInitialNotification: true,
        requestPermissions: true,
      })
    } else {
      setpermision(true)
    }

  }, [])

  // useEffect(()=>{
  //   setdata(Notifdata)
  //   // dispatch(NotificationAction(data));
  //   // console.warn('romel',data)
  // },[])

  const sobmit = (item: NotificationIndexProps) => {
    navigation.navigate('notificationdetail', { item: item });
  };
  const sobmitdelete = (item: NotificationIndexProps) => {
    for (let index = 0; index < data.length; index++) {
      if (data[index] === item) {
        data.splice(index, 1);
        setdata([...data]);
        dispatch(NotificationAction(data));
      }
    }
  };

  return {
    lang,
    data,
    sobmit,
    sobmitdelete,
  };
};
