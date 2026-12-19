import type { Dispatch } from 'react';
import type { DemoAction,DemoState,Role } from '@classoss/core';
import type { DialogData } from './ui';
export interface ScreenProps {id:string;role:Role;state:DemoState;dispatch:Dispatch<DemoAction>;navigate:(id:string)=>void;notify:(message:string)=>void;showDialog:(data:DialogData)=>void;setRole:(role:Role)=>void;closeDialog?:()=>void;registerLeaveGuard?:(guard:((proceed:()=>void)=>void)|null)=>void;}
