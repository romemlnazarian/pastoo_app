import Search from '../../Api/Search';
import { JobElasticProps } from '../../PropsType/PropsType';

export const JobFilterModel = (
  AccessKey: string,
  SecretKey: string,
  SessionToken: string,
  Title: string,
  Category: string,
  TypeCooperation: string,
  Contry: string,
  State: string,
  City: string,
  callback_success: (data: JobElasticProps[] | null) => void,
  callback_error: (error: any) => void
) => {
  const api = new Search(SecretKey, SessionToken, AccessKey,);
  api.JobsFilter(
    Title,
    Category,
    TypeCooperation,
    Contry,
    State,
    City,
    Jobs => {
      callback_success(Jobs);
    },
    error => {
      callback_error(error);
    },
  );
};
