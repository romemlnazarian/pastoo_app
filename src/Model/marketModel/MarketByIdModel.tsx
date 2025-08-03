import Search from '../../Api/Search';

export const MarketByIdModel = (AccessKey: string, SecretKey: string, SessionToken: string, id: string, callback_success: (data: any) => void, callback_error: (error: any) => void) => {
  const api = new Search(SecretKey, SessionToken, AccessKey);
  api.MarketplaceFilterById(id, Marketplace => {
    callback_success(Marketplace[0]);
    return
  }, error => {
    console.error(error);
    callback_error(error);
  })

}