import { GLobalProps } from '../../PropsType/PropsType';
export interface profileobj {
  global: GLobalProps | undefined;
  country: string;
}

const initialState: profileobj = {
  global: undefined,
  country: 'AU'
};

export function Global(state = initialState, action: any) {
  console.log("GlobalReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'GLOBAL':
      return {
        ...state,
        global: action.global
      };
      case 'COUNTRY':
      return {
        ...state,
        country: action.country
      };
    default:
      return state;
  }
}