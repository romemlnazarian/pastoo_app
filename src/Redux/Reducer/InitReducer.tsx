import { ageProps, stateProps, cityProps } from '../../PropsType/PropsType';

type StateObject = {
  age: ageProps[] | undefined;
  state: stateProps[] | undefined;
  city: cityProps[] | undefined;
  backHandle: boolean | undefined;
  loadingForLink: boolean | undefined;

}

const initialState: StateObject = {
  age: undefined,
  state: undefined,
  city: undefined,
  backHandle: undefined,
  loadingForLink: undefined
};

export function Init(state = initialState, action: any) {
  console.log("InitReducer in line 21 action >> ", action);
  switch (action.type) {
    case 'AGE':
      return {
        ...state,
        age: action.age,
      };
    case 'STATE':
      return {
        ...state,
        state: action.state,
      };
    case 'CITY':
      return {
        ...state,
        city: action.city,
      };
    case 'BACK_HANDLE':
      return {
        ...state,
        backHandle: action.backHandle,
      };
    case 'LOADING_FOR_LINK':
      return {
        ...state,
        loadingForLink: action.loadingForLink,
      };
    default:
      return state;
  }
}