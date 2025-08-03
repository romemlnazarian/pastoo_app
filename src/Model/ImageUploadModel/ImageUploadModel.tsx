import API from '../../Api/Api';
import { imageuploadProps } from '../../PropsType/PropsType';

export const ImageUploadModel = (token: string, phone: string, callback_success: (data: imageuploadProps) => void) => {
  const api = new API();
  return api.getImagekitToken(
    token,
    phone,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );

};