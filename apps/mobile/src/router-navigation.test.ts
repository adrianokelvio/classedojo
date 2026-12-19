import {describe,expect,it} from 'vitest';
import {redirectSystemPath,screenHref,screenIdFromLink,screenIdBeforeRemoval} from './app/+native-intent';

describe('rotas mobile Classoss',()=>{
 it('abre URLs antigas e caminhos novos sem confundir o prefixo de hospedagem',()=>{
  for(const url of ['https://example.com/mobile/#ALU-008','https://example.com/mobile/#/ALU-008','/mobile/ALU-008','classoss://ALU-008','exp://127.0.0.1:8081/--/ALU-008','/?screen=ALU-008'])expect(screenIdFromLink(url)).toBe('ALU-008');
  expect(screenHref('FAM-001')).toBe('/FAM-001');
 });
 it('resolve o catálogo completo e a expansão infantil sem aceitar caminhos arbitrários',()=>{
  for(const id of ['ACC-018','ADM-027','SEG-015','PAG-014','ALU-031','ALU-040','JOG-011','JOG-013'])expect(screenIdFromLink('/'+id)).toBe(id);
  for(const value of ['/ALU-999','https://example.com/other','/?screen=javascript:alert(1)','/../../etc/passwd'])expect(screenIdFromLink(value)).toBeNull();
  expect(redirectSystemPath({path:'malformed%',initial:true})).toBe('/ACC-001');
 });
 it('identifica o destino real do voltar para conservar o guarda entre criança e adulto',()=>{
  const state={index:2,routes:[{name:'[screenId]',params:{screenId:'FAM-001'}},{name:'[screenId]',params:{screenId:'ALU-008'}},{name:'[screenId]',params:{screenId:'ALU-034'}}]};
  expect(screenIdBeforeRemoval({type:'GO_BACK'},state)).toBe('ALU-008');
  expect(screenIdBeforeRemoval({type:'POP',payload:{count:2}},state)).toBe('FAM-001');
  expect(screenIdBeforeRemoval({type:'POP_TO_TOP'},state)).toBe('FAM-001');
  expect(screenIdBeforeRemoval({type:'REPLACE',payload:{params:{screenId:'PAG-009'}}},state)).toBe('PAG-009');
 });
});
