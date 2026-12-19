import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from 'react';
import {View,ScrollView,Pressable,Modal,TextInput,Platform,KeyboardAvoidingView,BackHandler,Keyboard,AccessibilityInfo,Image} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StatusBar} from 'expo-status-bar';
import {Stack,router,useFocusEffect,useLocalSearchParams,useNavigation,usePathname} from 'expo-router';
import {useIsFocused,usePreventRemove,useRoute} from '@react-navigation/native';
import {screenHref,screenIdFromLink,screenIdBeforeRemoval} from './app/+native-intent';
import {ChildAccessibilityContext,defaultChildAccessibility,readChildAccessibility} from './child-accessibility';
import {canNavigate,catalog,createInitialDemoState,restoreDemoState,demoReducer,roleForScreen,roleHomes,type Role,type DemoState,type DemoAction,type GameKind} from '@classoss/core';
import {AccessScreen} from './AccessScreens';
import {FamilyScreen} from './FamilyScreens';
import {TeacherScreen} from './TeacherScreens';
import {StudentScreen} from './StudentScreens';
import {GenericScreen} from './GenericScreen';
import {PaymentScreen} from './PaymentScreens';
import {GameScreen} from './games/GameScreen';
import {LearningGameScreen} from './games/LearningGameScreen';
import {Button,Card,Dialog,Empty,Icon,Row,Txt,C,S,type DialogData} from './ui';
import type {ScreenProps} from './types';

