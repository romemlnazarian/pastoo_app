export default class Socket {
  log_enable: boolean = false;
  wsURL!: string;
  ws!: WebSocket;
  connected!: boolean;

  notification: any = {
    type: {
      normal: 'normal',
      push: 'push',
      toast: 'toast',
    },
  };

  action: any = {
    notification: 'notification',
    chat: 'chat',
  };

  constructor(
    username: string,
    baseURL: string,
    onnotification: (type: string, data: any) => void,
    onchat?: (
      type: string,
      date: number,
      title: string,
      summary: string,
      message: string,
    ) => void,
    onmore?: (data: any) => void,
  ) {
    //baseURL sample : >>  "wss://inyfaamsjb.execute-api.ap-southeast-2.amazonaws.com/tester?pastoo_user=user"+Math.round((Math.random()*100));
    this.wsURL = baseURL + '?pastoo_user=' + username;

    let set_connection: any = this.set_connection;
    let get_log_enable: any = this.get_log_enable;

    let action = this.action;
    let on_notification = onnotification;
    let on_chat = onchat;
    let on_more = onmore;

    this.ws = new WebSocket(this.wsURL);

    console.log('wwwsssss===>', this.ws)

    // this.ws.onopen = function () {
    // //   if (get_log_enable()) {
    // //     console.log('Connection is opened (connected...)');
    // //   }
    // //   set_connection(true);
    // };

    this.ws.onmessage = function (evt: any) {
      console.log('addMessageToList', evt.data);
      let message = JSON.parse(evt.data);
      //   if (get_log_enable()) console.log('addMessageToList', message);

      switch (message.action) {
        case action.notification:
          if (get_log_enable()) console.log(message.action);

          if (on_notification != null || on_notification != undefined) {
            console.log('data socket notification', message.data.type, message);
            on_notification(message.data.type, message)
            // on_notification(message.data.type, message.date, message.data.title, message.data.summary, message.data.message)
          }
          break;
        case action.chat:
          if (get_log_enable()) console.log(message.action);

          if (on_chat != null || on_chat != undefined) {
            on_chat(
              message.data.type,
              message.date,
              message.data.title,
              message.data.summary,
              message.data.message,
            );
          }
          break;
        default:
          if (get_log_enable()) console.log(message.action);

          if (on_more != null || on_more != undefined) {
            on_more(message);
          }
          break;
      }
    };

    this.ws.onclose = function () {
      set_connection(false);
      console.log('Connection is closed...');
    };

    this.ws.onerror = function (error: any) {
      console.error(error);
      if (get_log_enable()) console.log('Error occurred, check the console!');
    };
  }

  set_log_enable(val: boolean) {
    this.log_enable = val;
  }
  get_log_enable(): boolean {
    return this.log_enable;
  }
  set_connection(val: boolean) {
    this.connected = val;
  }

  get_connection(): boolean {
    return this.connected;
  }
}
