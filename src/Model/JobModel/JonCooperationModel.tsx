import API from '../../Api/Api';
import { CooperationProps } from '../../PropsType/PropsType'
export const JonCooperationModel = (
  lang: string,
  apitoken: string,
  phone: string,
  callback_success: (data: CooperationProps[]) => void,
  callback_error: (error: any) => void,
) => {
  const api = new API();
  api.jobs_type_ooperation(
    lang,
    apitoken,
    phone,
    jobs_type_ooperation => {
      callback_success(jobs_type_ooperation)
    },
    error => {
      console.error(error);
      callback_error(error);
    });
};
