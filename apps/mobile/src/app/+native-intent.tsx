import {catalog} from '@classoss/core';

const SCREEN_PATTERN=/^(?:ACC|FAM|PRO|ALU|JOG|ESC|ADM|SEG|PAG)-\d{3}$/;
const plannedChildScreen=(id:string)=>/^ALU-0(?:3[1-9]|40)$/.test(id)||/^JOG-01[1-3]$/.test(id);
const knownScreen=(id:string)=>SCREEN_PATTERN.test(id)&&(catalog.some(screen=>screen.id===id)||plannedChildScreen(id));

/** Supports published legacy hashes and Expo/native paths without trusting arbitrary URLs. */
export function screenIdFromLink(value:string|string[]|undefined):string|null {
 if(Array.isArray(value))value=value[0];
 if(!value)return null;
 try {
  const decoded=decodeURIComponent(value).trim();
  const hash=decoded.match(/#\/?((?:ACC|FAM|PRO|ALU|JOG|ESC|ADM|SEG|PAG)-\d{3})(?:$|[?&])/i)?.[1];
  const query=decoded.match(/[?&]screen=((?:ACC|FAM|PRO|ALU|JOG|ESC|ADM|SEG|PAG)-\d{3})(?:$|[&#])/i)?.[1];
  const clean=decoded.split(/[?#]/)[0].replace(/\/+$/,'');
  const path=clean.match(/(?:^|\/)((?:ACC|FAM|PRO|ALU|JOG|ESC|ADM|SEG|PAG)-\d{3})$/i)?.[1];
  const id=(hash||query||path||clean).toUpperCase();
  return knownScreen(id)?id:null;
 }catch{return null;}
}
export function screenHref(id:string):`/${string}` {return `/${knownScreen(id)?id:'ACC-001'}`;}
export function redirectSystemPath({path}:{path:string;initial:boolean}):string {return screenHref(screenIdFromLink(path)||'ACC-001');}

type RouteRecord={name?:string;params?:object;state?:RouteState};
type RouteState={index?:number;routes:RouteRecord[]};
type RemovalAction={type:string;payload?:unknown};
const routeScreen=(route:RouteRecord|undefined):string|null=>{
 if(!route)return null;
 if(route.state)return routeScreen(route.state.routes[route.state.index??route.state.routes.length-1]);
 const params=route.params as Record<string,unknown>|undefined;
 return screenIdFromLink(typeof params?.screenId==='string'?params.screenId:route.name);
};
/** Resolve POP destinations for local dirty/adult handoff guards, including Android and browser back. */
export function screenIdBeforeRemoval(action:RemovalAction,state:RouteState):string|null {
 const payload=action.payload&&typeof action.payload==='object'?action.payload as Record<string,unknown>:{};
 const index=state.index??state.routes.length-1;
 if(action.type==='GO_BACK'||action.type==='POP')return routeScreen(state.routes[Math.max(0,index-(typeof payload.count==='number'?payload.count:1))]);
 if(action.type==='POP_TO_TOP')return routeScreen(state.routes[0]);
 if(action.type==='REPLACE')return routeScreen(payload as RouteRecord);
 if(action.type==='RESET'&&Array.isArray(payload.routes))return routeScreen(payload.routes[(typeof payload.index==='number'?payload.index:payload.routes.length-1)] as RouteRecord);
 return null;
}
