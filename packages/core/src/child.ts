export type PetSpecies='ossi'|'capybara'|'rabbit'|'jaguar';
export interface Artwork {id:string;title:string;kind:'coloring'|'drawing'|'text';payload:string;createdAt:string;activityId:string|null}
export interface ColoringDraft {templateId:string;colors:Record<string,string>}
export interface ChildWorldState {v:1;pet:{species:PetSpecies;nickname:string;hat:string;accessory:string;chosen:boolean};room:{theme:string;object:string};creations:Artwork[];draft:ColoringDraft|null;gameHistory:{runId:string;kind:string}[];mood:string|null}
export type ChildAction={type:'pet';pet:ChildWorldState['pet']}|{type:'room';room:ChildWorldState['room']}|{type:'draft';draft:ColoringDraft|null}|{type:'save-artwork';artwork:Artwork}|{type:'delete-artwork';id:string}|{type:'game-finished';runId:string;kind:string}|{type:'mood';mood:string};
export const childPets=[{id:'ossi' as const,name:'Ossi',animal:'Ossi',description:'Um amigo curioso para descobrir junto.',color:'#D9EFE4'},{id:'capybara' as const,name:'Capi',animal:'Capivara',description:'Companhia tranquila para cada aventura.',color:'#F1E3CD'},{id:'rabbit' as const,name:'Lumi',animal:'Coelho',description:'Ideias que pulam de alegria.',color:'#EFE4EE'},{id:'jaguar' as const,name:'Tuca',animal:'Onça',description:'Coragem para tentar de outro jeito.',color:'#F5E7BD'}];
export const childHats=[{id:'none',name:'Sem chapéu',color:'#F1F6F1'},{id:'explorer',name:'Explorador',color:'#E7D7AA'},{id:'leaf',name:'Folhinha',color:'#A9D2B5'},{id:'flower',name:'Flores',color:'#F2CFC9'},{id:'beanie',name:'Gorrinho',color:'#C7DFD4'}];
export const childAccessories=[{id:'none',name:'Sem acessório',color:'#F1F6F1'},{id:'star',name:'Estrela de tecido',color:'#F0D890'},{id:'satchel',name:'Bolsa de ideias',color:'#D9C69F'},{id:'flower',name:'Flor de tecido',color:'#E9BEB0'}];
export const childRooms=[{id:'mint',name:'Jardim de menta',background:'#DFEEE2',accent:'#B5D4B6'},{id:'cream',name:'Cantinho do sol',background:'#FBF0D7',accent:'#E5D3A3'},{id:'forest',name:'Sombra das folhas',background:'#D9E7DB',accent:'#A9C7AF'}];
export const childObjects=[{id:'plant',name:'Uma plantinha',icon:'leaf-outline'},{id:'books',name:'Livros de ideias',icon:'book-outline'},{id:'cushion',name:'Almofada macia',icon:'ellipse-outline'}];
export const childMoods=[{id:'happy',name:'Feliz',icon:'happy-outline',color:'#F2DEAA'},{id:'curious',name:'Curioso',icon:'bulb-outline',color:'#CDE4CF'},{id:'calm',name:'Tranquilo',icon:'leaf-outline',color:'#C9E5DE'},{id:'sad',name:'Triste',icon:'rainy-outline',color:'#D9E5ED'},{id:'tired',name:'Cansado',icon:'moon-outline',color:'#E4DDED'},{id:'upset',name:'Chateado',icon:'cloud-outline',color:'#EAD4CB'}];
export const MAX_CHILD_ARTWORKS=60;
export const MAX_CHILD_PAYLOAD=60000;
export function createChildWorld():ChildWorldState{return {v:1,pet:{species:'ossi',nickname:'Ossi',hat:'none',accessory:'none',chosen:false},room:{theme:'mint',object:'plant'},creations:[],draft:null,gameHistory:[],mood:null}}
const object=(value:unknown):Record<string,unknown>|null=>value!==null&&typeof value==='object'&&!Array.isArray(value)?value as Record<string,unknown>:null;
// JSON-restored names must not retain control characters.
// eslint-disable-next-line no-control-regex
const clean=(value:unknown,max:number)=>typeof value==='string'?Array.from(value.normalize('NFC').replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,max).join(''):'';
const safeId=(value:unknown,max=100)=>{const text=typeof value==='string'?value.trim():'';return text.length<=max&&/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(text)&&!['constructor','prototype','__proto__'].includes(text)?text:''};
const pick=<T extends string>(value:unknown,items:readonly {id:T}[],fallback:T):T=>items.some(item=>item.id===value)?value as T:fallback;
function petFrom(raw:unknown,fallback=createChildWorld().pet):ChildWorldState['pet']{
 const value=object(raw)||{};const species=pick(value.species,childPets,fallback.species);
 return {species,nickname:clean(value.nickname,24)||childPets.find(pet=>pet.id===species)!.name,hat:pick(value.hat,childHats,fallback.hat),accessory:pick(value.accessory,childAccessories,fallback.accessory),chosen:typeof value.chosen==='boolean'?value.chosen:fallback.chosen};
}
function roomFrom(raw:unknown,fallback=createChildWorld().room):ChildWorldState['room']{
 const value=object(raw)||{};return {theme:pick(value.theme,childRooms,fallback.theme),object:pick(value.object,childObjects,fallback.object)};
}
function colorFrom(value:unknown):string|null{
 if(typeof value!=='string')return null;const hex=value.trim().toUpperCase();
 if(/^#[0-9A-F]{6}$/.test(hex))return hex;
 if(/^#[0-9A-F]{3}$/.test(hex))return '#'+hex.slice(1).split('').map(part=>part+part).join('');
 return null;
}
function draftFrom(raw:unknown):ColoringDraft|null{
 const value=object(raw);if(!value)return null;const templateId=safeId(value.templateId,80);if(!templateId)return null;
 const entries=Object.entries(object(value.colors)||{}).slice(0,100);const colors:Record<string,string>={};
 for(const [region,value] of entries){const key=safeId(region,80),color=colorFrom(value);if(key&&color)colors[key]=color;}
 return {templateId,colors};
}
function artworkFrom(raw:unknown):Artwork|null{
 const value=object(raw);if(!value)return null;const id=safeId(value.id);if(!id||typeof value.kind!=='string'||!['coloring','drawing','text'].includes(value.kind))return null;
 if(typeof value.payload!=='string'||!value.payload.trim()||value.payload.length>MAX_CHILD_PAYLOAD)return null;
 // Preserve tabs and newlines in editable documents, removing other control bytes.
 // eslint-disable-next-line no-control-regex
 const payload=value.payload.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'');if(!payload.trim())return null;
 const date=typeof value.createdAt==='string'&&value.createdAt.length<80?Date.parse(value.createdAt):NaN;
 return {id,title:clean(value.title,80)||'Minha criação',kind:value.kind as Artwork['kind'],payload,createdAt:Number.isFinite(date)?new Date(date).toISOString():'1970-01-01T00:00:00.000Z',activityId:safeId(value.activityId)||null};
}
export function normalizeChildWorld(raw:unknown):ChildWorldState{
 const value=object(raw);if(!value)return createChildWorld();const creations:Artwork[]=[];const artIds=new Set<string>();
 for(const input of Array.isArray(value.creations)?value.creations:[]){if(creations.length>=MAX_CHILD_ARTWORKS)break;const artwork=artworkFrom(input);if(artwork&&!artIds.has(artwork.id)){artIds.add(artwork.id);creations.push(artwork)}}
 const gameHistory:ChildWorldState['gameHistory']=[],runIds=new Set<string>();
 for(const input of Array.isArray(value.gameHistory)?value.gameHistory:[]){if(gameHistory.length>=5000)break;const run=object(input);const runId=safeId(run?.runId),kind=safeId(run?.kind,64);if(runId&&kind&&!runIds.has(runId)){runIds.add(runId);gameHistory.push({runId,kind})}}
 return {v:1,pet:petFrom(value.pet),room:roomFrom(value.room),creations,draft:draftFrom(value.draft),gameHistory,mood:childMoods.some(mood=>mood.id===value.mood)?value.mood as string:null};
}
export function childReducer(state:ChildWorldState,action:ChildAction):ChildWorldState{
 if(!object(action))return state;
 switch(action.type){
  case 'pet':return object(action.pet)?{...state,pet:petFrom(action.pet,state.pet)}:state;
  case 'room':return object(action.room)?{...state,room:roomFrom(action.room,state.room)}:state;
  case 'draft':{if(action.draft===null)return {...state,draft:null};const draft=draftFrom(action.draft);return draft?{...state,draft}:state}
  case 'save-artwork':{const artwork=artworkFrom(action.artwork);if(!artwork)return state;const index=state.creations.findIndex(item=>item.id===artwork.id);if(index<0&&state.creations.length>=MAX_CHILD_ARTWORKS)return state;return {...state,creations:index<0?[artwork,...state.creations]:state.creations.map(item=>item.id===artwork.id?artwork:item)}}
  case 'delete-artwork':{const id=safeId(action.id);return id&&state.creations.some(item=>item.id===id)?{...state,creations:state.creations.filter(item=>item.id!==id)}:state}
  case 'game-finished':{const runId=safeId(action.runId),kind=safeId(action.kind,64);return runId&&kind&&state.gameHistory.length<5000&&!state.gameHistory.some(run=>run.runId===runId)?{...state,gameHistory:[...state.gameHistory,{runId,kind}]}:state}
  case 'mood':return childMoods.some(mood=>mood.id===action.mood)?{...state,mood:action.mood}:state;
  default:return state;
 }
}
