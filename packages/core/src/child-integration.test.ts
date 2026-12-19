import {describe,it,expect} from 'vitest';
import {createInitialDemoState,demoReducer,restoreDemoState} from './index';

describe('integração do mundo infantil ao estado local',()=>{
 it('mais de duas mil partidas nunca apagam o bichinho, a galeria ou o progresso na recarga',()=>{
  let state=createInitialDemoState();
  state=demoReducer(state,{type:'child',action:{type:'pet',pet:{species:'capybara',nickname:'Capi',hat:'leaf',accessory:'star',chosen:true}}});
  state=demoReducer(state,{type:'child',action:{type:'save-artwork',artwork:{id:'keep-my-art',title:'Minha primeira ideia',kind:'text',payload:'Uma ideia preservada',createdAt:'2026-10-18T08:00:00Z',activityId:null}}});
  for(let i=0;i<5001;i++)state=demoReducer(state,{type:'game-complete',runId:`long-run-${i}`,score:5});
  const restored=restoreDemoState(JSON.stringify({version:1,data:state}),'mobile');
  expect(restored.xp).toBe(240+5001*5);
  expect(restored.childWorld.pet.species).toBe('capybara');
  expect(restored.childWorld.creations[0]?.id).toBe('keep-my-art');
  expect(restored.completedRuns).toContain('long-run-5000');
  expect(restored.completedRuns.length).toBeLessThanOrEqual(5000);
 });
 it('inicia com companheiro disponível sem perder as rotinas da escola',()=>{
  const state=createInitialDemoState();
  expect(state.childWorld.pet.species).toBe('ossi');
  expect(state.childWorld.creations).toEqual([]);
  expect(state.activities.length).toBeGreaterThan(0);
 });
 it('restaura um estado antigo preservando suas conversas e oferecendo o mundo infantil',()=>{
  const old={...createInitialDemoState(),messages:[{id:'old-message',body:'Mensagem antiga',direction:'incoming',time:'Agora'}]} as Record<string,unknown>;
  delete old.childWorld;
  const restored=restoreDemoState(JSON.stringify({version:1,data:old}),'mobile');
  expect(restored.messages[0].id).toBe('old-message');
  expect(restored.childWorld.pet.nickname).toBe('Ossi');
 });
 it('preserva o bichinho e a composição ao recarregar sem afetar o financeiro',()=>{
  const state=createInitialDemoState();
  const next=demoReducer(state,{type:'child',action:{type:'pet',pet:{species:'rabbit',nickname:'Lumi',hat:'explorer',accessory:'star',chosen:true}}});
  const restored=restoreDemoState(JSON.stringify({version:1,data:next}),'mobile');
  expect(restored.childWorld.pet).toEqual(next.childWorld.pet);
  expect(restored.childWorld.pet.hat).toBe('explorer');
  expect(restored.schoolSubscription).toBe('active');
 });
 it('guarda arte livre na galeria sem enviar uma tarefa escolar',()=>{
  const state=createInitialDemoState();
  const next=demoReducer(state,{type:'child',action:{type:'save-artwork',artwork:{id:'art-one',title:'Minha ideia',kind:'text',payload:'Meu jardim colorido',createdAt:'2026-10-18T08:00:00.000Z',activityId:null}}});
  expect(next.childWorld.creations).toHaveLength(1);
  expect(next.childWorld.creations[0].activityId).toBeNull();
  expect(next.activities).toEqual(state.activities);
 });
 it('recupera só o domínio infantil danificado sem apagar mensagens válidas',()=>{
  const state=createInitialDemoState();
  const restored=restoreDemoState(JSON.stringify({...state,childWorld:{pet:{species:'unknown'},creations:[null],gameHistory:null}}));
  expect(restored.childWorld.pet.species).toBe('ossi');
  expect(restored.childWorld.creations).toEqual([]);
  expect(restored.messages).toEqual(state.messages);
 });
});
