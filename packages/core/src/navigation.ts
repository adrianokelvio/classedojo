import type {Role} from './contracts';
/** Somente organização do protótipo. Nunca substitui autorização no servidor. */
export function canNavigate(role:Role,id:string):boolean {
  if(role!=='student')return true;
  return id.startsWith('ALU-')||id.startsWith('JOG-')||id==='ACC-001';
}
