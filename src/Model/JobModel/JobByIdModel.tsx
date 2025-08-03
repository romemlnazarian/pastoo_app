import Search from '../../Api/Search';
import { JobElasticProps } from '../../PropsType/PropsType'

export const JobByIdModel = (AccessKey: string, SecretKey: string, SessionToken: string, id: string, callback_success: (data: JobElasticProps[]) => void, callback_error: (data: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.JobsFilterById(id, Job => {
    callback_success(Job);
    return
  }, error => {
    callback_error(error);
  })

}