import React, { useEffect } from 'react';
import { ToastFunction } from '../../Components/Toast/toast';
import PushNotification from 'react-native-push-notification';
import Socket from '../../Api/Socket';
import { Language } from '../../Utils/Language/i18n';
import { NotificationAction } from '../../Redux/Action/NotificationAction';
export const Notification = (

  Userphone: string,
  callback: (data: object) => void,
) => {



  const on_chat = (
    type: string,
    date: number,
    title: string,
    summary: string,
    message: string,
  ) => {
    console.log('on Chat (type) >>> ', type);
    console.log('on Chat (date) >>> ', date);
    console.log('on Chat (tile) >>> ', title);
    console.log('on Chat (message) >>> ', message);
  };

  const on_more = (data: any) => {
    console.log('On web socket receive any message >>> ', data);
  };

  const createchanell = () => {
    PushNotification.createChannel(
      { channelId: 'test', channelName: 'test-name' },
      e => {
        console.log('notification ====>>>>>', e);
      },
    );
  };

  createchanell();
  const on_notification = (
    type: string,
    data: any,
  ): void => {
    console.log('on Notification (type) >>> ', type);
    console.log('on Notification (date) >>> ', data);

    if (type == 'normal') {
    } else if (type == 'push') {
      PushNotification.localNotification({
        channelId: 'test',
        title: data.data.title,
        message: data.data.summary
      })
    } else {
      ToastFunction(Language.info, data.data.message, 'info');
    }
  };
  var baseURL =
    'wss://inyfaamsjb.execute-api.ap-southeast-2.amazonaws.com/tester';
  console.log('ws connection');
  const ws = new Socket(Userphone, baseURL, on_notification, on_chat, on_more);
  const setconn = ws.set_connection(true);
  const getconn = ws.get_connection();
  console.log('connected===>>>>', getconn);
};
