import {Redirect} from 'expo-router';
import {Platform} from 'react-native';
import {screenHref,screenIdFromLink} from './+native-intent';

export default function EntryRoute(){
 const legacy=Platform.OS==='web'?screenIdFromLink(globalThis.location?.href):null;
 return <Redirect href={screenHref(legacy||'ACC-001')}/>;
}
