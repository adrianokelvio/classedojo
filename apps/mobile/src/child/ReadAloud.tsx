import {useEffect,useRef,useState} from 'react';
import {View} from 'react-native';
import * as Speech from 'expo-speech';
import {Button,Txt,C} from '../ui';

/** Optional narration; all instructions remain visible when a voice is unavailable. */
export function ReadAloud({text,label='Ouvir a explicação'}:{text:string;label?:string}){
 const [notice,setNotice]=useState('');const alive=useRef(true);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;void Speech.stop().catch(()=>{});};},[]);
 const read=async()=>{
  setNotice('A explicação também está escrita na tela.');
  try{await Speech.stop();if(!alive.current)return;Speech.speak(text,{language:'pt-BR',rate:.85,onError:()=>{if(alive.current)setNotice('Não deu para ouvir agora. Você pode continuar com as figuras e o texto.');}});}
  catch{if(alive.current)setNotice('O áudio não está disponível. Você pode continuar com as figuras e o texto.');}
 };
 return <View style={{gap:7}}><Button variant="secondary" icon="volume-high-outline" onPress={read}>{label}</Button>{!!notice&&<View accessibilityLiveRegion="polite"><Txt size={11} color={C.muted}>{notice}</Txt></View>}</View>;
}