const STORAGE_KEY='classoss-fictional-demo-v1';
const families=Array.from({length:24},(_,i)=>'FAM-'+String(i+1).padStart(3,'0'));
const teachers=['PRO-001','PRO-002','PRO-003','PRO-004','PRO-005','PRO-006','PRO-008','PRO-010','PRO-013','PRO-014','PRO-015','PRO-016','PRO-017','PRO-018','PRO-019','PRO-021','PRO-022','PRO-023','PRO-025'];
const access=Array.from({length:18},(_,i)=>'ACC-'+String(i+1).padStart(3,'0'));
const tabs:Record<Role,[string,string,any][]>={
 family:[['Início','FAM-001','home-outline'],['Conversas','FAM-006','chatbubbles-outline'],['Agenda','FAM-008','calendar-outline'],['Crianças','FAM-002','people-outline'],['Mais','FAM-016','grid-outline']],
 teacher:[['Hoje','PRO-001','sunny-outline'],['Turma','PRO-003','people-outline'],['Atividades','PRO-015','color-palette-outline'],['Conversas','PRO-021','chatbubbles-outline'],['Mais','PRO-029','grid-outline']],
 student:[['Meu dia','ALU-008','sunny-outline'],['Trabalhos','ALU-009','color-palette-outline'],['Brincar','JOG-001','game-controller-outline'],['Bichinho','ALU-023','paw-outline']],
 school:[['Hoje','ESC-001','home-outline'],['Turmas','ESC-005','school-outline'],['Pessoas','ESC-008','people-outline'],['Mural','ESC-021','megaphone-outline'],['Mais','ESC-030','grid-outline']],
 platform:[['Início','ADM-001','home-outline'],['Escolas','ADM-002','business-outline'],['Suporte','ADM-004','help-buoy-outline'],['Auditoria','ADM-009','shield-checkmark-outline'],['Mais','ADM-010','grid-outline']]
};
type LeaveGuard=(proceed:()=>void)=>void;
interface MobileRouteContext {
 props:ScreenProps; hydrated:boolean; preview:string; setPreview:(value:string)=>void;
 registerGuard:(owner:string,guard:LeaveGuard|null)=>void;
 beforeRemoval:(target:string|null,proceed:()=>void)=>void;
}
const MobileContext=createContext<MobileRouteContext|null>(null);
function Root() {
 const [state,setState]=useState<DemoState>(createInitialDemoState);
 const [hydrated,setHydrated]=useState(false);
 const pathname=usePathname();
 const id=screenIdFromLink(pathname)||'ACC-001';
 const [adultRole,setAdultRole]=useState<Role>('family');
 const detectedRole=roleForScreen(id);
 const role=id==='ACC-001'?'family':detectedRole==='common'?adultRole:detectedRole;
 const nav={id,role};
 const roleRef=useRef<Role>(role);roleRef.current=role;
 const leaveGuard=useRef<{owner:string;guard:LeaveGuard}|null>(null);
 const registerGuard=useCallback((owner:string,guard:LeaveGuard|null)=>{
  if(guard)leaveGuard.current={owner,guard};
  else if(leaveGuard.current?.owner===owner)leaveGuard.current=null;
 },[]);
 const [dialog,setDialog]=useState<DialogData|null>(null);
 const [toast,setToast]=useState('');const toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [explorer,setExplorer]=useState(false);const [query,setQuery]=useState('');const [scope,setScope]=useState('all');
 const [preview,setPreview]=useState('normal');const [keyboard,setKeyboard]=useState(false);
 const notify=useCallback((text:string)=>{setToast(text);AccessibilityInfo.announceForAccessibility(text);if(toastTimer.current)clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(''),3800);},[]);
 const dispatch=useCallback((action:DemoAction)=>setState(old=>demoReducer(old,action)),[]);
 const withLeaveGuard=useCallback((proceed:()=>void)=>{
  const current=leaveGuard.current;
  if(current)current.guard(()=>{if(leaveGuard.current===current)leaveGuard.current=null;proceed();});
  else proceed();
 },[]);
 const beforeRemoval=useCallback((target:string|null,proceed:()=>void)=>{
  withLeaveGuard(()=>{
   if(roleRef.current==='student'&&(!target||!canNavigate('student',target))){
    setDialog({title:'Um momento com um adulto',body:'Para conhecer outra experiência nesta demonstração, peça a um adulto para acompanhar. Este botão não substitui a autenticação que será feita pelo backend.',confirm:'Continuar demonstração com adulto',onConfirm:()=>{roleRef.current='family';setAdultRole('family');proceed();}});
   }else proceed();
  });
 },[withLeaveGuard]);
 const move=useCallback((target:string,replace=false,roleOverride?:Role)=>{
  const next=screenIdFromLink(target);
  if(!next){notify('Esta tela não foi encontrada na demonstração.');return;}
  const perform=()=>{
   if(roleOverride){roleRef.current=roleOverride;setAdultRole(roleOverride);}
   else {const detected=roleForScreen(next);if(detected!=='common'){roleRef.current=detected;setAdultRole(detected);}}
   setPreview('normal');setExplorer(false);
   if(replace)router.replace(screenHref(next));else if(next!==id)router.push(screenHref(next));
  };
  if(roleOverride)withLeaveGuard(perform);else beforeRemoval(next,perform);
 },[id,beforeRemoval,withLeaveGuard,notify]);
 const setRole=useCallback((next:Role)=>move(roleHomes[next],true,next),[move]);
 const navigate=useCallback((next:string)=>move(next),[move]);
 const back=useCallback(()=>{if(router.canGoBack())router.back();else navigate(roleHomes[roleRef.current]);},[navigate]);
 useEffect(()=>{let active=true;AsyncStorage.getItem(STORAGE_KEY).then(raw=>{if(active)setState(restoreDemoState(raw,'mobile'));}).catch(()=>{}).finally(()=>{if(active)setHydrated(true);});return()=>{active=false;};},[]);
 useEffect(()=>{if(hydrated)AsyncStorage.setItem(STORAGE_KEY,JSON.stringify({version:1,data:state})).catch(()=>notify('Não foi possível guardar esta alteração no aparelho.'));},[state,hydrated,notify]);
 useEffect(()=>{if(Platform.OS==='web')globalThis.document.documentElement.lang='pt-BR';},[]);
 // Legacy published hashes are translated once into canonical Router paths. Router owns history afterwards.
 useEffect(()=>{
  const legacy=()=>{
   if(Platform.OS!=='web')return;
   const location=globalThis.location;
   const next=location.hash?screenIdFromLink(location.href):location.search?screenIdFromLink(location.href):null;
   if(next)move(next,true);
  };
  if(Platform.OS==='web'){globalThis.addEventListener('hashchange',legacy);return()=>globalThis.removeEventListener('hashchange',legacy);}
 },[move]);
 useEffect(()=>{const show=Keyboard.addListener('keyboardDidShow',()=>setKeyboard(true));const hide=Keyboard.addListener('keyboardDidHide',()=>setKeyboard(false));const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(explorer){setExplorer(false);return true;}if(dialog){setDialog(null);return true;}if(!router.canGoBack()){back();return true;}return false;});return()=>{show.remove();hide.remove();sub.remove();};},[back,explorer,dialog]);
 const isAccess=nav.id.startsWith('ACC-');const isGame=nav.id.startsWith('JOG-')&&nav.id!=='JOG-001';
 const props:ScreenProps={id:nav.id,role:nav.role,state,dispatch,navigate,notify,showDialog:setDialog,setRole,closeDialog:()=>setDialog(null)};
 const filtered=catalog.filter(s=>(nav.role!=='student'||canNavigate('student',s.id))&&(scope==='all'||s.id.startsWith(scope+'-'))&&(s.id+' '+s.tela+' '+s.modulo).toLowerCase().includes(query.toLowerCase()));
 return <ChildAccessibilityContext.Provider value={nav.role==='student'?readChildAccessibility(state.records['ALU-029-PREFS']?.[0]):defaultChildAccessibility}><MobileContext.Provider value={{props,hydrated,preview,setPreview,registerGuard,beforeRemoval}}><SafeAreaView style={{flex:1,backgroundColor:C.cream}} edges={['top','bottom']}><StatusBar style="dark"/><View style={{borderBottomWidth:1,borderColor:C.line,backgroundColor:C.cream}}><Row style={{height:57,paddingHorizontal:18,justifyContent:'space-between',width:'100%',maxWidth:700,alignSelf:'center'}}>
  <Row style={{gap:7}}><Pressable onPress={back} accessibilityLabel="Voltar" style={{minWidth:48,minHeight:48,justifyContent:'center'}}><Icon name="chevron-back"/></Pressable><Image source={require('../assets/ossi-head.png')} style={{width:32,height:32}} resizeMode="contain" accessibilityLabel="Símbolo do Classoss"/><View><Txt size={23} bold style={{letterSpacing:-1}}>classoss.</Txt><Txt size={8} color={C.muted}>Demonstração</Txt></View></Row>
  <Row><Pressable onPress={()=>nav.role==='student'?navigate('ALU-030'):setExplorer(true)} accessibilityLabel={nav.role==='student'?'Pedir ajuda':'Explorar todas as telas'} style={{padding:10,minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'}}><Icon name={nav.role==='student'?'help-circle-outline':'apps-outline'}/></Pressable></Row>
 </Row></View>
 {preview==='offline'&&<Pressable onPress={()=>setPreview('normal')} style={{backgroundColor:'#FAE9BE',padding:10}}><Txt size={11} bold style={{textAlign:'center'}}>Sem rede · simulação · toque para restaurar</Txt></Pressable>}
 <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}>
  <Stack screenOptions={{headerShown:false,animation:'none',contentStyle:{backgroundColor:C.cream},gestureEnabled:false}}/>
 </KeyboardAvoidingView>
 {!isAccess&&!isGame&&!keyboard&&<View style={{borderTopWidth:1,borderColor:C.line,backgroundColor:'white'}}><Row style={{gap:0,width:'100%',maxWidth:700,alignSelf:'center'}}>{tabs[nav.role].map(([label,id,icon])=><Pressable key={id} onPress={()=>navigate(id)} accessibilityRole="tab" accessibilityState={{selected:nav.id===id}} style={{flex:1,minHeight:69,justifyContent:'center',alignItems:'center',gap:4}}><View style={{backgroundColor:nav.id===id?C.mint:'transparent',paddingVertical:5,paddingHorizontal:17,borderRadius:15}}><Icon name={icon} size={22} color={nav.id===id?C.green:'#82948C'}/></View><Txt size={10} bold color={nav.id===id?C.green:C.muted}>{label}</Txt></Pressable>)}</Row></View>}
 {!!toast&&<Pressable onPress={()=>setToast('')} accessibilityRole="alert" style={{position:'absolute',left:18,right:18,bottom:isAccess?25:88,padding:16,borderRadius:17,backgroundColor:C.petrol,maxWidth:660,alignSelf:'center'}}><Txt size={13} color="white">{toast}</Txt></Pressable>}
 <Dialog data={dialog} onClose={()=>setDialog(null)}/>
 <Modal visible={explorer} animationType="slide" onRequestClose={()=>setExplorer(false)}><SafeAreaView style={{flex:1,backgroundColor:C.cream}}><View style={{padding:22,gap:16}}><Row style={{justifyContent:'space-between'}}><View><Txt size={24} bold>Explore o Classoss</Txt><Txt size={12} color={C.muted}>{catalog.length} telas · dados de demonstração</Txt></View><Pressable onPress={()=>setExplorer(false)} style={{padding:10}} accessibilityLabel="Fechar explorador"><Icon name="close"/></Pressable></Row>
  <TextInput value={query} onChangeText={setQuery} placeholder="Busque uma tela, módulo ou ID" accessibilityLabel="Buscar tela" style={{backgroundColor:'white',borderWidth:1,borderColor:C.line,borderRadius:15,padding:15,fontSize:15,color:C.ink}}/>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7}}>{[['all','Tudo'],['FAM','Família'],['PRO','Professor'],['ALU','Aluno'],['JOG','Jogos'],['ESC','Escola'],['ADM','Plataforma'],['ACC','Acesso'],['PAG','Pagamentos'],['SEG','Proteção']].map(([prefix,label])=><Pressable key={prefix} onPress={()=>setScope(prefix)} style={{padding:10,borderRadius:12,backgroundColor:scope===prefix?C.green:C.mint}}><Txt size={11} bold color={scope===prefix?'white':C.ink}>{label}</Txt></Pressable>)}</ScrollView>
  <Row style={{flexWrap:'wrap',gap:6}}>{[['normal','Normal'],['loading','Carregando'],['empty','Vazio'],['error','Erro'],['offline','Sem rede']].map(([value,label])=><Pressable key={value} onPress={()=>{setPreview(value);setExplorer(false);}} style={{padding:9,borderRadius:10,borderWidth:1,borderColor:C.line,backgroundColor:'white'}}><Txt size={10} bold>{label}</Txt></Pressable>)}</Row>
 </View><ScrollView contentContainerStyle={{paddingHorizontal:22,paddingBottom:25,gap:9}}>{filtered.map(s=><Card key={s.id} onPress={()=>navigate(s.id)} style={{padding:15}}><Row><View style={{flex:1}}><Txt size={10} color={C.muted}>{s.id} · {s.modulo}</Txt><Txt size={15} bold>{s.tela}</Txt></View><Icon name="arrow-forward" size={18}/></Row></Card>)}<Button variant="ghost" onPress={()=>{setExplorer(false);setDialog({title:'Recomeçar a demonstração?',body:'Somente os exemplos salvos neste aparelho serão apagados.',confirm:'Recomeçar',danger:true,onConfirm:()=>{dispatch({type:'reset'});setRole('family');navigate('ACC-001');setExplorer(false);notify('Demonstração reiniciada.');}});}}>Recomeçar dados de demonstração</Button></ScrollView></SafeAreaView></Modal>
 </SafeAreaView></MobileContext.Provider></ChildAccessibilityContext.Provider>;
}
/** State and hydration live in the root layout, so route changes never recreate the demo. */
export default function NativeApp(){return <SafeAreaProvider><Root/></SafeAreaProvider>;}

