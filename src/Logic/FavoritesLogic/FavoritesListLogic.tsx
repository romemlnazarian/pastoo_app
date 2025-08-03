import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { UserFavorites } from '../../Model/FavoritesModel/UserFavorites';
import { MyAdsProps, MarketfavoriteProps } from '../../PropsType/PropsType';
import { LoadingAction } from '../../Redux/Action/LoadingAction';
import { BusinessByIdModel } from '../../Model/BusinessModel/BusinessByIdModel';
import { JobByIdModel } from '../../Model/JobModel/JobByIdModel';
import { MarketByIdModel } from '../../Model/marketModel/MarketByIdModel';

export const FavoritesListLogic = () => {
  const { Direction, lang, Apitoken, Userphone, AccessKey, SecretKey, SessionToken, dispatch } = useRedux();
  const navigation = useNavigation();
  const [changepage, setchangepage] = useState<string>('company');
  const [databusiness, setdatabusiness] = useState<MyAdsProps[]>();
  const [datajob, setdatajob] = useState<any[]>();
  const [datamarket, setdatamarket] = useState<MarketfavoriteProps[]>();

  useEffect(() => {
    navigation.setOptions({
      title: false,
      arrowright: true,
      Addtext: Language.favorite,
    });
  }, []);

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack();
    return true;
  }

  useEffect(() => {
    dispatch(LoadingAction(true));
    UserFavorites(Apitoken, Userphone, result => {
      console.log('FavoritesListLogic in line 37 resualt', result)

      dispatch(LoadingAction(false));
      setdatabusiness(result.business);
      setdatajob(result.job);
      setdatamarket(result.marketplace);

    });
  }, []);

  const changepagebtn = (item: string) => {
    setchangepage(item);
  };

  const Sobmitjob = (item: MyAdsProps) => {
    JobByIdModel(
      AccessKey,
      SecretKey,
      SessionToken,
      item.jobs.id,
      result => {
        navigation.navigate('findjob', {
          screen: 'findjobDetail',
          params: { dataitem: result },
        });
      },
      error => {
        console.error('FavoritesListLogic >>', error);
      },
    );
  };

  const Sobmitbusiness = (item: MyAdsProps) => {
    BusinessByIdModel(
      AccessKey,
      SecretKey,
      SessionToken,
      item.business.id,
      result => {
        navigation.navigate('business', {
          screen: 'businessDetail',
          params: { businessItem: result },
        });
      },
      error => {
        console.error('FavoritesListLogic >>', error);
      },
    );
  };

  const Sobmitmarket = (item: MyAdsProps) => {
    MarketByIdModel(
      AccessKey,
      SecretKey,
      SessionToken,
      item.marketplace.id,
      result => {
        navigation.navigate('market', {
          screen: 'marketdetail',
          params: { itemMarket: result._source },
        });
      },
      error => {
        console.error('FavoritesListLogic >>', error);

      },
    );
  };

  return {
    Direction,
    lang,
    Sobmitjob,
    changepagebtn,
    changepage,
    Sobmitbusiness,
    databusiness,
    datajob,
    datamarket,
    Sobmitmarket
  };
};
