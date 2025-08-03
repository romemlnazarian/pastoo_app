type StateObject = {
  visiblemodal: boolean | undefined;
  visiblecount: number | undefined;
  backhandler: boolean | undefined;
};

const initialState: StateObject = {
  visiblemodal: undefined,
  visiblecount: undefined,
  backhandler: undefined
};

export function Other(state = initialState, action: any) {
  console.log("OtherReducer in line 14 action >> ", action);
  switch (action.type) {
    case 'VISIBLEMODAL':
      return {
        ...state,
        visiblemodal: action.visiblemodal,
        visiblecount: action.visiblecount,
      };
    default:
      return state;
  }
}
