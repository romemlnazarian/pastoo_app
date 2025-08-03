export interface objProps {
  access_key: string | undefined;
  secret_key: string | undefined;
  session_token: string | undefined;
}
const initialState: objProps = {
  access_key: undefined,
  secret_key: undefined,
  session_token: undefined,
};

export const SearchToken = (state = initialState, action: any) => {
  console.log("SearchTokenReducer in line 13 action >> ", action);
  switch (action.type) {
    case 'SEARCHTOKEN':
      return {
        ...state,
        access_key: action.access_key,
        secret_key: action.secret_key,
        session_token: action.session_token,
      };
    default:
      return state;
  }
};
