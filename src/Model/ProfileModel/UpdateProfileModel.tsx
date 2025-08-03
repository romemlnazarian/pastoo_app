import API from '../../Api/Api';

export const UpdateProfileModel = (
  name: string,
  lastname: string,
  age: string,
  state: string,
  city: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: any) => void,
  errorcallback: (error: any) => void
) => {
  const api = new API();
  return api.setUserProfile(
    name,
    lastname,
    age,
    state,
    city,
    secretkey,
    user_pastoo,
    result => {
      callback_success(result)
    },
    error => {
      console.error('Update Profile Model in line 29 >> ', error);
      errorcallback(error);
    },
  );
};