/** One dynamic Router route preserves every editorial ID and all existing ScreenProps. */
export function RoutedScreen(){
 const context=useContext(MobileContext);
 if(!context)throw new Error('Mobile route must be rendered inside the Classoss layout.');
 const params=useLocalSearchParams<{screenId?:string}>();
 const id=screenIdFromLink(params.screenId)||'ACC-001';
 const navigation=useNavigation();
 const route=useRoute();
 const focused=useIsFocused();
 const localGuard=useRef<LeaveGuard|null>(null);
 const [dirty,setDirty]=useState(false);
 const {registerGuard,beforeRemoval}=context;
 const registerLeaveGuard=useCallback((guard:LeaveGuard|null)=>{localGuard.current=guard;setDirty(!!guard);if(focused)registerGuard(route.key,guard);},[focused,registerGuard,route.key]);
 useFocusEffect(useCallback(()=>{registerGuard(route.key,localGuard.current);return()=>registerGuard(route.key,null);},[registerGuard,route.key]));
 const detected=roleForScreen(id);
 const role=id==='ACC-001'?'family':detected==='common'?context.props.role:detected;
 usePreventRemove(focused&&(dirty||role==='student'),({data})=>{
  const stack=navigation.getState();
  const target=screenIdBeforeRemoval(data.action,stack||{routes:[]});
  // Browser POP changes its address before React Navigation can prevent removal.
  // Restore that history position while the local confirmation is unresolved.
  if(Platform.OS==='web'&&screenIdFromLink(globalThis.location.pathname)!==id){
   const payload=data.action.payload as {count?:number}|undefined;
   const distance=data.action.type==='POP_TO_TOP'?(stack?.index||1):payload?.count||1;
   globalThis.history.go(distance);
  }
  beforeRemoval(target,()=>navigation.dispatch(data.action));
 });
 const scroll=useRef<ScrollView>(null);
 useEffect(()=>{if(focused)scroll.current?.scrollTo({y:0,animated:false});},[id,focused]);
 // Stack keeps route entries alive; inactive content must not keep game timers or draft effects running.
 if(!focused)return null;
 const props:ScreenProps={...context.props,id,role,registerLeaveGuard};
 const isGame=id.startsWith('JOG-')&&id!=='JOG-001';
 let screen:React.ReactNode;
 if(access.includes(id))screen=<AccessScreen key={id} {...props}/>;
 else if(families.includes(id))screen=<FamilyScreen key={id} {...props}/>;
 else if(teachers.includes(id))screen=<TeacherScreen key={id} {...props}/>;
 else if(id.startsWith('ALU-')||id==='JOG-001')screen=<StudentScreen key={id} {...props}/>;
 else if(isGame){
  const n=Number(id.slice(-3));
  const onComplete=(r:{runId:string;score:number;kind:string})=>{props.dispatch({type:'game-complete',runId:r.runId,score:r.score});props.dispatch({type:'child',action:{type:'game-finished',runId:r.runId,kind:r.kind}});props.notify('Uma nova descoberta para o seu caminho!');};
  const kind=n<=4?'patterns':n<=7?'stories':n<=10?'care':n===11?'memory':n===12?'counting':'sounds';
  const common={onExit:()=>props.navigate('JOG-001'),onComplete,resume:props.state.records['CHILD-GAME-'+kind]?.[0],onProgress:(snapshot:string)=>props.dispatch({type:'replace-record',screenId:'CHILD-GAME-'+kind,value:snapshot}),registerLeaveGuard:props.registerLeaveGuard};
  screen=n<=10?<GameScreen key={kind} kind={kind as GameKind} {...common}/>:<LearningGameScreen key={kind} kind={kind as 'memory'|'counting'|'sounds'} {...common}/>;
 }
 else if(id.startsWith('PAG-'))screen=<PaymentScreen key={id} {...props}/>;
 else screen=<GenericScreen key={id} {...props}/>;
 const {preview,setPreview}=context;
 if(!context.hydrated)return <View style={S.screen}><Empty title="Preparando seu espaço" body="Recuperando os exemplos deste aparelho." loading/></View>;
 if(isGame&&preview==='normal')return screen;
 return <ScrollView ref={scroll} style={{flex:1}} contentContainerStyle={{flexGrow:1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
 {preview==='loading'?<View style={S.screen}><Empty title="Preparando seu espaço" body="Prévia de carregamento da demonstração." loading onRetry={()=>setPreview('normal')}/></View>:preview==='empty'?<View style={S.screen}><Empty title="Um novo começo por aqui" body="Neste estado de exemplo, ainda não há registros." onRetry={()=>setPreview('normal')}/></View>:preview==='error'?<View style={S.screen}><Empty title="Vamos tentar de novo?" body="A conexão não respondeu nesta simulação. Seus registros foram preservados." onRetry={()=>setPreview('normal')}/></View>:screen}
 </ScrollView>;
}
