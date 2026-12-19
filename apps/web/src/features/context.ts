import { createContext, useContext } from 'react';
import type { DemoAction,DemoState,Role,ScreenSpec } from '@classoss/core';
export interface Field {name:string; label:string; type?:'text'|'email'|'password'|'textarea'|'select'|'date'|'file'|'time'; required?:boolean; options?:string[]; value?:string; hint?:string}
export interface FormRequest {title:string;description?:string;fields:Field[];submitLabel?:string;onSubmit:(values:Record<string,string>)=>void}
export interface WorkspaceContextValue {
 state:DemoState; role:Role; screen:ScreenSpec; go:(id:string)=>void;
 act:(action:DemoAction,message?:string)=>void; form:(request:FormRequest)=>void;
 confirm:(title:string,description:string,action:()=>void)=>void;
 notify:(message:string)=>void; removeRecord:(id:string,index:number)=>void;
 selectedStudentId:string; selectStudent:(id:string)=>void;
 preview:string; setPreview:(value:string)=>void;
}
export const WorkspaceContext=createContext<WorkspaceContextValue|null>(null);
export function useWorkspace(){const context=useContext(WorkspaceContext);if(!context)throw new Error('Workspace context missing');return context;}
