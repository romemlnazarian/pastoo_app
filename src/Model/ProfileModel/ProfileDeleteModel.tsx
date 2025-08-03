import API from '../../Api/Api';

export const ProfileDeleteModel = (
  token: string,
  phone: string,
  callback_success: (data: any) => void,
  errorcallback: (error: any) => void
) => {
  const api = new API();
  return api.deletetUser(
    token,
    phone,
    result => {
      callback_success(result)
    },
    error => {
      console.error('Profile Delete Model in line 15 >> ', error);
      errorcallback(error);
    },
  );
};