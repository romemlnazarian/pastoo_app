import API from '../../Api/Api';

export const CiticsModel = (
  criticism: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: any) => void
) => {
  const api = new API();
  return api.setUserCriticism(
    criticism,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );
};