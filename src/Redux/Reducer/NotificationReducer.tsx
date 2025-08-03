import { NotificationProps } from "../../PropsType/PropsType";

export interface obj {
  notifdata: NotificationProps[] | undefined;
}

const initialState: obj = {
  notifdata: undefined,
};

export const Notif = (state = initialState, action: any) => {
  console.log("NotificationReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'NOTIFICATION':
      return {
        ...state,
        notifdata: action.notifdata,
      };
    default:
      return state;
  }
};
