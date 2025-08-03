import API from '../../Api/Api';
import { businessTabProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store';
import {BusinessCategoryAction} from '../../Redux/Action/BusinessAction';

export const BusinessTabModel = (lang: string, token: string, phone: string, callback_success: (Data: businessTabProps[]) => void, callback_error: (error: any) => void) => {
  const dispatch: any = store.dispatch;
  const api = new API();
  api.ListBusinessCategories(lang, token, phone, BusinessCategories => {
    BusinessCategories.sort((a: { rank: number }, b: { rank: number }) => {
      return b.rank - a.rank;
    });
    dispatch(BusinessCategoryAction(BusinessCategories)); 
    callback_success(BusinessCategories);
  }, error => {
    callback_error(error);
  })
};
