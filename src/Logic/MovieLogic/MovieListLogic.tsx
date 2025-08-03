import React, { useEffect, useState } from 'react';
import { useRedux } from '../../Redux/useRedux/useRedux';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { BackHandleAction } from '../../Redux/Action/InitAction';
import { useNavigation } from '@react-navigation/native';

export const MovieListLogic = (route: any) => {
    const { Global, backHandle, dispatch } = useRedux();
    const [url, seturl] = useState<string>("");
    const navigation = useNavigation();
    
    useEffect(() => {

        seturl(Global.urls.screen.movie);
    }, []);
    useBackHandler(onBackPress);
    function onBackPress() {
        if (backHandle == true) {
            navigation.navigate('DrawerTab', { screen: 'home' });
            dispatch(BackHandleAction(false));
            return true;
        } else {
            navigation.goBack();
            return true;
        }
    }
    return {
        url
    };
};
