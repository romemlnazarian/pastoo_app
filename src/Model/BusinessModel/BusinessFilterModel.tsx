import Search from '../../Api/Search';
import { BusinessProps } from '../../PropsType/PropsType';

export const BusinessFilterModel = (
  AccessKey: string,
  SecretKey: string,
  SessionToken: string,
  category: string,
  state: string,
  city: string,
  rank_min: number,
  rank_max: number,
  lat: number,
  long: number,
  callback_success: (data: BusinessProps[] | null) => void,
  callback_error: (error: any) => void
) => {
  const api = new Search(SecretKey, SessionToken, AccessKey,);
  var rom_rank = 4;
  api.BusinessFilter(
    category,
    state,
    city,
    rank_min,
    rank_max,
    lat,
    long,
    el => {
      if (el !== null) {
        const finalData: BusinessProps[] = [];
        el.map((e: any) => {
          finalData.push(e._source)
        })

        callback_success(finalData);
        return
      } else {
        callback_success(null);
      }
    },
    error => {
      console.error(error);
      callback_error(error)
    },
  );
};
