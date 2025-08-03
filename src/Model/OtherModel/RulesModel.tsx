import API from '../../Api/Api';

export const RulesModel = (
  lang: string,
  callback_success: (data: string) => void
) => {
  const api = new API();
  return api.getMobilePolicy(
    lang,
    result => {
      callback_success(result)
    },
    error => {
      console.error(error);
    },
  );
};