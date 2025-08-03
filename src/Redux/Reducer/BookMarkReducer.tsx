import { UserFavorites } from '../../PropsType/PropsType';
export interface profileobj {
  bookmark: UserFavorites[] | undefined;
}

const initialState: profileobj = {
  bookmark: undefined

};

export function BookMarkReducer(state = initialState, action: any) {
  console.log("BookMarkReducer in line 12 action >> ", action);
  switch (action.type) {
    case 'BOOKMARK':
      return {
        ...state,
        bookmark: action.bookmark
      };
    default:
      return state;
  }
}