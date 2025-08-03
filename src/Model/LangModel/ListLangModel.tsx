import API from '../../Api/Api';
import { languageProps } from '../../PropsType/PropsType';

export const ListLangModel = (callback_success: (data: languageProps[]) => void) => {
  const api = new API();
  return api.ListLanguage(
    language => {
      callback_success(language)
    },
    error => {
      console.error(error);
    },
  );

};