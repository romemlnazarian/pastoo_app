import { marketTabProps } from '../../PropsType/PropsType';

type StateObject = {
    MarketplaceCategories: marketTabProps[] | undefined
    
}

const initialState: StateObject = {
    MarketplaceCategories: undefined

};

export function Marketplace(state = initialState, action: any) {
    console.log("JobReducer in line 13 action >> ", action);
    switch (action.type) {
        case 'CATEGORY':
            return {
                ...state,
                MarketplaceCategories: action.MarketplaceCategories,
            };
        default:
            return state;
    }
}