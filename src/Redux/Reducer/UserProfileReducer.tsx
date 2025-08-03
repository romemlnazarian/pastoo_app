import { GetprofileProps } from '../../PropsType/PropsType';

export interface profileobj {
  userProfile: GetprofileProps | undefined;
}

const initialState: profileobj = {
  userProfile: undefined

};

export function UserProfile(state = initialState, action: any) {
  console.log("UserProfileReducer in line 13 action >> ", action);
  switch (action.type) {
    case 'USERPROFILE':
      return {
        ...state,
        userProfile: action.userProfile
      };
    default:
      return state;
  }
}