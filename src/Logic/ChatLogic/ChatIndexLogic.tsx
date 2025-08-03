import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { Player, Recorder } from '@react-native-community/audio-toolkit';

export const ChatIndexLogic = () => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const navigation = useNavigation();
  const [val, setval] = useState<string[]>([])
  const [text, setText] = useState<string[]>([])
  const [hours, sethours] = useState<any>()
  const [min, setmin] = useState<any>()
  const [State, setState] = useState<any>([]);
  const [voice, vocieState] = useState<any>();
  const [Type, setType] = useState<string>('text');
  const [counter, setCounter] = useState(0);
  const [interval, setinter] = useState('');
  const [ttime, Setttime] = useState('');
  const [time, settime] = useState<any>({
    timerStart: false,
    stopwatchStart: false,
    totalDuration: 90000,
    timerReset: false,
    stopwatchReset: false,
  });


  useEffect(() => {
    navigation.setOptions({
      arrowright: true,
      Addtext: 'romel'
    });
    // permision()
  }, []);

  useEffect(() => {
    const hours = new Date().getHours();
    const min = new Date().getMinutes();
    sethours(hours)
    setmin(min)
  }, [])

  useBackHandler(onBackPress);
  function onBackPress() {
    navigation.goBack()
    return true;
  }

  const onStartRecord = () => {
    const x = []
    setType('start')
    let rec = new Recorder("filename.mp4").record();
    vocieState(rec)
    x.push(rec)
    setState(x)
  }

  const StopVoice = () => {
    voice.stop();
    setType('stop')
    // setState([...voice.,voice])
  };

  const play = async () => {
    const a = new Player('filename.mp4');
    a.play()

  }

  const setvalbtn = (value: string) => {
    setval([...val, value])

  }

  const sendText = () => {
    setText(val)
    setval('')
  }

  return {
    hours,
    min,
    lang,
    onStartRecord,
    StopVoice,
    play,
    Type,
    State,
    setText,
    text,
    setval,
    sendText,
    val,
    setvalbtn
  }

}