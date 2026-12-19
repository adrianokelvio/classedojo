import { describe, expect, it } from 'vitest';
import { createInitialDemoState, restoreDemoState, demoReducer, maskEmail, maskPhone, validateEmail, validateRequired, roleForScreen, screensForRole } from './index';
describe('rotinas de demonstração Classoss', () => {
  it('cancelar extras familiares nunca remove a licença da escola',()=>{
    const initial=createInitialDemoState();
    expect(initial.schoolSubscription).toBe('active');
    const purchased=demoReducer(initial,{type:'subscription',plan:'family'});
    expect(purchased.familySubscription).toBe('active');
    const canceled=demoReducer(purchased,{type:'subscription',plan:'free'});
    expect(canceled.familySubscription).toBe('free');
    expect(canceled.schoolSubscription).toBe('active');
    expect(canceled.subscription).toBe('school');
  });
  it('trata o estado financeiro da escola sem alterar os extras da família',()=>{
    const initial=createInitialDemoState();
    const family=demoReducer(initial,{type:'family-subscription',status:'active'});
    const school=demoReducer(family,{type:'school-subscription',status:'past_due'});
    expect(school.schoolSubscription).toBe('past_due');
    expect(school.familySubscription).toBe('active');
  });
  it('confirmação de leitura não vira presença em evento',()=>{
    const read=demoReducer(createInitialDemoState(),{type:'read-notice',id:'leitura'});
    expect(read.eventResponses.leitura).toBeUndefined();
    const no=demoReducer(read,{type:'event-response',eventId:'leitura',response:'no'});
    expect(no.eventResponses.leitura).toBe('no');
    expect(no.readNoticeIds).toContain('leitura');
  });
  it('preserva formato e prazo escolhidos na criação de atividade',()=>{
    const next=demoReducer(createInitialDemoState(),{type:'activity',title:'Minha história',description:'Conte sua história',format:'Texto',due:'2026-11-05'});
    expect(next.activities[0].format).toBe('Texto');
    expect(next.activities[0].due).toBe('2026-11-05');
  });
  it('preserva uma mensagem longa dentro do limite anunciado pela interface',()=>{
    const body='Mensagem.'.repeat(350);
    const result=demoReducer(createInitialDemoState(),{type:'record',screenId:'chat-teacher-noah',value:body});
    expect(result.records['chat-teacher-noah'][0]).toBe(body);
    expect(restoreDemoState(JSON.stringify(result)).records['chat-teacher-noah'][0]).toBe(body);
  });
  it('registra chamada individual sem alterar outros alunos', () => {
    const initial = createInitialDemoState();
    const result = demoReducer(initial, {type:'attendance',studentId:'lia',status:'late'});
    expect(result.attendance.lia).toBe('late');
    expect(result.attendance.noah).toBe(initial.attendance.noah);
    expect(initial.attendance.lia).toBe('present');
  });
  it('não duplica recompensa ao reenviar a mesma partida', () => {
    const once = demoReducer(createInitialDemoState(), {type:'game-complete',runId:'run-1',score:8});
    expect(once.coins).toBeGreaterThan(createInitialDemoState().coins);
    const twice = demoReducer(once, {type:'game-complete',runId:'run-1',score:8});
    expect(twice.coins).toBe(once.coins);
    expect(twice.completedRuns).toEqual(['run-1']);
  });
  it('limita recompensa e não aceita pontuação negativa ou não finita', () => {
    const initial = createInitialDemoState();
    expect(demoReducer(initial,{type:'game-complete',runId:'a',score:-10}).xp).toBe(initial.xp);
    expect(demoReducer(initial,{type:'game-complete',runId:'b',score:Infinity}).xp).toBe(initial.xp);
    expect(demoReducer(initial,{type:'game-complete',runId:'c',score:10000}).xp-initial.xp).toBeLessThanOrEqual(50);
  });
  it('recusa mensagem vazia e preserva texto do usuário como texto', () => {
    const initial = createInitialDemoState();
    expect(demoReducer(initial,{type:'message',body:'   '}).messages).toHaveLength(initial.messages.length);
    const next = demoReducer(initial,{type:'message',body:'<script>alert(1)</script>'});
    expect(next.messages.at(-1)?.body).toBe('<script>alert(1)</script>');
  });
  it('mascara apenas apresentação de email/telefone e valida campos', () => {
    expect(maskEmail('ana@example.com')).toBe('a•••@example.com');
    expect(maskPhone('11987654321')).toBe('(11) •••••-4321');
    expect(validateEmail('  ana@example.com ')).toBe(true);
    expect(validateEmail('invalido')).toBe(false);
    expect(validateRequired('   ')).toBe(false);
  });
  it('filtra área infantil sem expor telas de faturamento/admin', () => {
    expect(roleForScreen('ALU-001')).toBe('student');
    expect(roleForScreen('ADM-001')).toBe('platform');
    expect(screensForRole('student').every(s=>s.id.startsWith('ALU-')||s.id.startsWith('JOG-'))).toBe(true);
  });
});
