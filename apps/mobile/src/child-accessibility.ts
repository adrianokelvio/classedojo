import {createContext,useContext} from 'react';
export interface ChildAccessibility {large:boolean;contrast:boolean;still:boolean}
export const defaultChildAccessibility:ChildAccessibility={large:false,contrast:false,still:true};
export const ChildAccessibilityContext=createContext(defaultChildAccessibility);
export const useChildAccessibility=()=>useContext(ChildAccessibilityContext);
export function readChildAccessibility(raw:string|undefined):ChildAccessibility{
 try{const value=JSON.parse(raw||'{}');return {large:value?.large===true,contrast:value?.contrast===true,still:value?.still!==false};}catch{return defaultChildAccessibility;}
}
