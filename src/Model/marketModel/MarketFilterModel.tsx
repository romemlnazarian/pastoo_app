import Search from '../../Api/Search';
import { JobProps } from '../../PropsType/PropsType';

export const MarketFilterModel = (
  AccessKey: string,
  SecretKey: string,
  SessionToken: string,
  price_min: number,
  price_max: number,
  is_free: boolean,
  country: string,
  state: string,
  city: string,
  lat_min: number,
  lat_max: number,
  long_min: number,
  long_max: number,
  callback_success: (data: JobProps[] | null) => void,
  callback_error: (error: any) => void
) => {
  const api = new Search(SecretKey, SessionToken, AccessKey,);
  api.MarketplaceFilter(
    price_min,
    price_max,
    is_free,
    country,
    state,
    city,
    lat_min,
    lat_max,
    long_min,
    long_max,
    el => {
      if (el !== null) {
        const finalData: JobProps[] = [];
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


