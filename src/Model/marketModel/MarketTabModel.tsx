import API from '../../Api/Api';
import { marketTabProps } from '../../PropsType/PropsType';
import { store } from '../../Redux/store/Store'
import { MarketplaceCategoryAction } from '../../Redux/Action/MarketplaceAction';

export const MarketTabModel = (lang: string, token: string, phone: string, callback_success: (Data: marketTabProps[]) => void, callback_error: (error: any) => void) => {
  const dispatch: any = store.dispatch;
  const api = new API();
  api.marketplace_categories(lang, token, phone, MarketplaceCategories => {
    MarketplaceCategories.sort((a: { rank: number }, b: { rank: number }) => {
      return b.rank - a.rank;
    });
    
    dispatch(MarketplaceCategoryAction(MarketplaceCategories));
    callback_success(MarketplaceCategories);
  }, error => {
    callback_error(error);
  })
};
