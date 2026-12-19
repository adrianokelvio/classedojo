import {describe,it,expect} from 'vitest';
import {creationRecordKey,migrateCreationDrafts} from './creation-drafts';
describe('rascunhos separados entre criação livre e tarefas',()=>{
 it('migra rascunho livre antigo sem preenchê-lo em outra tarefa',()=>{
  const records={'ALU-ACTIVITY':['free'],'ALU-015-DRAFT':['v1:Minha ideia livre'],'ALU-011-FORMAT':['text']};
  const migrated=migrateCreationDrafts(records,['semente']);
  expect(migrated[creationRecordKey('ALU-015-DRAFT','free')]).toEqual(['v1:Minha ideia livre']);
  expect(migrated[creationRecordKey('ALU-015-DRAFT','semente')]).toBeUndefined();
  const reload=migrateCreationDrafts({...migrated,'ALU-ACTIVITY':['semente']},['semente']);
  expect(reload[creationRecordKey('ALU-015-DRAFT','semente')]).toBeUndefined();
 });
 it('migra a tarefa explícita e mantém novo rascunho vazio sem ressuscitar o legado',()=>{
  const records={'ALU-ACTIVITY':['semente'],'ALU-012-DRAWING':['legacy-drawing'],[creationRecordKey('ALU-012-DRAWING','semente')]:[]};
  const migrated=migrateCreationDrafts(records,['semente']);
  expect(migrated[creationRecordKey('ALU-012-DRAWING','semente')]).toEqual([]);
  expect(migrated[creationRecordKey('ALU-012-DRAWING','free')]).toBeUndefined();
 });
 it('IDs diferentes têm chaves independentes e as duas obras sobrevivem à migração repetida',()=>{
  const a=creationRecordKey('ALU-015-DRAFT','semente'),b=creationRecordKey('ALU-015-DRAFT','historia');
  const records={[a]:['v1:Planta'],[b]:['v1:História'],'ALU-ACTIVITY':['historia']};
  expect(a).not.toBe(b);
  expect(migrateCreationDrafts(migrateCreationDrafts(records,['semente','historia']),['semente','historia'])).toEqual(records);
 });
});
