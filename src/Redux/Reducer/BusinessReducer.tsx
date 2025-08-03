import { businessTabProps } from '../../PropsType/PropsType';

type StateObject = {
    BusinessCategories: businessTabProps[] | undefined


}

const initialState: StateObject = {
    BusinessCategories: undefined

};

export function Business(state = initialState, action: any) {
    console.log("BusinessReducer in line 13 action >> ", action);
    switch (action.type) {
        case 'CATEGORY':
            return {
                ...state,
                BusinessCategories: action.BusinessCategories,
            };
        default:
            return state;
    }
}