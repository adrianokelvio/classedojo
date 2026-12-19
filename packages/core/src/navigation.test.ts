import {expect,it} from 'vitest';
import {canNavigate} from './navigation';
it('mantém faturamento e painéis fora da navegação infantil demonstrativa',()=>{
 expect(canNavigate('student','PAG-001')).toBe(false);
 expect(canNavigate('student','ADM-001')).toBe(false);
 expect(canNavigate('student','ACC-002')).toBe(false);
 expect(canNavigate('student','ALU-030')).toBe(true);
 expect(canNavigate('student','JOG-003')).toBe(true);
 expect(canNavigate('student','ACC-001')).toBe(true);
});
