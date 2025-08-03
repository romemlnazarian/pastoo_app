import API from '../../Api/Api';
import { GetprofileProps } from '../../PropsType/PropsType';

export const ProfileModel = (
  token: string,
  phone: string,
  callback_success: (data: GetprofileProps | undefined) => void,
  errorcallback: (error: any) => void
) => {
  const api = new API();
  return api.getUserProfile(
    token,
    phone,
    result => {
      callback_success(result)
    },
    error => {
      console.error('ProfileModel in line 16  error >> ', error);
      errorcallback(error);
    },
  );
};