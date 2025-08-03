type StateObject = {
  Language: string;
  Direction: string;

}

const initialState: StateObject = {
  Language: 'en',
  Direction: 'left'
};

export function Lang(state = initialState, action: any) {
  console.log("LanuageReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'LANGUAGE':
      return {
        ...state,
        Language: action.Language,
      };
    case 'DIRECTION':
      return {
        ...state,
        Direction: action.Direction,
      };
    default:
      return state;
  }
}
