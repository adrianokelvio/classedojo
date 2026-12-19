import { useEffect, useReducer, useRef, useState } from 'react';
import { AppState, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors } from '@classoss/core';
import { createGameRun, gameDefinitions, gameReducer, getGameResult,restoreGameRun,serializeGameRun } from '../../../../packages/core/src/games';
import type { GameKind, GameOption, GameResult,GameRun } from '../../../../packages/core/src/games';
import type {ScreenProps} from '../types';
import {ReadAloud} from '../child/ReadAloud';
import {useChildAccessibility} from '../child-accessibility';

function GameText(props:React.ComponentProps<typeof Text>){const prefs=useChildAccessibility();const flat=StyleSheet.flatten(props.style)||{};const size=typeof flat.fontSize==='number'?flat.fontSize:14;const scale=prefs.large?1.18:1;return <Text {...props} style={[props.style,{fontSize:size*scale,lineHeight:(flat.lineHeight||size*1.42)*scale,color:prefs.contrast&&flat.color!=='#FFFFFF'&&flat.color!=='white'?'#173F46':flat.color}]}/>;}

export interface GameScreenProps { kind: GameKind; onExit: () => void; onComplete: (result: GameResult) => void;resume?:string;onProgress?:(snapshot:string)=>void;registerLeaveGuard?:ScreenProps['registerLeaveGuard'] }
const ossi = require('../../assets/ossi.png');
const newId = (kind: GameKind) => `${kind}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

function Action({ label, onPress, primary = false, disabled = false }: { label: string; onPress: () => void; primary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
    style={({ pressed }) => [s.action, primary && s.primary, disabled && s.disabled, pressed && !disabled && s.pressed]}>
    <GameText style={[s.actionText, primary && s.primaryText]}>{label}</GameText>
  </Pressable>;
}

export function GameScreen(props: GameScreenProps) {
 const saved=useRef(restoreGameRun(props.resume||'',props.kind)).current;
 const [choice,setChoice]=useState(saved?'ask':'new');
 if(choice==='ask'&&saved)return <ScrollView contentContainerStyle={s.content}><Image source={ossi} style={s.resultOssi} resizeMode="contain"/><GameText style={s.title}>Sua brincadeira está aqui.</GameText><GameText style={s.body}>Você estava na descoberta {saved.roundIndex+1} de 3 de {gameDefinitions[props.kind].title}. Pode continuar ou experimentar outro caminho.</GameText><Action label="Continuar minha brincadeira" primary onPress={()=>setChoice('resume')}/><Action label="Começar outra brincadeira" onPress={()=>setChoice('new')}/><Action label="Voltar ao meu cantinho" onPress={props.onExit}/></ScrollView>;
 return <GameSession key={props.kind} {...props} initialRun={choice==='resume'&&saved?saved:undefined}/>;
}
export default GameScreen;

function GameSession({ kind, onExit, onComplete,onProgress,registerLeaveGuard,initialRun }: GameScreenProps&{initialRun?:GameRun}) {
  const [run, dispatch] = useReducer(gameReducer, kind, value => initialRun||createGameRun(value, newId(value)));
  const callbacks=useRef({onProgress,registerLeaveGuard});callbacks.current={onProgress,registerLeaveGuard};
  const snapshotRef=useRef<string|null>(null);
  const proceedRef=useRef<(()=>void)|null>(null);
  const [roomy, setRoomy] = useState(false);
  const [exitRequested, setExitRequested] = useState(false);
  const [review, setReview] = useState(false);
  const reported = useRef(new Set<string>());
  const scroll = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const wide = width >= 650;
  const definition = gameDefinitions[kind];
  const round = definition.rounds[run.roundIndex];
  const overlayOpen = run.stage === 'paused' || exitRequested;
  const success = run.feedback === 'success';
  const isResult = run.stage === 'result';
  const closeOverlay = () => { proceedRef.current=null;setExitRequested(false); if (run.stage === 'paused') dispatch({ type: 'resume' }); };
  const requestExit = () => run.stage === 'tutorial' || run.stage === 'result' ? onExit() : setExitRequested(true);
  const leaveGame=()=>{callbacks.current.registerLeaveGuard?.(null);const proceed=proceedRef.current;proceedRef.current=null;if(proceed)proceed();else onExit();};

  useEffect(()=>{const snapshot=serializeGameRun(run);if(snapshot!==snapshotRef.current){snapshotRef.current=snapshot;callbacks.current.onProgress?.(snapshot);}},[run]);
  useEffect(()=>{if(run.stage==='tutorial'||run.stage==='result'){callbacks.current.registerLeaveGuard?.(null);return;}callbacks.current.registerLeaveGuard?.(proceed=>{proceedRef.current=proceed;setExitRequested(true);});return()=>callbacks.current.registerLeaveGuard?.(null);},[run.stage]);

  useEffect(() => {
    const result = getGameResult(run);
    if (result && !reported.current.has(result.runId)) { reported.current.add(result.runId); onComplete(result); }
  }, [run, onComplete]);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [run.roundIndex, isResult]);
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => { if (state !== 'active') dispatch({ type: 'pause' }); });
    return () => subscription.remove();
  }, []);

  const optionCard = (option: GameOption) => {
    const selected = run.answer.includes(option.id);
    const position = run.answer.indexOf(option.id) + 1;
    const disabled = run.stage !== 'playing';
    return <Pressable key={option.id} accessibilityRole="button" accessibilityState={{ selected, disabled }}
      accessibilityLabel={`${option.label}${option.description ? `. ${option.description}` : ''}${selected ? round.mode === 'sequence' ? `. Posição ${position}. Toque para retirar.` : '. Selecionado.' : ''}`}
      onPress={() => dispatch({ type: 'select', id: option.id })} disabled={disabled}
      style={({ pressed }) => [s.option, { flexBasis: (kind === 'care' || roomy) && !wide ? '100%' : '29%' }, selected && s.selectedOption, roomy && s.roomyOption, pressed && !disabled && s.pressed]}>
      {selected && <View style={s.selectedBadge}><GameText style={s.selectedBadgeText}>{round.mode === 'sequence' ? position : '✓'}</GameText></View>}
      <View style={[s.optionSymbolBox, { backgroundColor: option.color }]} accessible={false}><GameText style={s.optionSymbol}>{option.symbol}</GameText></View>
      <GameText style={[s.optionLabel, roomy && s.largeLabel]}>{option.label}</GameText>
      {roomy && option.description && <GameText style={s.optionDescription}>{option.description}</GameText>}
    </Pressable>;
  };

  return <View style={s.container}>
    <ScrollView ref={scroll} contentContainerStyle={s.content} accessibilityElementsHidden={overlayOpen} importantForAccessibility={overlayOpen ? 'no-hide-descendants' : 'auto'}>
      <View style={s.topBar}><Action label="← Voltar ao Ossi" onPress={requestExit} /><GameText style={s.demoLabel}>PRÁTICA LOCAL · SEM PRESSA</GameText></View>
      {run.stage === 'tutorial' ? <>
        <View style={s.introScene}><View style={s.sceneCircle} /><GameText style={s.introIcon} accessible={false}>{definition.icon}</GameText><Image source={ossi} style={s.introOssi} resizeMode="contain" accessibilityLabel="Ossi com kimono branco e faixa branca na cintura" /><View style={s.scenePill}><GameText style={s.scenePillText}>Vamos no seu ritmo 🌱</GameText></View></View>
        <GameText style={s.eyebrow}>{definition.eyebrow}</GameText>
        <GameText accessibilityRole="header" style={s.title}>{definition.title}</GameText>
        <GameText style={s.body}>{definition.goal}</GameText>
        <ReadAloud text={`${definition.title}. ${definition.goal}. ${definition.steps.join('. ')}`}/>
        <View style={s.steps}>{definition.steps.map((step, index) => <View key={step} style={s.step}><View style={s.stepNumber}><GameText style={s.stepNumberText}>{index + 1}</GameText></View><GameText style={s.stepText}>{step}</GameText></View>)}</View>
        <Action label="Vamos começar →" primary onPress={() => dispatch({ type: 'start' })} />
        <GameText style={s.note}>{definition.duration}</GameText><GameText style={s.note}>Sem som obrigatório e sem arrastar. Você pode jogar com ajuda.</GameText>
      </> : run.stage === 'result' ? <>
        <View style={s.resultBadge}><GameText style={s.resultBadgeText}>✓ Três descobertas nesta demonstração</GameText></View>
        <Image source={ossi} style={s.resultOssi} resizeMode="contain" accessibilityLabel="Ossi celebra sua participação" />
        <GameText accessibilityRole="header" style={[s.title, s.center]}>Olha o caminho que você fez!</GameText>
        <GameText style={[s.body, s.center]}>{definition.ending}</GameText>
        <Action label={review ? 'Fechar descobertas' : 'Rever minhas descobertas'} onPress={() => setReview(value => !value)} />
        {review && <View style={s.reviewList}>{definition.rounds.map((item, index) => <View key={item.id} style={s.reviewCard}><GameText style={s.reviewTitle}>{index + 1}. {item.title}</GameText><GameText style={s.body}>{item.success}</GameText></View>)}</View>}
        <Action label="↻ Jogar outra vez" primary onPress={() => { setReview(false); dispatch({ type: 'new-run', runId: newId(kind) }); }} />
        <Action label="Voltar ao meu Ossi →" onPress={onExit} />
        <GameText style={s.note}>Demonstração local. Resultados não são uma avaliação da criança.</GameText>
      </> : <>
        <GameText style={s.eyebrow}>{definition.title.toLocaleUpperCase('pt-BR')}</GameText>
        <ReadAloud text={`${round.prompt}. ${round.detail}. ${round.options.map(option=>option.label).join('. ')}`}/>
        <View style={s.roundHeading}><GameText accessibilityRole="header" style={[s.roundTitle, { flex: 1 }]}>{round.title}</GameText><Action label="Ⅱ Pausar" onPress={() => dispatch({ type: 'pause' })} disabled={overlayOpen} /></View>
        <View style={s.progress} accessibilityLabel={`Descoberta ${run.roundIndex + 1} de ${definition.rounds.length}`}>
          {definition.rounds.map((item, index) => <View key={item.id} style={[s.progressDot, index === run.roundIndex && s.progressActive, index < run.roundIndex && s.progressDone]} accessible={false}><GameText style={[s.progressText, index < run.roundIndex && s.primaryText]}>{index < run.roundIndex ? '✓' : index + 1}</GameText></View>)}
          <GameText style={s.progressLabel}>Uma descoberta de cada vez</GameText>
        </View>
        <View style={s.board}>
          <GameText style={s.prompt}>{round.prompt}</GameText><GameText style={[s.body, s.center]}>{round.detail}</GameText>
          {kind === 'patterns' ? <View style={s.bridgeScene}>
            <View style={s.patternRow}>{round.pattern?.map((id, index) => { const option = round.options.find(item => item.id === id); return <View key={`${id}-${index}`} style={s.bridgePiece} accessible accessibilityLabel={`Posição ${index + 1}: ${option?.label}`}><GameText style={s.pieceSymbol}>{option?.symbol}</GameText></View>; })}
              <View style={[s.bridgePiece, s.missingPiece]} accessible accessibilityLabel={run.answer.length ? `Sua peça: ${round.options.find(item => item.id === run.answer[0])?.label}` : 'Qual peça vem agora?'}><GameText style={s.pieceSymbol}>{round.options.find(item => item.id === run.answer[0])?.symbol || '?'}</GameText></View>
            </View><View style={s.river} accessible={false} />
          </View> : kind === 'stories' ? <View style={s.storySlots}>
            {[0, 1, 2].map(index => { const option = round.options.find(item => item.id === run.answer[index]); return <View key={index} style={s.storySlot} accessible accessibilityLabel={`${['Começo', 'Depois', 'Fim'][index]}: ${option?.label || 'escolha um cartão'}`}><GameText style={s.slotTitle}>{['COMEÇO', 'DEPOIS', 'FIM'][index]}</GameText><GameText style={s.slotSymbol}>{option?.symbol || '·'}</GameText><GameText style={s.slotLabel}>{option?.label || 'Escolha um cartão'}</GameText></View>; })}
          </View> : <View style={s.careScene}><GameText style={s.careSymbol} accessible={false}>{round.scene}</GameText><GameText style={s.careDescription}>{round.sceneLabel}</GameText></View>}
          <GameText style={s.choiceInstruction}>{round.mode === 'sequence' ? 'TOQUE NOS CARTÕES NA ORDEM DA HISTÓRIA' : 'ESCOLHA UM CAMINHO PARA EXPERIMENTAR'}</GameText>
          <View style={s.options}>{round.options.map(optionCard)}</View>
          {round.mode === 'sequence' && <View style={s.inlineActions}><Action label="↶ Desfazer último" disabled={!run.answer.length || run.stage !== 'playing'} onPress={() => dispatch({ type: 'undo' })} /><Action label="Reorganizar" disabled={!run.answer.length || run.stage !== 'playing'} onPress={() => dispatch({ type: 'clear' })} /></View>}
        </View>
        {run.stage === 'feedback' ? <View style={s.feedback} accessibilityLiveRegion="polite">
          <GameText style={s.feedbackTitle}>{success ? '🌱 Você encontrou um caminho!' : '💭 Podemos experimentar outro jeito'}</GameText><GameText style={s.body}>{success ? round.success : round.explanation}</GameText>
          <Action label={success ? run.roundIndex === 2 ? 'Ver minhas descobertas →' : 'Próxima descoberta →' : 'Tentar de outro jeito →'} primary onPress={() => dispatch({ type: success ? 'next' : 'retry' })} />
        </View> : <View style={s.controls}>
          {!!run.notice && <GameText style={s.notice} accessibilityLiveRegion="polite">{run.notice}</GameText>}
          {run.hintVisible && <View style={s.hint} accessibilityLiveRegion="polite"><GameText style={s.reviewTitle}>Uma pista do Ossi</GameText><GameText style={s.body}>{round.hint}</GameText></View>}
          <Action label={run.hintVisible ? 'Pista aberta' : '☀ Uma pista do Ossi'} disabled={run.hintVisible || overlayOpen} onPress={() => dispatch({ type: 'hint' })} />
          <Action label="Conferir meu caminho ✓" primary disabled={overlayOpen} onPress={() => dispatch({ type: 'check' })} />
        </View>}
      </>}
    </ScrollView>
    <Modal visible={overlayOpen} transparent animationType="none" onRequestClose={closeOverlay}>
      <View style={s.modalBackdrop}><ScrollView contentContainerStyle={s.modalScroll}><View style={s.modalCard} accessibilityViewIsModal>
        <GameText style={s.pauseIcon} accessible={false}>Ⅱ</GameText>
        <GameText accessibilityRole="header" style={s.roundTitle}>{exitRequested ? 'Guardar uma pausa?' : 'Uma pausa no caminho'}</GameText>
        <GameText style={s.body}>{exitRequested ? 'Você pode sair quando quiser. Sua brincadeira fica guardada neste aparelho para continuar depois.' : 'Suas escolhas continuam aqui. Podemos seguir quando você quiser.'}</GameText>
        <Pressable accessibilityRole="button" accessibilityLabel="Mais espaço e detalhes nos cartões" accessibilityState={{ selected: roomy }} onPress={() => setRoomy(value => !value)} style={[s.action, s.preference]}><GameText style={s.actionText}>{roomy ? '✓ Mais espaço e detalhes' : 'Mais espaço e detalhes'}</GameText></Pressable>
        <GameText style={s.note}>Tudo funciona sem som e sem arrastar. Não há limite de tempo.</GameText>
        <Action label="▷ Continuar jogando" primary onPress={closeOverlay} /><Action label="Sair por agora" onPress={leaveGame} />
      </View></ScrollView></View>
    </Modal>
  </View>;
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  content: { width: '100%', maxWidth: 900, alignSelf: 'center', padding: 18, paddingBottom: 40, gap: 14 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 4 },
  action: { minHeight: 48, minWidth: 48, paddingVertical: 13, paddingHorizontal: 17, borderRadius: 17, backgroundColor: '#EBF2E9', alignItems: 'center', justifyContent: 'center' },
  actionText: { color: colors.petrol, fontSize: 16, lineHeight: 23, fontWeight: '800', textAlign: 'center' },
  primary: { backgroundColor: colors.green, borderBottomWidth: 4, borderBottomColor: '#105B53' },
  primaryText: { color: '#FFFFFF' }, disabled: { opacity: 0.45 }, pressed: { opacity: 0.76 },
  demoLabel: { color: '#526C62', fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  introScene: { height: 238, backgroundColor: '#E4F0E6', borderRadius: 30, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: 8 },
  sceneCircle: { width: 205, height: 56, borderRadius: 120, backgroundColor: '#C8E1D0', position: 'absolute', bottom: 21 },
  introOssi: { width: 188, height: 210 }, introIcon: { position: 'absolute', right: 24, top: 20, fontSize: 32 },
  scenePill: { backgroundColor: '#FFFFFF', borderRadius: 24, paddingHorizontal: 17, paddingVertical: 9, position: 'absolute', bottom: 12 },
  scenePillText: { fontWeight: '800', color: colors.petrol, fontSize: 14 },
  eyebrow: { color: colors.green, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: colors.petrol, fontSize: 30, lineHeight: 37, fontWeight: '800' },
  roundTitle: { color: colors.petrol, fontSize: 23, lineHeight: 30, fontWeight: '800' },
  body: { color: '#456560', fontSize: 16, lineHeight: 24 }, center: { textAlign: 'center' },
  steps: { gap: 16, paddingVertical: 9 }, step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNumber: { backgroundColor: colors.mint, width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  stepNumberText: { color: colors.green, fontSize: 16, fontWeight: '800' },
  stepText: { flex: 1, color: colors.petrol, fontSize: 16, lineHeight: 24, fontWeight: '600', paddingTop: 3 },
  note: { color: '#526C62', textAlign: 'center', fontSize: 13, lineHeight: 20 },
  resultBadge: { backgroundColor: colors.mint, borderRadius: 20, paddingVertical: 10, paddingHorizontal: 15, alignSelf: 'center' },
  resultBadgeText: { color: colors.green, fontSize: 13, fontWeight: '800', textAlign: 'center' },
  resultOssi: { width: 180, height: 190, alignSelf: 'center' },
  reviewList: { gap: 12 }, reviewCard: { backgroundColor: '#FFFFFF', padding: 17, borderRadius: 19, gap: 6 },
  reviewTitle: { color: colors.petrol, fontSize: 16, fontWeight: '800', lineHeight: 23 },
  roundHeading: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  progress: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 6 },
  progressDot: { width: 33, height: 33, borderRadius: 17, borderWidth: 2, borderColor: '#D3E0D5', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  progressActive: { backgroundColor: colors.mint, borderColor: colors.green }, progressDone: { backgroundColor: colors.green, borderColor: colors.green },
  progressText: { color: colors.petrol, fontSize: 13, fontWeight: '800' },
  progressLabel: { flex: 1, color: '#526C62', fontSize: 12, lineHeight: 17, marginLeft: 3 },
  board: { borderWidth: 1, borderColor: '#DDE6D8', borderRadius: 26, backgroundColor: '#FFFCF6', padding: 16, gap: 10 },
  prompt: { color: colors.petrol, fontSize: 21, lineHeight: 28, textAlign: 'center', fontWeight: '800' },
  bridgeScene: { borderRadius: 20, backgroundColor: '#E1F0E9', overflow: 'hidden', paddingTop: 19, paddingBottom: 35, paddingHorizontal: 9, marginVertical: 8 },
  patternRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 7 },
  bridgePiece: { minWidth: 49, minHeight: 52, padding: 6, borderRadius: 11, backgroundColor: '#FFFFFF', borderBottomWidth: 4, borderBottomColor: '#B79D77', alignItems: 'center', justifyContent: 'center' },
  missingPiece: { borderWidth: 2, borderStyle: 'dashed', borderColor: colors.green, backgroundColor: colors.mint },
  pieceSymbol: { fontSize: 23, fontWeight: '800', color: colors.petrol },
  river: { height: 15, position: 'absolute', bottom: 0, left: 0, right: 0, borderTopLeftRadius: 120, borderTopRightRadius: 120, backgroundColor: '#BEDDDF' },
  storySlots: { flexDirection: 'row', gap: 7, marginVertical: 8 },
  storySlot: { flex: 1, minHeight: 124, borderRadius: 15, backgroundColor: '#FFFFFF', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#A8C5B5', padding: 7, alignItems: 'center', justifyContent: 'center', gap: 6 },
  slotTitle: { fontSize: 10, fontWeight: '800', color: '#526C62' }, slotSymbol: { fontSize: 29 },
  slotLabel: { fontSize: 12, lineHeight: 16, fontWeight: '700', color: colors.petrol, textAlign: 'center' },
  careScene: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 22, backgroundColor: '#E4F1E7', padding: 18, marginVertical: 8 },
  careSymbol: { fontSize: 45 }, careDescription: { flex: 1, color: colors.petrol, fontSize: 16, lineHeight: 23, fontWeight: '700' },
  choiceInstruction: { color: '#526C62', fontSize: 10, fontWeight: '800', letterSpacing: 0.6, lineHeight: 16 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  option: { flexGrow: 1, minWidth: 78, minHeight: 142, backgroundColor: '#FFFFFF', borderWidth: 2, borderBottomWidth: 5, borderColor: '#E1E9DF', borderRadius: 22, padding: 11, alignItems: 'center', justifyContent: 'center', gap: 10 },
  selectedOption: { backgroundColor: '#F0FAF3', borderColor: colors.green }, roomyOption: { minHeight: 178, padding: 19 },
  selectedBadge: { position: 'absolute', top: 7, right: 7, width: 23, height: 23, borderRadius: 12, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  selectedBadgeText: { fontSize: 12, fontWeight: '800', color: '#FFFFFF' },
  optionSymbolBox: { minWidth: 50, minHeight: 54, borderRadius: 15, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
  optionSymbol: { fontSize: 28, fontWeight: '800', color: colors.petrol },
  optionLabel: { color: colors.petrol, fontSize: 14, lineHeight: 20, fontWeight: '800', textAlign: 'center' }, largeLabel: { fontSize: 18, lineHeight: 25 },
  optionDescription: { color: '#456560', textAlign: 'center', fontSize: 14, lineHeight: 21 },
  inlineActions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 5 },
  feedback: { backgroundColor: '#E7F5EB', borderWidth: 1, borderColor: '#B6D3C3', borderRadius: 23, padding: 18, gap: 14 },
  feedbackTitle: { color: colors.petrol, fontSize: 19, lineHeight: 26, fontWeight: '800' }, controls: { gap: 12 },
  notice: { borderRadius: 17, backgroundColor: '#FFF0CE', padding: 14, color: colors.petrol, fontSize: 16, lineHeight: 23, fontWeight: '700' },
  hint: { borderRadius: 19, backgroundColor: '#EAF2DF', padding: 16, gap: 5 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,63,70,0.43)', justifyContent: 'center' },
  modalScroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 22 },
  modalCard: { width: '100%', maxWidth: 450, borderRadius: 28, backgroundColor: colors.cream, padding: 24, gap: 17 },
  pauseIcon: { alignSelf: 'flex-start', backgroundColor: colors.mint, borderRadius: 15, color: colors.green, fontSize: 25, fontWeight: '800', paddingVertical: 9, paddingHorizontal: 16 },
  preference: { backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#BDD7C7' },
});
