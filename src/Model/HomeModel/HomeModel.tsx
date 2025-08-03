import API from '../../Api/Api';
import { listAdsProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store'

export const SliderAdsModel = (lang: string, Apitoken: string, phone: string, callback_success: (Data: string[]) => void) => {
  const api = new API();
  const dispatch: any = store.dispatch
  api.ListAds(lang, Apitoken, phone, el => {
    let finalData: string[] = [];
    el.map((item: listAdsProps) => {
      let favoritesData: listAdsProps = {
        image: item.image !== undefined || item.image !== '' ? item.image : '',
      };
      finalData.push(item.image)
    });
    callback_success(finalData);
  }, error => {
    console.error(error);
  });
};

