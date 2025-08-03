import { successProps } from '../../PropsType/PropsType';
import API from '../../Api/Api';

export const JobCreateModel = (
  id: string,
  about_business: string,
  about_job: string,
  advantages: [],
  business: string,
  business_fa: string,
  contact_email: string,
  country: string,
  pay: string,
  title: string,
  title_fa: string,
  type_cooperation: string,
  logo: string,
  lang_level: string,
  skills: [],
  city: string,
  city_fa: string,
  category: string,
  state: string,
  state_fa: string,
  secretkey: string,
  user_pastoo: string,
  callback_success: (data: successProps) => void,
  callback_error: (error: any) => void
) => {
  const api = new API();
  api.setJobs(
    id,
    about_business,
    about_job,
    advantages,
    business,
    business_fa,
    contact_email,
    country,
    pay,
    title,
    title_fa,
    type_cooperation,
    logo,
    lang_level,
    skills,
    city,
    city_fa,
    category,
    state,
    state_fa,
    secretkey,
    user_pastoo,
    job => {
      callback_success(job);
    },
    error => {
      callback_error(error);
    },
  );
};
