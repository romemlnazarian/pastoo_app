import { businessTabProps } from '../../PropsType/PropsType';

export const JobCategoryAction = (data: businessTabProps[] | undefined) => {
    return (dispatch: any,) => {
        dispatch({ type: 'CATEGORY', JobCategories: data });
    }

}