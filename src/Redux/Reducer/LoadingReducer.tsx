type StateObject = {
  loading: boolean | undefined;
  disable: boolean | undefined;
};

const initialState: StateObject = {
  loading: undefined,
  disable: undefined
};

export function Load(state = initialState, action: any) {
  console.log("LoadingReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'LOADING':
      return {
        ...state,
        loading: action.loading,
      };
    case 'DESABLE':
      return {
        ...state,
        disable: action.disable,
      };
    default:
      return state;
  }
}
