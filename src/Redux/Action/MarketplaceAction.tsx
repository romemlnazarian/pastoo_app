import { marketTabProps } from '../../PropsType/PropsType';

export const MarketplaceCategoryAction = (data: marketTabProps[] | undefined) => {
    return (dispatch: any,) => {
        dispatch({ type: 'CATEGORY', MarketplaceCategories: data });
    }

}