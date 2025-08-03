import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Language } from '../../Utils/Language/i18n';
import Icon from 'react-native-vector-icons/AntDesign';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { MovieListRenderProps } from '../../Components/RenderComponent/MovieRender/MovieListRenderProps';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { KeboardDismis } from '../../Helpers/KeyboardDismis/KeboardDIsmisFunction'

export const MovieIndexLogic = () => {
    const { lang } = useRedux()
    const navigation = useNavigation();

    useEffect(() => {
        navigation.setOptions({
            title: false,
            arrowright: true,
            pervious: <Icon name="filter" size={26} />,
            Addtext: Language.movie,
            onClick: () => filter(),
        });
    }, []);

    useBackHandler(onBackPress);
    function onBackPress() {
        navigation.goBack()
        return true;
    }

    const filter = () => {
        //   navigation.navigate('other',{screen:'publicfilter',params:{publicitem:moviefilter}})
    }


    const sobmitTab = (item: MovieListRenderProps) => {
        navigation.navigate('moviedetail', { MovieDetail: item })
    }

    return {
        lang,
        sobmitTab,
        KeboardDismis
    }
};
