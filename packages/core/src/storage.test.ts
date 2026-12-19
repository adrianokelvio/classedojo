import {describe,it,expect} from 'vitest';
import {createInitialDemoState,demoReducer,restoreDemoState} from './index';
describe('restauração resiliente da demonstração',()=>{
 it('preserva mudanças fictícias válidas nos dois formatos',()=>{
  const changed=demoReducer(createInitialDemoState(),{type:'post',title:'Minha novidade',body:'Um dia bonito.'});
  const state=demoReducer(changed,{type:'event-response',eventId:'leitura',response:'no'});
  expect(restoreDemoState(JSON.stringify(state)).posts[0].title).toBe('Minha novidade');
  expect(restoreDemoState(JSON.stringify({version:1,data:state}),'mobile').eventResponses.leitura).toBe('no');
 });
 it.each([
  ['posts',[null]],['messages',[null]],['students',[null]],['activities',[null]],
  ['completedRuns',null],['coins',{bad:true}],['records',{'FAM-021':{bad:true}}],
  ['attendance',{lia:'unknown'}],['xp',-1],['eventResponses',{leitura:'not-a-response'}],
 ])('recupera um estado usável quando %s está corrompido',(key,value)=>{
  const damaged={...createInitialDemoState(),[key]:value};
  const restored=restoreDemoState(JSON.stringify({version:1,data:damaged}),'mobile');
  expect(restored).toEqual(createInitialDemoState());
 });
 it('não restaura propriedades estranhas ou credenciais injetadas no objeto',()=>{
  const raw={...createInitialDemoState(),password:'segredo-que-nao-e-dado-demo',token:'nao-restaurar'};
  const restored=restoreDemoState(JSON.stringify(raw));
  expect('password' in restored).toBe(false);
  expect('token' in restored).toBe(false);
 });
 it('preserva conversa com secretaria sem confundir o nome com uma credencial',()=>{
  const state=demoReducer(createInitialDemoState(),{type:'record',screenId:'chat-family-secretary',value:'Mensagem de exemplo à secretaria'});
  const restored=restoreDemoState(JSON.stringify({version:1,data:state}),'mobile');
  expect(restored.records['chat-family-secretary']).toEqual(['Mensagem de exemplo à secretaria']);
 });
 it('suporta JSON inválido ou versão desconhecida sem lançar erro',()=>{
  expect(restoreDemoState('{')).toEqual(createInitialDemoState());
  expect(restoreDemoState(JSON.stringify({version:900,data:createInitialDemoState()}),'mobile')).toEqual(createInitialDemoState());
 });
});
