import { describe, it, expect } from 'vitest';
import { matchesScreen, routeId, safeRecords, screenKind } from './workspace';
const screen = { id:'ESC-010', modulo:'Matrícula', tela:'Matrícula, rematrícula e enturmação' };
describe('explorador e navegação',()=>{
 it('encontra matrículas com busca sem acento e combina todos os termos',()=>{
  expect(matchesScreen(screen,'matricula esc-010')).toBe(true);
  expect(matchesScreen(screen,'matricula professor')).toBe(false);
 });
 it('preserva um ID completo de link direto e rejeita hash inválido',()=>{
  expect(routeId('#/PRO-006')).toBe('PRO-006');
  expect(routeId('#/ALU-008')).toBe('ALU-008');
  expect(routeId('#/ACC-009')).toBe('ACC-009');
  expect(routeId('#/SEG-001')).toBe('SEG-001');
  expect(routeId('#/PAG-004')).toBe('PAG-004');
  expect(routeId('#/<script>')).toBe(null);
 });
 it('não persiste campos de acesso ou pagamento em registros livres',()=>{
  expect(safeRecords({'COM-002':['senha'], 'FAM-003':['token'], 'ESC-010':['Lia · 2º ano A']})).toEqual({'ESC-010':['Lia · 2º ano A']});
 });
 it('preserva a mensagem inteira aceita no chat ao preparar a persistência',()=>{
  const message='Rafael Lima|||'+ 'a'.repeat(3000);
  const saved=safeRecords({'PRO-022':[message]})['PRO-022'][0];
  expect(saved.length).toBe(message.length);
  expect(saved.endsWith('a'.repeat(3000))).toBe(true);
 });
 it('seleciona experiência de mensagens e lista de matrículas pelo objetivo',()=>{
  expect(screenKind({id:'PRO-022',modulo:'Mensagens',tela:'Conversa privada sobre a criança'})).toBe('messages');
  expect(screenKind(screen)).toBe('enrollment');
  expect(screenKind({id:'FAM-005',modulo:'Comunicação',tela:'Recado e confirmação'})).toBe('notices');
 });
});
