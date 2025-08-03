import Search from '../../Api/Search';
import { JobElasticProps } from '../../PropsType/PropsType'

export const JobSearchModel = (lang: string, AccessKey: string, SecretKey: string, SessionToken: string, val: string, callback_success: (data: JobElasticProps[] | null) => void, callback_error: (error: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.searchJobs(lang, val, Job => {
    callback_success(Job);
  }, error => {
    console.error(error);
    callback_error(error);
  })

}
