type StateObject = {
  islogin: boolean;
  token: string;
  userPhone: string;


}

const initialState: StateObject = {
  islogin: false,
  token: '',
  userPhone: '',

};

export function Auth(state = initialState, action: any) {
  console.log("AuthReducer in line 19 action >> ", action);
  switch (action.type) {
    case 'USER':
      return {
        ...state,
        token: action.token,
        userPhone: action.userPhone
      };
    case 'LOGIN':
      return {
        ...state,
        islogin: action.islogin,
      };
    case 'LOGOUT':
      return {
        ...state,
        islogin: false,
        token: '',
        userPhone: '',
      };

    default:
      return state;
  }
}