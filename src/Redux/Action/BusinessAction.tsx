import { businessTabProps } from '../../PropsType/PropsType';

export const BusinessCategoryAction = (data: businessTabProps[] | undefined) => {
    return (dispatch: any,) => {
        dispatch({ type: 'CATEGORY', BusinessCategories: data });
    }

}