import React, { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { useBackHandler } from './Backhandler';

export const ExitApp = () => {
  const [exit, setexit] = useState<boolean>(false);

  useBackHandler(onBackPress);
  function onBackPress() {
    setexit(true);
    return true;
  }

  const exitapp = useCallback(() => {
    BackHandler.exitApp();
  }, []);
  const Noexitapp = useCallback(() => {
    setexit(false);
  }, []);

  return {
    exit,
    setexit,
    exitapp,
    Noexitapp,
  };
};
