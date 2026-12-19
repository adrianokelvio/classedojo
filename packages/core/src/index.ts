import generatedCatalog from './catalog.generated.json';
import type { DemoAction, DemoState, Role, ScreenSpec } from './contracts';
import {childReducer,createChildWorld,normalizeChildWorld} from './child';
import {migrateCreationDrafts} from './creation-drafts';
export * from './contracts';
export * from './child';
export * from './learning';
export * from './coloring';
export * from './creation-drafts';
export * from './games';
export * from './navigation';
export const catalog = generatedCatalog as ScreenSpec[];
export const roleLabels: Record<Role,string> = { family:'Família',teacher:'Professor',student:'Aluno',school:'Gestão escolar',platform:'Administração Classoss' };
export const roleHomes: Record<Role,string> = {family:'FAM-001',teacher:'PRO-001',student:'ALU-008',school:'ESC-001',platform:'ADM-001'};
export const colors = {petrol:'#173F46',green:'#16786F',mint:'#D9EFE4',cream:'#FFF8EE',muted:'#6F8581',yellow:'#F3C14B',coral:'#EE8975'};
/** Bounded recent receipts; XP and saved creations are independent of this journal. */
const MAX_RUN_RECEIPTS=5000;
export function createInitialDemoState(): DemoState {
  return {
    childWorld:createChildWorld(),
    students: [
      {id:'lia',name:'Lia Martins',initials:'LM',color:'#D9EFE4',className:'2º ano A',family:'Ana Martins'},
      {id:'noah',name:'Noah Lima',initials:'NL',color:'#F7E8BB',className:'2º ano A',family:'Rafael Lima'},
      {id:'sofia',name:'Sofia Alves',initials:'SA',color:'#F4D9D0',className:'2º ano A',family:'Luiza Alves'},
      {id:'miguel',name:'Miguel Costa',initials:'MC',color:'#DDE9DA',className:'2º ano A',family:'Marina Costa'},
      {id:'helena',name:'Helena Rocha',initials:'HR',color:'#E8E2F3',className:'2º ano A',family:'João Rocha'},
      {id:'davi',name:'Davi Melo',initials:'DM',color:'#D7E9E4',className:'2º ano A',family:'Paula Melo'}
    ],
    attendance:{lia:'present',noah:'present',sofia:'present',miguel:'present',helena:'present',davi:'absent'},
    posts:[
      {id:'horta',author:'Profa. Marina',kind:'Na turma',title:'Nossa horta ganhou vida! 🌱',body:'Hoje plantamos nossas primeiras sementes. A Lia ajudou os colegas a preparar a terra e descobrimos que cuidar também é aprender.',time:'Há 35 min',liked:false},
      {id:'leitura',author:'Colégio Jardim',kind:'Na escola',title:'Uma história para cada descoberta',body:'Na sexta teremos nossa roda de leitura em família. Traga um livro que vocês adoram compartilhar.',time:'Há 2 horas',liked:true}
    ],
    messages:[{id:'m1',body:'Olá, Ana! A Lia adorou a atividade da horta hoje. Ela tem uma descoberta para contar em casa. 🌱',direction:'incoming',time:'14:20'}],
    activities:[{id:'semente',title:'O caminho de uma sementinha',description:'Observe uma planta perto de você. Desenhe o que ela precisa para crescer e compartilhe sua descoberta.',due:'Amanhã, 18h',format:'Desenho ou foto',status:'pending'},
      {id:'historia',title:'Minha história preferida',description:'Conte para alguém qual é a sua parte favorita de uma história.',due:'Sexta, 18h',format:'Áudio ou texto',status:'approved'}],
    coins:120,xp:240,completedRuns:[],readNoticeIds:[],notificationEnabled:true,subscription:'school',schoolSubscription:'active',familySubscription:'free',eventResponses:{},records:{}
  };
}
const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch(action.type) {
    case 'child': return {...state,childWorld:childReducer(state.childWorld||createChildWorld(),action.action)};
    case 'reset': return createInitialDemoState();
    case 'attendance': return state.students.some(s=>s.id===action.studentId) ? {...state,attendance:{...state.attendance,[action.studentId]:action.status}} : state;
    case 'attendance-all': return {...state,attendance:Object.fromEntries(state.students.map(s=>[s.id,action.status]))};
    case 'post': return action.title.trim()&&action.body.trim() ? {...state,posts:[{id:makeId(),author:'Profa. Marina',kind:'Na turma',title:action.title.trim().slice(0,120),body:action.body.trim().slice(0,4000),time:'Agora',liked:false},...state.posts]} : state;
    case 'like': return {...state,posts:state.posts.map(p=>p.id===action.id?{...p,liked:!p.liked}:p)};
    case 'message': return action.body.trim() ? {...state,messages:[...state.messages,{id:makeId(),body:action.body.trim().slice(0,4000),direction:'outgoing',time:'Agora'}]} : state;
    case 'activity': return action.title.trim() ? {...state,activities:[{id:makeId(),title:action.title.trim().slice(0,120),description:action.description.trim(),due:action.due?.trim()||'Sexta, 18h',format:action.format?.trim()||'Desenho ou foto',status:'pending'},...state.activities]} : state;
    case 'submit-activity': return {...state,activities:state.activities.map(a=>a.id===action.id?{...a,status:'submitted'}:a)};
    case 'approve-activity': return {...state,activities:state.activities.map(a=>a.id===action.id?{...a,status:'approved'}:a)};
    case 'game-complete': {
      if(!action.runId || state.completedRuns.includes(action.runId)||!Number.isFinite(action.score)||action.score<0) return state;
      const reward=Math.min(50,Math.floor(action.score));
      return {...state,completedRuns:[...state.completedRuns,action.runId].slice(-MAX_RUN_RECEIPTS),xp:state.xp+reward,coins:state.coins+Math.min(10,reward)};
    }
    case 'read-notice': return state.readNoticeIds.includes(action.id) ? state : {...state,readNoticeIds:[...state.readNoticeIds,action.id]};
    case 'notifications': return {...state,notificationEnabled:action.enabled};
    case 'subscription': return action.plan==='school' ? {...state,subscription:'school',schoolSubscription:'active'} : {...state,familySubscription:action.plan==='family'?'active':'free'};
    case 'school-subscription': return {...state,schoolSubscription:action.status};
    case 'family-subscription': return {...state,familySubscription:action.status};
    case 'event-response': return {...state,eventResponses:{...state.eventResponses,[action.eventId]:action.response}};
    case 'record': return action.value.trim() ? {...state,records:{...state.records,[action.screenId]:[action.value.trim().slice(0,10000),...(state.records[action.screenId]||[])]}} : state;
    case 'replace-record': return {...state,records:{...state.records,[action.screenId]:action.value?[action.value.slice(0,10000)]:[]}};
    default: return state;
  }
}
export function maskEmail(value:string):string { const [user,host]=value.split('@'); return user&&host ? `${user[0]}•••@${host}`:'•••'; }
export function maskPhone(value:string):string { const digits=value.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,''); return digits.length>=10 ? `(${digits.slice(0,2)}) •••••-${digits.slice(-4)}`:'••••'; }
export function validateEmail(value:string):boolean {return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());}
export function validateRequired(value:string):boolean {return value.trim().length>0;}
export function roleForScreen(id:string):Role|'common' {
  if(id.startsWith('PRO-'))return 'teacher';
  if(id.startsWith('ESC-'))return 'school';
  if(id.startsWith('ALU-')||id.startsWith('JOG-'))return 'student';
  if(id.startsWith('ADM-'))return 'platform';
  if(id.startsWith('FAM-'))return 'family';
  return 'common';
}
export function screensForRole(role:Role):ScreenSpec[] { return catalog.filter(s=>roleForScreen(s.id)===role); }
export function screenById(id:string):ScreenSpec|undefined { return catalog.find(s=>s.id===id); }
export function restoreDemoState(raw:string|null,format:'web'|'mobile'='web'):DemoState {
 const fallback=createInitialDemoState();
 const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const strings=(v:unknown,keys:string[])=>object(v)&&keys.every(k=>typeof v[k]==='string'&&(v[k] as string).length<=10000);
 const array=(v:unknown,check:(item:unknown)=>boolean,limit=2000)=>Array.isArray(v)&&v.length<=limit&&v.every(check);
 const finite=(v:unknown)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=10000000;
 const status=(v:unknown)=>['pending','trialing','active','past_due','grace','cancel_at_period_end','canceled','expired','refunded'].includes(String(v));
 try {
  if(!raw||raw.length>4_000_000)return fallback;
  const parsed:unknown=JSON.parse(raw);
  if(!object(parsed))return fallback;
  const candidate:unknown=format==='mobile'?(parsed.version===1?parsed.data:null):parsed;
  if(!object(candidate))return fallback;
  if(!array(candidate.students,v=>strings(v,['id','name','initials','color','className','family'])))return fallback;
  if(!array(candidate.posts,v=>strings(v,['id','author','kind','title','body','time'])&&object(v)&&typeof v.liked==='boolean'))return fallback;
  if(!array(candidate.messages,v=>strings(v,['id','body','time'])&&object(v)&&['incoming','outgoing'].includes(String(v.direction))))return fallback;
  if(!array(candidate.activities,v=>strings(v,['id','title','description','due','format'])&&object(v)&&['pending','submitted','approved'].includes(String(v.status))))return fallback;
  if(!object(candidate.attendance)||!Object.values(candidate.attendance).every(v=>['present','absent','late','early'].includes(String(v))))return fallback;
  if(!object(candidate.records)||!Object.values(candidate.records).every(v=>array(v,x=>typeof x==='string'&&x.length<=10000)))return fallback;
  if(!array(candidate.completedRuns,v=>typeof v==='string'&&v.length<=100,50000)||!array(candidate.readNoticeIds,v=>typeof v==='string'))return fallback;
  if(!finite(candidate.coins)||!finite(candidate.xp)||typeof candidate.notificationEnabled!=='boolean'||!['free','school','family'].includes(String(candidate.subscription)))return fallback;
  if(candidate.schoolSubscription!==undefined&&!status(candidate.schoolSubscription))return fallback;
  if(candidate.familySubscription!==undefined&&candidate.familySubscription!=='free'&&!status(candidate.familySubscription))return fallback;
  if(candidate.eventResponses!==undefined&&(!object(candidate.eventResponses)||!Object.values(candidate.eventResponses).every(v=>['yes','no','maybe'].includes(String(v)))))return fallback;
  const data=candidate as unknown as DemoState;
  return {
   childWorld:normalizeChildWorld(candidate.childWorld),
   students:data.students.map(({id,name,initials,color,className,family})=>({id,name,initials,color,className,family})),
   posts:data.posts.map(({id,author,kind,title,body,time,liked})=>({id,author,kind,title,body,time,liked})),
   messages:data.messages.map(({id,body,direction,time})=>({id,body,direction,time})),
   activities:data.activities.map(({id,title,description,due,format,status})=>({id,title,description,due,format,status})),
   attendance:{...data.attendance},coins:data.coins,xp:data.xp,
   completedRuns:[...new Set(data.completedRuns)].slice(-MAX_RUN_RECEIPTS),readNoticeIds:[...new Set(data.readNoticeIds)],
   notificationEnabled:data.notificationEnabled,subscription:data.subscription,
   schoolSubscription:data.schoolSubscription||'active',
   familySubscription:data.familySubscription||(data.subscription==='family'?'active':'free'),
   eventResponses:{...data.eventResponses},
   records:migrateCreationDrafts(Object.fromEntries(Object.entries(data.records).filter(([key])=>key.length<=100&&!/(^|[-_:])(password|senha|otp|token|secret|credential|credencial)([-_:]|$)/i.test(key)).map(([key,value])=>[key,value.slice(0,100).map(v=>v.slice(0,10000))])),data.activities.map(activity=>activity.id)),
  };
 } catch {return fallback;}
}
