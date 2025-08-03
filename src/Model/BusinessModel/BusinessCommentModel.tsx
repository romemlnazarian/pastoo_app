import { successProps, BusinessComment } from '../../PropsType/PropsType';
import API from '../../Api/Api';

export const BusinessCommentModel = (
  lang: string,
  secretkey: string,
  user_pastoo: string,
  comment: BusinessComment,
  business_id: string,
  business_user: string,
  callback_success: (data: successProps) => void,
) => {
  console.log(comment, business_id, business_user)
  const api = new API();
  api.SetBusinessComment(
    lang,
    secretkey,
    user_pastoo,
    comment,
    business_id,
    business_user,
    BusinessComment => {
      callback_success(BusinessComment);
    },
    error => {
      console.error(error);
    },
  );
};
