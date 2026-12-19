import {describe,it,expect} from 'vitest';
import {createGameRun,gameReducer,serializeGameRun,restoreGameRun} from './games';
describe('retomar uma brincadeira de três descobertas',()=>{
 it('preserva rodada e escolhas de uma partida interrompida',()=>{
  let run=gameReducer(createGameRun('patterns','resume-one'),{type:'start'});
  run=gameReducer(run,{type:'select',id:'leaf'});
  run=gameReducer(run,{type:'check'});
  run=gameReducer(run,{type:'next'});
  const restored=restoreGameRun(serializeGameRun(run),'patterns');
  expect(restored?.roundIndex).toBe(1);expect(restored?.runId).toBe('resume-one');
 });
 it('retoma uma pausa no estado que a criança estava explorando',()=>{
  const playing=gameReducer(createGameRun('stories','resume-story'),{type:'start'});
  const paused=gameReducer(playing,{type:'pause'});
  expect(restoreGameRun(serializeGameRun(paused),'stories')?.stage).toBe('playing');
 });
 it('não transforma resultado salvo em uma segunda recompensa',()=>{
  const completed={...createGameRun('care','done'),stage:'result' as const,score:5};
  expect(serializeGameRun(completed)).toBe('');
  expect(restoreGameRun(JSON.stringify({v:1,run:completed}),'care')).toBeNull();
 });
 it('não restaura jogo diferente, JSON inválido, escolhas inexistentes ou rodada fora do catálogo',()=>{
  const run=gameReducer(createGameRun('patterns','resume-one'),{type:'start'});
  expect(restoreGameRun(serializeGameRun(run),'stories')).toBeNull();
  expect(restoreGameRun('{','patterns')).toBeNull();
  expect(restoreGameRun(JSON.stringify({v:1,run:{...run,answer:['injected']}}),'patterns')).toBeNull();
  expect(restoreGameRun(JSON.stringify({v:1,run:{...run,roundIndex:300}}),'patterns')).toBeNull();
 });
});
