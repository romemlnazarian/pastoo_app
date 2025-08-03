import Search from '../../Api/Search';
import { BusinessElasticProps } from '../../PropsType/PropsType'

export const BusinessSearchModel = (lang: string, AccessKey: string, SecretKey: string, SessionToken: string, val: string, callback_success: (data: BusinessElasticProps[] | null) => void, callback_error: (error: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.searchBusiness(lang, val, Business => {
    callback_success(Business);
  }, error => {
    callback_error(error);
  })
}
