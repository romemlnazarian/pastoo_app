import Search from '../../Api/Search';
import { BusinessProps } from '../../PropsType/PropsType'

export const BusinessByIdModel = (AccessKey: string, SecretKey: string, SessionToken: string, id: string, callback_success: (data: BusinessProps[] | null) => void, callback_error: (error: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.BusinessFilterById(id, el => {
    callback_success(el[0]._source);
    return
  }, error => {
    console.error(error);
    callback_error(error)
  })

}