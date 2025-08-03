import Search from '../../Api/Search';
import { MarketplaceElasticProps } from '../../PropsType/PropsType'

export const MarketSearchModel = (AccessKey: string, SecretKey: string, SessionToken: string, val: string, callback_success: (data: MarketplaceElasticProps[] | null) => void, callback_error: (error: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.searchMarketplace(val, Marketplace => {
    console.log('Market Search Model in line 9 Marketplace >> ', Marketplace)
    callback_success(Marketplace)
  }, error => {
    console.error(error);
    callback_error(error);
  })

}
