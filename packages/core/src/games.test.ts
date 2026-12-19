import { describe, expect, it } from 'vitest';
import { createGameRun, gameReducer, getGameResult } from './games';
import type { GameAction, GameKind, GameRun } from './games';

const act = (run: GameRun, ...actions: GameAction[]) => actions.reduce(gameReducer, run);
const select = (run: GameRun, ids: string[]) => ids.reduce((state, id) => gameReducer(state, { type: 'select', id }), run);
const solve = (kind: GameKind, answers: string[][]) => {
  let run = gameReducer(createGameRun(kind, `${kind}-test`), { type: 'start' });
  for (const answer of answers) run = act(select(run, answer), { type: 'check' }, { type: 'next' });
  return run;
};

describe('jogos locais do Ossi', () => {
  it.each(['patterns', 'stories', 'care'] as const)('começa %s no tutorial sem concluir uma partida', (kind) => {
    const run = createGameRun(kind, 'first');
    expect(run.stage).toBe('tutorial');
    expect(run.roundIndex).toBe(0);
    expect(getGameResult(run)).toBeNull();
  });

  it('não deixa selecionar respostas antes de começar ou pular rodada sem conferir', () => {
    const tutorial = createGameRun('patterns', 'locked');
    expect(gameReducer(tutorial, { type: 'select', id: 'leaf' })).toEqual(tutorial);
    const playing = gameReducer(tutorial, { type: 'start' });
    expect(playing.stage).toBe('playing');
    expect(gameReducer(playing, { type: 'next' })).toEqual(playing);
  });

  it('permite tentar novamente após escolha diferente sem perder progresso ou pontuação', () => {
    const initial = gameReducer(createGameRun('patterns', 'retry'), { type: 'start' });
    const feedback = act(initial, { type: 'select', id: 'flower' }, { type: 'check' });
    expect(feedback.stage).toBe('feedback');
    expect(feedback.feedback).toBe('retry');
    expect(feedback.roundIndex).toBe(0);
    expect(initial.answer).toEqual([]);
    const corrected = act(feedback, { type: 'retry' }, { type: 'select', id: 'leaf' }, { type: 'check' });
    expect(corrected.feedback).toBe('success');
    expect(corrected.score).toBe(0);
    expect(getGameResult(corrected)).toBeNull();
  });

  it('pede completar os cartões antes de conferir a história', () => {
    const run = act(createGameRun('stories', 'partial'), { type: 'start' }, { type: 'select', id: 'soil' }, { type: 'check' });
    expect(run.stage).toBe('playing');
    expect(run.roundIndex).toBe(0);
    expect(run.notice).toBeTruthy();
    expect(getGameResult(run)).toBeNull();
  });

  it('avalia a ordem da história e permite remover um cartão selecionado', () => {
    const run = gameReducer(createGameRun('stories', 'order'), { type: 'start' });
    const wrong = act(select(run, ['water', 'soil', 'seed']), { type: 'check' });
    expect(wrong.feedback).toBe('retry');
    const changed = act(wrong, { type: 'retry' }, { type: 'select', id: 'water' });
    expect(changed.answer).toEqual(['soil', 'seed']);
    const right = act(changed, { type: 'select', id: 'water' }, { type: 'check' });
    expect(right.feedback).toBe('success');
  });

  it('permite desfazer e limpar uma sequência sem reiniciar a partida', () => {
    const run = gameReducer(createGameRun('stories', 'undo'), { type: 'start' });
    const undone = act(select(run, ['soil', 'seed']), { type: 'undo' });
    expect(undone.answer).toEqual(['soil']);
    const cleared = gameReducer(undone, { type: 'clear' });
    expect(cleared.answer).toEqual([]);
    expect(cleared.runId).toBe('undo');
  });

  it('conserva resposta e feedback ao pausar e ignora escolhas durante a pausa', () => {
    const ready = act(createGameRun('patterns', 'pause'), { type: 'start' }, { type: 'select', id: 'leaf' }, { type: 'check' });
    const paused = gameReducer(ready, { type: 'pause' });
    expect(paused.stage).toBe('paused');
    expect(gameReducer(paused, { type: 'select', id: 'flower' })).toEqual(paused);
    const resumed = gameReducer(paused, { type: 'resume' });
    expect(resumed.stage).toBe('feedback');
    expect(resumed.feedback).toBe('success');
    expect(resumed.answer).toEqual(['leaf']);
  });

  it('não aceita opção inexistente nem confirma uma escolha vazia', () => {
    const initial = gameReducer(createGameRun('care', 'invalid'), { type: 'start' });
    expect(gameReducer(initial, { type: 'select', id: 'not-an-option' })).toEqual(initial);
    expect(gameReducer(initial, { type: 'check' }).stage).toBe('playing');
  });

  it.each(['together', 'turns'])('aceita o plano cooperativo válido %s sem um único gabarito social', (answer) => {
    let run = act(createGameRun('care', 'alternatives'), { type: 'start' }, { type: 'select', id: 'water' }, { type: 'check' }, { type: 'next' });
    run = act(run, { type: 'select', id: answer }, { type: 'check' });
    expect(run.roundIndex).toBe(1);
    expect(run.feedback).toBe('success');
  });

  it('só produz resultado depois das três pontes e não reconclui ao avançar novamente', () => {
    const run = solve('patterns', [['leaf'], ['square'], ['three']]);
    expect(run.stage).toBe('result');
    expect(run.roundIndex).toBe(2);
    expect(getGameResult(run)).toEqual({ runId: 'patterns-test', score: 5, kind: 'patterns' });
    expect(gameReducer(run, { type: 'next' })).toEqual(run);
  });

  it('conclui três histórias em suas ordens causais', () => {
    const run = solve('stories', [['soil', 'seed', 'water'], ['choose', 'read', 'return'], ['paper', 'draw', 'display']]);
    expect(getGameResult(run)).toEqual({ runId: 'stories-test', score: 5, kind: 'stories' });
  });

  it('conclui cuidado com a mesma recompensa após usar ajuda e rever uma escolha', () => {
    let run = act(createGameRun('care', 'helped'), { type: 'start' }, { type: 'hint' }, { type: 'select', id: 'book' }, { type: 'check' }, { type: 'retry' });
    expect(run.hintVisible).toBe(true);
    for (const id of ['water', 'together', 'both']) run = act(run, { type: 'select', id }, { type: 'check' }, { type: 'next' });
    expect(getGameResult(run)).toEqual({ runId: 'helped', score: 5, kind: 'care' });
  });

  it('uma nova partida tem identidade própria e não reaproveita resultado anterior', () => {
    const complete = solve('patterns', [['leaf'], ['square'], ['three']]);
    const next = gameReducer(complete, { type: 'new-run', runId: 'another-run' });
    expect(next.runId).toBe('another-run');
    expect(next.stage).toBe('tutorial');
    expect(next.answer).toEqual([]);
    expect(next.score).toBe(0);
    expect(getGameResult(next)).toBeNull();
  });
});
