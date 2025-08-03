import API from '../../Api/Api';
import { CreditHistoryProps } from '../../PropsType/PropsType';
export const CreditHistoryModel = (
  token: string,
  phone: string,
  callback_success: (data: CreditHistoryProps[]) => void,
) => {
  const api = new API();
  return api.getUserCreditHistory(
    token,
    phone,
    result => {
      callback_success(result);
    },
    error => {
      console.error(error);
    },
  );
};
 