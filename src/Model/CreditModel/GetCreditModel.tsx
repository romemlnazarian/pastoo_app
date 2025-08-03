import API from '../../Api/Api';
import { GetofferProps } from '../../PropsType/PropsType';
export const GetCreditModel = (
  lang: string,
  token: string,
  phone: string,
  callback_success: (data: GetofferProps[]) => void,
) => {
  const api = new API();
  return api.getOffer(
    lang,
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

