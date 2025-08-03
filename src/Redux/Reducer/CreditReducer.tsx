import { GetofferProps } from '../../PropsType/PropsType';
export interface profileobj {
  getoffer: GetofferProps[] | undefined;
}

const initialState: profileobj = {
  getoffer: undefined

};

export function CreditReducer(state = initialState, action: any) {
  console.log("CreditReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'CREDIT':
      return {
        ...state,
        getoffer: action.getoffer
      };
    default:
      return state;
  }
}