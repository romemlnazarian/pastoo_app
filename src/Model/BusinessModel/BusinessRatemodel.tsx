import { successProps } from '../../PropsType/PropsType'
import API from '../../Api/Api';

export const BusinessRatemodel = (secretkey: string,
  user_pastoo: string,
  rank: number,
  business_id: string,
  business_user: string,
  callback_success: (data: successProps) => void) => {
  const api = new API();
  api.SetBusinessRank(secretkey,
    user_pastoo,
    rank,
    business_id,
    business_user, el => {
      callback_success(el)
    }, error => {
      console.error(error);
    })

}
