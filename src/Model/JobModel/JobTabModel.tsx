import API from '../../Api/Api';
import { businessTabProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store';
import { JobCategoryAction } from '../../Redux/Action/JobAction';

export const JobTabModel = (lang: string, token: string, phone: string, callback_success: (Data: businessTabProps[]) => void, callback_error: (error: any) => void) => {
  const dispatch: any = store.dispatch;
  const api = new API();
  api.ListBusinessCategories(lang, token, phone, JobCategories => {
    JobCategories.sort((a: { rank: number }, b: { rank: number }) => {
      return b.rank - a.rank;
    });
    dispatch(JobCategoryAction(JobCategories));
    callback_success(JobCategories);
  }, error => {
    console.error(error);
    callback_error(error);
  })
};
