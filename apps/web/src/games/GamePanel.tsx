import { useEffect, useId, useReducer, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lightbulb, Pause, Play, RotateCcw, Undo2, X } from 'lucide-react';
import { colors } from '@classoss/core';
import { createGameRun, gameDefinitions, gameReducer, getGameResult } from '../../../../packages/core/src/games';
import type { GameKind, GameOption, GameResult } from '../../../../packages/core/src/games';

export interface GamePanelProps { kind: GameKind; onExit: () => void; onComplete: (result: GameResult) => void }
const newId = (kind: GameKind) => `${kind}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
const buttonClass = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-base font-extrabold outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#16786F] disabled:cursor-not-allowed disabled:opacity-50';

export function GamePanel(props: GamePanelProps) { return <GameSession key={props.kind} {...props} />; }

function GameSession({ kind, onExit, onComplete }: GamePanelProps) {
  const [run, dispatch] = useReducer(gameReducer, kind, value => createGameRun(value, newId(value)));
  const [roomy, setRoomy] = useState(false);
  const [exitRequested, setExitRequested] = useState(false);
  const [review, setReview] = useState(false);
  const reported = useRef(new Set<string>());
  const heading = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useId();
  const definition = gameDefinitions[kind];
  const round = definition.rounds[run.roundIndex];
  const overlayOpen = run.stage === 'paused' || exitRequested;
  const isFeedback = run.stage === 'feedback';
  const success = run.feedback === 'success';
  const selected = (id: string) => run.answer.includes(id);
  const closeOverlay = () => { setExitRequested(false); if (run.stage === 'paused') dispatch({ type: 'resume' }); };
  const requestExit = () => run.stage === 'tutorial' || run.stage === 'result' ? onExit() : setExitRequested(true);

  useEffect(() => {
    const result = getGameResult(run);
    if (result && !reported.current.has(result.runId)) { reported.current.add(result.runId); onComplete(result); }
  }, [run, onComplete]);
  useEffect(() => { if (!overlayOpen) heading.current?.focus(); }, [run.stage, run.roundIndex, overlayOpen]);
  useEffect(() => { if (overlayOpen && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [overlayOpen]);
  useEffect(() => {
    const pauseWhenHidden = () => { if (document.hidden) dispatch({ type: 'pause' }); };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => document.removeEventListener('visibilitychange', pauseWhenHidden);
  }, []);

  const optionCard = (option: GameOption) => {
    const active = selected(option.id);
    const position = run.answer.indexOf(option.id) + 1;
    return <button key={option.id} type="button" disabled={run.stage !== 'playing'}
      aria-pressed={active} aria-label={`${option.label}${option.description ? `. ${option.description}` : ''}${active ? round.mode === 'sequence' ? `. Posição ${position}. Toque para retirar.` : '. Selecionado.' : ''}`}
      onClick={() => dispatch({ type: 'select', id: option.id })}
      className={`relative flex min-h-36 flex-1 flex-col items-center justify-center gap-3 rounded-3xl border-2 p-4 text-center outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#16786F] disabled:cursor-default ${roomy ? 'min-h-48 text-lg' : 'text-base'}`}
      style={{ background: active ? '#F1FAF5' : '#FFFFFF', borderColor: active ? colors.green : '#E1EAE4', boxShadow: active ? '0 5px 0 #C4E2D4' : '0 4px 0 #EEF2EC' }}>
      {active && <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#16786F] text-sm font-extrabold text-white" aria-hidden="true">{round.mode === 'sequence' ? position : <Check size={17} />}</span>}
      <span className="flex h-16 min-w-16 items-center justify-center rounded-2xl px-2 text-3xl" style={{ background: option.color, color: colors.petrol }} aria-hidden="true">{option.symbol}</span>
      <span className="font-extrabold leading-snug">{option.label}</span>
      {roomy && option.description && <span className="text-sm leading-relaxed text-[#456560]">{option.description}</span>}
    </button>;
  };

  return <section className="mx-auto w-full max-w-5xl rounded-[2rem] border border-[#DDE9DF] bg-white p-4 text-[#173F46] sm:p-7" aria-label={definition.title}>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <button type="button" onClick={requestExit} className={`${buttonClass} bg-[#F1F5EF] text-[#173F46]`}><ArrowLeft size={18} aria-hidden="true" /> Voltar ao Ossi</button>
      <span className="rounded-full bg-[#FFF8EE] px-4 py-2 text-xs font-extrabold tracking-wider text-[#526C62]">PRÁTICA LOCAL · SEM PRESSA</span>
    </div>

    {run.stage === 'tutorial' ? <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="mb-3 text-xs font-extrabold tracking-[0.16em] text-[#16786F]">{definition.eyebrow}</p>
        <h2 ref={heading} tabIndex={-1} className="text-3xl font-black leading-tight outline-none sm:text-4xl">{definition.title}</h2>
        <p className="mt-3 text-lg leading-relaxed text-[#526C62]">{definition.goal}</p>
        <ol className="my-6 space-y-4">
          {definition.steps.map((step, index) => <li key={step} className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D9EFE4] font-black text-[#16786F]">{index + 1}</span><span className="pt-1 font-semibold leading-relaxed">{step}</span></li>)}
        </ol>
        <div className="flex flex-wrap items-center gap-3"><button type="button" onClick={() => dispatch({ type: 'start' })} className={`${buttonClass} bg-[#16786F] text-white shadow-[0_4px_0_#0F5A52]`}>Vamos começar <ArrowRight size={18} aria-hidden="true" /></button><span className="text-sm font-semibold text-[#526C62]">{definition.duration}</span></div>
        <p className="mt-5 text-sm text-[#526C62]">Sem som obrigatório e sem arrastar. Você pode jogar com ajuda.</p>
      </div>
      <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-[2rem] bg-[#E5F2E8] p-7">
        <div className="absolute right-7 top-6 rounded-2xl bg-[#FFF8EE] px-4 py-3 text-3xl" aria-hidden="true">{definition.icon}</div>
        <div className="absolute bottom-8 h-16 w-52 rounded-[50%] bg-[#C8E1D0]" />
        <img src="/ossi.png" alt="Ossi com kimono branco e faixa branca na cintura" className="relative h-64 w-56 object-contain" />
        <span className="absolute bottom-5 rounded-full bg-white px-4 py-2 text-sm font-extrabold shadow-sm">Vamos no seu ritmo 🌱</span>
      </div>
    </div> : run.stage === 'result' ? <div className="mx-auto max-w-2xl py-4 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#D9EFE4] px-4 py-2 text-sm font-extrabold text-[#16786F]"><CheckCircle2 size={18} aria-hidden="true" /> Três descobertas guardadas nesta demonstração</span>
      <img src="/ossi.png" alt="Ossi celebra sua participação" className="mx-auto my-4 h-44 w-44 object-contain" />
      <h2 ref={heading} tabIndex={-1} className="text-3xl font-black outline-none">Olha o caminho que você fez!</h2>
      <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-[#526C62]">{definition.ending}</p>
      <button type="button" onClick={() => setReview(value => !value)} aria-expanded={review} className={`${buttonClass} mt-5 bg-[#F0F5EF]`}>{review ? 'Fechar descobertas' : 'Rever minhas descobertas'}</button>
      {review && <ol className="mt-4 space-y-3 text-left">{definition.rounds.map((item, index) => <li key={item.id} className="rounded-2xl bg-[#FFF8EE] p-4"><strong>{index + 1}. {item.title}</strong><p className="mt-1 leading-relaxed text-[#526C62]">{item.success}</p></li>)}</ol>}
      <div className="mt-7 flex flex-wrap justify-center gap-3"><button type="button" onClick={() => { setReview(false); dispatch({ type: 'new-run', runId: newId(kind) }); }} className={`${buttonClass} bg-[#16786F] text-white`}><RotateCcw size={18} aria-hidden="true" /> Jogar outra vez</button><button type="button" onClick={onExit} className={`${buttonClass} bg-[#FFF8EE]`}>Voltar ao meu Ossi <ArrowRight size={18} aria-hidden="true" /></button></div>
      <p className="mt-5 text-sm text-[#526C62]">Esta é uma experiência de demonstração. Resultados não são uma avaliação da criança.</p>
    </div> : <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-extrabold tracking-wider text-[#16786F]">{definition.title.toLocaleUpperCase('pt-BR')}</p><h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-black outline-none">{round.title}</h2></div>
        <button type="button" onClick={() => dispatch({ type: 'pause' })} disabled={overlayOpen} className={`${buttonClass} bg-[#F0F5EF]`}><Pause size={18} aria-hidden="true" /> Pausar</button>
      </div>
      <div className="mb-6 flex items-center gap-2" aria-label={`Descoberta ${run.roundIndex + 1} de ${definition.rounds.length}`}>
        {definition.rounds.map((item, index) => <span key={item.id} className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-black" style={{ background: index < run.roundIndex ? colors.green : index === run.roundIndex ? colors.mint : '#FFFFFF', borderColor: index <= run.roundIndex ? colors.green : '#DDE9DF', color: index < run.roundIndex ? '#FFFFFF' : colors.petrol }} aria-hidden="true">{index < run.roundIndex ? <Check size={16} /> : index + 1}</span>)}<span className="ml-2 text-sm font-semibold text-[#526C62]">Uma descoberta de cada vez</span>
      </div>
      <div className="rounded-[1.75rem] border border-[#E2E9DC] bg-[#FFF8EE] p-5 sm:p-7">
        <h3 className="text-center text-xl font-black">{round.prompt}</h3><p className="mt-2 text-center leading-relaxed text-[#526C62]">{round.detail}</p>
        {kind === 'patterns' ? <div className="relative my-6 overflow-hidden rounded-3xl bg-[#E2F0EA] px-3 pb-10 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Peças da ponte em ordem">
            {round.pattern?.map((id, index) => { const item = round.options.find(option => option.id === id); return <span key={`${id}-${index}`} aria-label={`Posição ${index + 1}: ${item?.label}`} className="flex min-h-14 min-w-14 items-center justify-center rounded-xl border-b-4 border-[#B79D77] bg-white px-2 text-2xl font-black">{item?.symbol}</span>; })}
            <span aria-label={run.answer.length ? `Sua peça: ${round.options.find(option => option.id === run.answer[0])?.label}` : 'Qual peça vem agora?'} className="flex min-h-14 min-w-14 items-center justify-center rounded-xl border-2 border-dashed border-[#16786F] bg-[#D9EFE4] px-2 text-2xl font-black">{round.options.find(option => option.id === run.answer[0])?.symbol || '?'}</span>
          </div><div className="absolute bottom-0 left-0 right-0 h-5 rounded-t-[50%] bg-[#BFDDE0]" aria-hidden="true" />
        </div> : kind === 'stories' ? <ol className="my-5 grid grid-cols-3 gap-2" aria-label="Sua história em ordem">
          {[0, 1, 2].map(index => { const option = round.options.find(item => item.id === run.answer[index]); return <li key={index} className="flex min-h-28 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#A8C5B5] bg-white p-2 text-center"><span className="text-xs font-extrabold text-[#526C62]">{['COMEÇO', 'DEPOIS', 'FIM'][index]}</span><span className="my-2 text-3xl" aria-hidden="true">{option?.symbol || '·'}</span><span className="text-sm font-bold">{option?.label || 'Escolha um cartão'}</span></li>; })}
        </ol> : <div className="my-5 flex items-center gap-4 rounded-3xl bg-[#E5F2E8] p-5"><span className="rounded-2xl bg-white p-4 text-4xl" aria-hidden="true">{round.scene}</span><p className="font-bold leading-relaxed">{round.sceneLabel}</p><img src="/ossi.png" alt="" className="ml-auto hidden h-24 w-20 object-contain sm:block" /></div>}
        <p className="mb-3 text-sm font-extrabold text-[#526C62]">{round.mode === 'sequence' ? 'TOQUE NOS CARTÕES NA ORDEM DA HISTÓRIA' : 'ESCOLHA UM CAMINHO PARA EXPERIMENTAR'}</p>
        <div className={`grid gap-3 ${roomy || kind === 'care' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-3'}`}>{round.options.map(optionCard)}</div>
        {round.mode === 'sequence' && <div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={!run.answer.length || run.stage !== 'playing'} onClick={() => dispatch({ type: 'undo' })} className={`${buttonClass} bg-white text-sm`}><Undo2 size={17} aria-hidden="true" /> Desfazer último</button><button type="button" disabled={!run.answer.length || run.stage !== 'playing'} onClick={() => dispatch({ type: 'clear' })} className={`${buttonClass} bg-white text-sm`}>Reorganizar cartões</button></div>}
      </div>
      <div className="mt-5" aria-live="polite" aria-atomic="true">
        {isFeedback ? <div className="rounded-3xl border border-[#B6D3C3] bg-[#EAF6ED] p-5"><div className="flex items-start gap-3"><span className="mt-1 text-2xl" aria-hidden="true">{success ? '🌱' : '💭'}</span><div><h3 className="text-lg font-black">{success ? 'Você encontrou um caminho!' : 'Podemos experimentar outro jeito'}</h3><p className="mt-1 leading-relaxed text-[#456560]">{success ? round.success : round.explanation}</p></div></div><button type="button" onClick={() => dispatch({ type: success ? 'next' : 'retry' })} className={`${buttonClass} mt-4 bg-[#16786F] text-white`}>{success ? run.roundIndex === 2 ? 'Ver minhas descobertas' : 'Próxima descoberta' : 'Tentar de outro jeito'}<ArrowRight size={18} aria-hidden="true" /></button></div> : <>
          {run.notice && <p className="mb-3 rounded-2xl bg-[#FFF2D7] px-4 py-3 font-bold">{run.notice}</p>}
          {run.hintVisible && <p className="mb-4 rounded-2xl bg-[#F1F6E9] p-4 leading-relaxed"><strong>Uma pista do Ossi: </strong>{round.hint}</p>}
          <div className="flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={() => dispatch({ type: 'hint' })} disabled={run.hintVisible || overlayOpen} className={`${buttonClass} bg-[#F0F5EF]`}><Lightbulb size={18} aria-hidden="true" />{run.hintVisible ? 'Pista aberta' : 'Uma pista do Ossi'}</button><button type="button" onClick={() => dispatch({ type: 'check' })} disabled={overlayOpen} className={`${buttonClass} bg-[#16786F] text-white shadow-[0_4px_0_#0F5A52]`}>Conferir meu caminho <Check size={18} aria-hidden="true" /></button></div>
        </>}
      </div>
    </>}
    {overlayOpen && <dialog ref={dialog} aria-labelledby={dialogTitle} onCancel={event => { event.preventDefault(); closeOverlay(); }} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[2rem] border-0 bg-[#FFF8EE] p-7 text-[#173F46] shadow-2xl backdrop:bg-[#173F46]/40">
      <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9EFE4]"><Pause aria-hidden="true" /></span><button type="button" onClick={closeOverlay} aria-label="Continuar jogando" className={`${buttonClass} px-3`}><X size={21} aria-hidden="true" /></button></div>
      <h2 id={dialogTitle} className="mt-5 text-2xl font-black">{exitRequested ? 'Guardar uma pausa?' : 'Uma pausa no caminho'}</h2>
      <p className="mt-3 leading-relaxed text-[#526C62]">{exitRequested ? 'Você pode sair quando quiser. Esta partida fica só enquanto o jogo está aberto; uma nova começa do início.' : 'Suas escolhas continuam aqui. Podemos seguir quando você quiser.'}</p>
      <button type="button" aria-pressed={roomy} onClick={() => setRoomy(value => !value)} className={`${buttonClass} mt-5 w-full border-2 border-[#BCD7C9] bg-white`}>{roomy ? '✓ Mais espaço e detalhes' : 'Mais espaço e detalhes'}</button>
      <p className="mt-3 text-sm leading-relaxed text-[#526C62]">Todos os caminhos funcionam sem som e sem arrastar. Não há limite de tempo.</p>
      <button type="button" onClick={closeOverlay} className={`${buttonClass} mt-6 w-full bg-[#16786F] text-white`}><Play size={18} aria-hidden="true" /> Continuar jogando</button>
      <button type="button" onClick={onExit} className={`${buttonClass} mt-2 w-full bg-white`}>Sair por agora</button>
    </dialog>}
  </section>;
}
