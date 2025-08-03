import { businessTabProps } from '../../PropsType/PropsType';

type StateObject = {
    JobCategories: businessTabProps[] | undefined
    
}

const initialState: StateObject = {
    JobCategories: undefined

};

export function Job(state = initialState, action: any) {
    console.log("JobReducer in line 13 action >> ", action);
    switch (action.type) {
        case 'CATEGORY':
            return {
                ...state,
                JobCategories: action.JobCategories,
            };
        default:
            return state;
    }
}