import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Svg, {Circle,Path} from 'react-native-svg';
import { gameDefinitions, learningDefinitions, MAX_CHILD_ARTWORKS,creationRecordKey } from '@classoss/core';
import { Avatar, Button, Card, C, Empty, Field, Icon, Ossi, Pill, Row, S, Txt } from './ui';
import type { ScreenProps } from './types';
import {CompanionScreen,supportsCompanionScreen} from './child/CompanionScreens';
import {PetAvatar} from './child/PetAvatar';
import {PaintingScreen,supportsPaintingScreen} from './child/PaintingScreens';
import {ReadAloud} from './child/ReadAloud';

type Preferences = { large: boolean; contrast: boolean; still: boolean };
const defaultPreferences: Preferences = { large: false, contrast: false, still: true };
function T(props: React.ComponentProps<typeof Txt>) { return <Txt {...props}/>; }

const palette = ['#16786F', '#173F46', '#E8B74A', '#D97965', '#7B71A0', '#78A7B4','#FFFEFA'];
const colorNames = ['Verde', 'Verde-petróleo', 'Amarelo', 'Coral', 'Lilás', 'Azul suave','Borracha'];
type Point = [number, number];
type Stroke = { c: number; s: number; points: Point[] };
type Drawing = { v: 1; strokes: Stroke[] };
const DRAWING_KEY = 'ALU-012-DRAWING';
const TEXT_DRAFT_KEY = 'ALU-015-DRAFT';
const latest = (p: ScreenProps, key: string) => p.state.records[key]?.[0] || '';
function workKey(p:ScreenProps,key:string){const selected=latest(p,'ALU-ACTIVITY');const scope=p.state.activities.some(activity=>activity.id===selected)?selected:'free';return creationRecordKey(key,scope);}
const latestWork=(p:ScreenProps,key:string)=>latest(p,workKey(p,key));
function readTextDraft(p: ScreenProps): string {
  const value = p.state.records[workKey(p,TEXT_DRAFT_KEY)]?.[0];
  return typeof value === 'string' ? value.startsWith('v1:') ? value.slice(3) : value : latestWork(p, 'ALU-015-TEXT');
}
function useDraftLeaveGuard(p: ScreenProps, dirty: boolean, save: () => void, discard: () => void) {
  const current = useRef({ p, save, discard });
  current.current = { p, save, discard };
  useEffect(() => {
    if (!dirty || !p.registerLeaveGuard) return;
    p.registerLeaveGuard(proceed => {
      const close = () => current.current.p.closeDialog?.();
      const finish = (saveChanges: boolean) => {
        const actions = current.current;
        if (saveChanges) actions.save(); else actions.discard();
        actions.p.registerLeaveGuard?.(null);
        close();
        proceed();
      };
      current.current.p.showDialog({
        title: 'Guardar seu trabalho antes de sair?',
        body: 'Você pode continuar criando, guardar um rascunho neste aparelho ou descartar só as alterações que ainda não guardou.',
        hideDefaultActions: true,
        content: <View style={{ gap: 11 }}>
          <Button onPress={close}>Continuar criando</Button>
          <Button variant="secondary" onPress={() => finish(true)}>Guardar rascunho e sair</Button>
          <Button variant="ghost" onPress={() => finish(false)}>Descartar alterações e sair</Button>
        </View>,
      });
    });
    return () => p.registerLeaveGuard?.(null);
  }, [dirty, p.registerLeaveGuard]);
}
function readPreferences(value: string): Preferences { try { return { ...defaultPreferences, ...JSON.parse(value) }; } catch { return defaultPreferences; } }
function readDrawing(value: string): Drawing {
  try {
    const data = JSON.parse(value) as { v: number; strokes: { c: number; s: number; p: string }[] };
    if (data.v !== 1 || !Array.isArray(data.strokes)) return { v: 1, strokes: [] };
    return { v: 1, strokes: data.strokes.slice(0, 64).filter(stroke=>stroke&&typeof stroke.p==='string').map(stroke => ({ c: Math.max(0, Math.min(6, Number(stroke.c) || 0)), s: Math.max(12, Math.min(55, Number(stroke.s) || 30)), points: (stroke.p.match(/.{4}/g) || []).map(encoded => [parseInt(encoded.slice(0, 2), 36), parseInt(encoded.slice(2, 4), 36)] as Point).filter(point => point.every(n => Number.isFinite(n) && n >= 0 && n <= 999)) })) };
  } catch { return { v: 1, strokes: [] }; }
}
function encodeDrawing(drawing: Drawing): string {
  let stride = 1;
  let json = '';
  do {
    json = JSON.stringify({ v: 1, strokes: drawing.strokes.slice(0, 64).map(stroke => ({ c: stroke.c, s: stroke.s, p: stroke.points.filter((_, index) => index % stride === 0 || index === stroke.points.length - 1).map(point => point.map(n => Math.round(n).toString(36).padStart(2, '0')).join('')).join('') })) });
    stride += 1;
  } while (json.length > 9000 && stride < 500);
  return json;
}
function DrawingPreview({ drawing, height = 200 }: { drawing: Drawing; height?: number }) {
  return <View pointerEvents="none" style={{ height, width: '100%', overflow: 'hidden', backgroundColor: '#FFFEFA', borderRadius: 18 }} accessible accessibilityLabel={`Desenho de demonstração com ${drawing.strokes.length} traços`}>
    <Svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none">{drawing.strokes.map((stroke,index)=>stroke.points.length===1?<Circle key={index} cx={stroke.points[0][0]} cy={stroke.points[0][1]} r={stroke.s/2} fill={palette[stroke.c]}/>:<Path key={index} d={stroke.points.map((point,i)=>`${i?'L':'M'}${point[0]} ${point[1]}`).join(' ')} stroke={palette[stroke.c]} strokeWidth={stroke.s} strokeLinecap="round" strokeLinejoin="round" fill="none"/>)}</Svg>
    {!drawing.strokes.length && <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><T size={14} color={C.muted}>Seu desenho aparece aqui</T></View>}
  </View>;
}

function DrawingEditor({ p }: { p: ScreenProps }) {
  const [drawing, setDrawing] = useState<Drawing>(() => readDrawing(latestWork(p, DRAWING_KEY)));
  const [redo,setRedo]=useState<Stroke[]>([]);
  const [color, setColor] = useState(0);
  const [brush, setBrush] = useState(30);
  const [width, setWidth] = useState(300);
  const savedDrawing = useRef<string | null>(null);
  const serializedDrawing = useMemo(() => encodeDrawing(drawing), [drawing]);
  if (savedDrawing.current === null) savedDrawing.current = serializedDrawing;
  const choices = useRef({ color, brush, width }); choices.current = { color, brush, width };
  const drawingRef = useRef(drawing); drawingRef.current = drawing;
  const start = useRef<Point>([0, 0]);
  const strokeActive = useRef(false);
  const normalize = (x: number, y: number): Point => [Math.max(0, Math.min(999, Math.round(x / choices.current.width * 1000))), Math.max(0, Math.min(999, Math.round(y / 280 * 1000)))];
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true,
    onStartShouldSetPanResponderCapture: () => true, onMoveShouldSetPanResponderCapture: () => true,
    onPanResponderTerminationRequest: () => false, onShouldBlockNativeResponder: () => true,
    onPanResponderGrant: event => {
      strokeActive.current = false;
      if (drawingRef.current.strokes.length >= 64) { p.notify('Você já fez muitos traços. Guarde este desenho ou desfaça um traço para continuar.'); return; }
      setRedo([]);
      strokeActive.current = true;
      start.current = [event.nativeEvent.locationX, event.nativeEvent.locationY];
      const point = normalize(...start.current);
      setDrawing(previous => ({ v: 1, strokes: [...previous.strokes, { c: choices.current.color, s: choices.current.brush, points: [point] }] }));
    },
    onPanResponderMove: (_event, gesture) => {
      if (!strokeActive.current) return;
      const point = normalize(start.current[0] + gesture.dx, start.current[1] + gesture.dy);
      setDrawing(previous => {
        if (!previous.strokes.length) return previous;
        const strokes = previous.strokes.slice(); const stroke = strokes[strokes.length - 1]; const last = stroke.points[stroke.points.length - 1];
        if (Math.hypot(point[0] - last[0], point[1] - last[1]) < 6) return previous;
        const points = stroke.points.length > 240 ? stroke.points.filter((_, index) => index % 2 === 0) : stroke.points;
        strokes[strokes.length - 1] = { ...stroke, points: [...points, point] };
        return { v: 1, strokes };
      });
    },
    onPanResponderRelease: () => { strokeActive.current = false; },
    onPanResponderTerminate: () => { strokeActive.current = false; },
  })).current;
  const saveDraft = () => {
    const value = encodeDrawing(drawingRef.current);
    savedDrawing.current = value;
    p.dispatch({ type: 'replace-record', screenId: workKey(p,DRAWING_KEY), value });
  };
  useDraftLeaveGuard(p, serializedDrawing !== savedDrawing.current, saveDraft, () => setDrawing(readDrawing(savedDrawing.current || '')));
  const save = () => { if (!drawing.strokes.length) { p.notify('Faça um traço ou coloque uma forma antes de continuar.'); return; } saveDraft(); p.registerLeaveGuard?.(null); p.dispatch({ type: 'replace-record', screenId: workKey(p,'ALU-011-FORMAT'), value: 'drawing' }); p.navigate('ALU-016'); };
  const addShape = () => { if (drawing.strokes.length >= 64) { p.notify('Guarde este desenho ou desfaça um traço antes de colocar uma forma.'); return; } setRedo([]);setDrawing(previous => ({ v: 1, strokes: [...previous.strokes, { c: color, s: brush, points: Array.from({ length: 33 }, (_, i) => [500 + Math.cos(i / 32 * Math.PI * 2) * 190, 470 + Math.sin(i / 32 * Math.PI * 2) * 220] as Point) }] })); };
  return <>
    <T size={28} bold>Minha ideia no papel</T><T color={C.muted}>Desenhe com o dedo. Também dá para colocar uma forma sem arrastar.</T>
    <View {...pan.panHandlers} onLayout={event => setWidth(event.nativeEvent.layout.width)} style={[{ height: 284, borderWidth: 2, borderColor: '#B5D4C2', borderRadius: 20, overflow: 'hidden', backgroundColor: '#FFFEFA' }, Platform.OS === 'web' ? { touchAction: 'none' } as unknown as ViewStyle : undefined]} accessibilityLabel="Folha para desenhar com o dedo; alternativa de colocar forma abaixo"><DrawingPreview drawing={drawing} height={280} /></View>
    <Row style={{ flexWrap: 'wrap', justifyContent: 'space-between', gap: 7 }}>{palette.map((value, index) => <Pressable key={value} accessibilityRole="button" accessibilityLabel={`Cor ${colorNames[index]}`} accessibilityState={{ selected: color === index }} onPress={() => setColor(index)} style={{ minWidth: 44, minHeight: 48, padding: 5, justifyContent: 'center', alignItems: 'center', borderWidth: color === index ? 2 : 0, borderColor: C.petrol, borderRadius: 15 }}><View style={{ width: 29, height: 29, backgroundColor: value, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }}>{color === index && <Txt color="#FFFFFF" bold>✓</Txt>}</View></Pressable>)}</Row>
    <Row style={{ flexWrap: 'wrap' }}>{[18, 30, 44].map((size, index) => <Button key={size} variant={brush === size ? 'secondary' : 'ghost'} onPress={() => setBrush(size)}>{['Fino', 'Médio', 'Grosso'][index]}</Button>)}</Row>
    <Row style={{ flexWrap: 'wrap' }}><Button icon="arrow-undo-outline" disabled={!drawing.strokes.length} variant="secondary" onPress={() => {const last=drawing.strokes.at(-1);if(last){setRedo(old=>[last,...old]);setDrawing({v:1,strokes:drawing.strokes.slice(0,-1)});}}}>Desfazer traço</Button><Button icon="arrow-redo-outline" disabled={!redo.length} variant="secondary" onPress={()=>{if(redo[0]){setDrawing(old=>({v:1,strokes:[...old.strokes,redo[0]]}));setRedo(old=>old.slice(1));}}}>Refazer traço</Button><Button icon="ellipse-outline" variant="secondary" onPress={addShape}>Colocar forma</Button></Row>
    <Button onPress={save} icon="arrow-forward">Ver meu trabalho</Button>
    <Button variant="ghost" onPress={() => p.showDialog({ title: 'Começar em outra folha?', body: 'Os traços desta folha serão apagados. Você também pode voltar e guardar seu desenho primeiro.', confirm: 'Apagar esta folha', onConfirm: () => {setRedo([]);setDrawing({ v: 1, strokes: [] });} })}>Limpar esta folha</Button>
    <T size={11} color={C.muted}>Produção fictícia, guardada localmente ao tocar em Ver meu trabalho. Não é enviada a uma escola.</T>
  </>;
}

function GardenScene({ extra = false }: { extra?: boolean }) { return <View style={ss.garden}><View style={ss.sun} /><Row style={{ justifyContent: 'space-around', alignItems: 'flex-end', paddingTop: 35 }}>{(extra ? ['🌱', '🌿', '🌼', '🌷', '🌱'] : ['🌱', '🌿', '🌼', '🌱']).map((plant, index) => <View key={index} style={{ alignItems: 'center' }}><T size={32 + index % 2 * 10}>{plant}</T><View style={{ width: 37, height: 25, backgroundColor: index % 2 ? '#C39065' : '#AE7656', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }} /></View>)}</Row></View>; }
function Tile({ title, subtitle, symbol, background, onPress }: { title: string; subtitle: string; symbol: string; background: string; onPress: () => void }) { return <Pressable accessibilityRole="button" accessibilityLabel={`${title}. ${subtitle}`} onPress={onPress} style={({ pressed }) => [ss.tile, { backgroundColor: background, opacity: pressed ? 0.75 : 1 }]}><T size={30}>{symbol}</T><T size={17} bold>{title}</T><T size={11} color="#526C62">{subtitle}</T></Pressable>; }

export function StudentScreen(p: ScreenProps) {
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [text, setText] = useState(() => readTextDraft(p));
  const savedText = useRef(text);
  const textRef = useRef(text); textRef.current = text;
  const [storyPage, setStoryPage] = useState(0);
  const [revealHelp, setRevealHelp] = useState(false);
  const savedWork=useRef(false);
  const prefs = readPreferences(latest(p, 'ALU-029-PREFS'));
  const drawing = readDrawing(latestWork(p, DRAWING_KEY));
  const format = latestWork(p, 'ALU-011-FORMAT');
  const activityId = latest(p, 'ALU-ACTIVITY');
  const activity = p.state.activities.find(item => item.id === activityId);
  const schoolActivity=activity||p.state.activities[0];
  const record = (key: string, value: string) => p.dispatch({ type: 'record', screenId: key, value });
  const replace=(key:string,value:string)=>p.dispatch({type:'replace-record',screenId:key,value});
  const beginFree=()=>{const prior=latest(p,creationRecordKey('ALU-CURRENT-WORK-ID','free'));if(prior){for(const key of ['ALU-012-DRAWING','ALU-015-TEXT','ALU-011-FORMAT'])replace(creationRecordKey(key,'free'),'');replace(creationRecordKey(TEXT_DRAFT_KEY,'free'),'v1:');}replace('ALU-ACTIVITY','free');replace(creationRecordKey('ALU-CURRENT-WORK-ID','free'),'');p.navigate('ALU-011');};
  const keepWork=()=>{
    if(savedWork.current)return;
    const existingId=latestWork(p,'ALU-CURRENT-WORK-ID');
    if(!existingId&&p.state.childWorld.creations.length>=MAX_CHILD_ARTWORKS){p.notify('Sua galeria já tem 60 criações. Você pode rever e organizar suas obras antes de guardar outra.');return;}
    const kind=format==='drawing'?'drawing':format==='text'?'text':'coloring';
    const payload=kind==='drawing'?encodeDrawing(drawing):kind==='text'?latestWork(p,'ALU-015-TEXT'):JSON.stringify({v:1,templateId:'garden',colors:{sky:'#D9EFE4',ground:'#78A7B4',sun:'#E8B74A',stem:'#16786F','left-leaf':'#16786F','right-leaf':'#16786F',petals:'#D97965','flower-center':'#E8B74A'}});
    const id=existingId||`art-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    savedWork.current=true;
    p.dispatch({type:'child',action:{type:'save-artwork',artwork:{id,title:activity?.title||(kind==='drawing'?'Meu desenho livre':kind==='text'?'Minha história':'Jardim de exemplo'),kind,payload,createdAt:new Date().toISOString(),activityId:activity?.id||null}}});
    replace(workKey(p,'ALU-CURRENT-WORK-ID'),id);replace('CHILD-ARTWORK-ID',id);
    if(activity){p.dispatch({type:'submit-activity',id:activity.id});record('ALU-016-WORK',JSON.stringify({activityId:activity.id,format}));p.notify('Trabalho de exemplo guardado; envio escolar apenas simulado.');p.navigate('ALU-017');}
    else{p.notify('Sua criação está guardada na galeria deste aparelho.');p.navigate('ALU-036');}
  };
  const saveTextDraft = () => {
    const value = textRef.current.slice(0, 1500);
    savedText.current = value;
    p.dispatch({ type: 'replace-record', screenId: workKey(p,TEXT_DRAFT_KEY), value: 'v1:' + value });
  };
  useDraftLeaveGuard(p, p.id === 'ALU-015' && text !== savedText.current, saveTextDraft, () => setText(savedText.current));
  const openTool = (value: string, id: string) => { replace(workKey(p,'ALU-011-FORMAT'), value); p.navigate(id); };
  const setPreference = (key: keyof Preferences) => record('ALU-029-PREFS', JSON.stringify({ ...prefs, [key]: !prefs[key] }));
  const enterDemo = () => { p.setRole('student'); p.navigate('ALU-005'); };
  const adultGate = () => p.showDialog({ title: 'Um adulto continua daqui', body: 'Esta passagem é apenas uma demonstração. Não autentica um adulto nem protege informações reais. Peça a um adulto com você para explorar a área da família.', confirm: 'Continuar demonstração com adulto', onConfirm: () => { p.setRole('family'); p.navigate('FAM-001'); } });
  const workExists = format === 'drawing' ? drawing.strokes.length > 0 : format === 'text' ? !!latestWork(p, 'ALU-015-TEXT').trim() : format === 'illustration';
  const workPreview = <Card>{format === 'drawing' ? <DrawingPreview drawing={drawing} height={230} /> : format === 'text' ? <View style={{ padding: 12, minHeight: 140, backgroundColor: '#FFFCF6', borderRadius: 18 }}><T size={19}>{latestWork(p, 'ALU-015-TEXT')}</T></View> : format === 'illustration' ? <><GardenScene /><Pill>Ilustração de exemplo · não é uma foto</Pill></> : <Empty title="Sua ideia começa aqui" body="Escolha uma forma de contar sua descoberta." />}</Card>;
  const frame = (children: React.ReactNode) => <View style={[S.screen, prefs.contrast && { backgroundColor: '#FFFFFF' }]}>{children}</View>;
  const header = (title: string, subtitle?: string) => <><T size={12} bold color={C.green}>MEU MUNDO CLASSOSS</T><T size={29} bold>{title}</T>{subtitle && <T color={C.muted}>{subtitle}</T>}</>;

  if(supportsCompanionScreen(p.id))return <CompanionScreen {...p}/>;
  if(supportsPaintingScreen(p.id))return <PaintingScreen {...p}/>;
  if(p.id==='ALU-021')return <CompanionScreen {...p} id="ALU-040"/>;
  if(p.id==='ALU-022')return <CompanionScreen {...p} id="ALU-039"/>;

  if (p.id === 'ALU-001') return frame(<>
    <Pill>UM TEMPO PARA DESCOBRIR</Pill><T size={35} bold>Oi! O Ossi{ '\n' }está por aqui.</T>
    <View style={ss.welcomeScene}><View style={ss.ossiShadow} /><Ossi size={235} /><View style={ss.welcomePill}><T size={13} bold>Aprender, criar e cuidar 🌱</T></View></View>
    <T size={17} style={{ textAlign: 'center' }}>Seu cantinho de pequenas descobertas começa aqui.</T>
    <Button icon="qr-code-outline" onPress={() => p.navigate('ALU-002')}>Usar meu cartão</Button><Button variant="secondary" onPress={() => p.navigate('ALU-003')}>Digitar meu código</Button><Button variant="ghost" onPress={() => p.navigate('ALU-004')}>Preparar com um adulto</Button>
    <T size={11} color={C.muted} style={{ textAlign: 'center' }}>Só dados fictícios. Você não precisa de e-mail ou celular.</T>
  </>);
  if (p.id === 'ALU-002') return frame(<>
    {header('Seu cartão abre o caminho.', 'Nesta demonstração não vamos abrir a câmera. Use o cartão ilustrado abaixo.')}
    <Card style={{ alignItems: 'center', backgroundColor: C.mint, padding: 26 }}><View style={{ backgroundColor: 'white', borderRadius: 24, padding: 24 }}><Icon name="qr-code-outline" size={128} /></View><Pill bg="white">CARTÃO DE EXEMPLO · OSSI2026</Pill><T bold>Lia · Colégio Jardim</T></Card>
    <Button onPress={() => { p.notify('Cartão de exemplo conferido. Nenhuma câmera foi usada.'); enterDemo(); }}>Conferir cartão de exemplo</Button><Button variant="secondary" onPress={() => p.navigate('ALU-003')}>Prefiro digitar o código</Button><Button variant="ghost" onPress={() => p.navigate('ALU-001')}>Voltar</Button>
  </>);
  if (p.id === 'ALU-003') return frame(<>
    {header('Um código para entrar.', 'Peça seu cartão a um adulto. Para brincar nesta demonstração, use OSSI2026.')}
    <View style={{ alignItems: 'center' }}><Ossi size={145} /></View><Field label="Meu código de exemplo" value={code} onChangeText={value => { setCode(value.toUpperCase().replace(/\s/g, '').slice(0, 8)); setCodeError(''); }} placeholder="OSSI2026" error={codeError} />
    <Button onPress={() => { if (code !== 'OSSI2026') { setCodeError('Nesta demonstração, o código é OSSI2026. Vamos tentar?'); return; } enterDemo(); }}>Conferir meu código</Button><Button variant="ghost" onPress={() => p.navigate('ALU-002')}>Usar o cartão de exemplo</Button><T size={12} color={C.muted}>Este código só demonstra a navegação. Ele não é uma senha de verdade.</T>
  </>);
  if (p.id === 'ALU-004') return frame(<>
    {header('Um adulto prepara. A criança descobre.', 'Confira o perfil e entregue o aparelho para um momento com o Ossi.')}
    <Card><Row><Avatar name="Lia Martins" size={58} /><View style={{ flex: 1 }}><T size={20} bold>Lia</T><T size={12} color={C.muted}>2º ano A · Colégio Jardim</T></View><Pill>Exemplo</Pill></Row><T color={C.muted}>Atividades, trabalhos próprios e jogos locais. Sem compras e sem conversa pública.</T></Card>
    <Card style={{ backgroundColor: '#FFF0D3' }}><T bold>Passagem adulta simulada</T><T size={13}>Este botão não autentica ninguém nem registra consentimento. A autorização real virá com o backend. Não cadastre crianças reais.</T></Card><Button onPress={enterDemo}>Continuar demonstração com adulto</Button><Button variant="ghost" onPress={() => p.navigate('ALU-001')}>Voltar ao início infantil</Button>
  </>);
  if (p.id === 'ALU-005') return frame(<>
    {header('Este é você?', 'Confira antes de abrir seu cantinho.')}
    <Card style={{ alignItems: 'center', backgroundColor: C.mint, paddingVertical: 30 }}><Avatar name="Lia" size={86} /><T size={30} bold>Lia</T><T size={15}>Turma 2º ano A</T><Pill bg="white">Colégio Jardim · exemplo</Pill><Ossi size={140} /></Card><Button onPress={() => p.navigate(latest(p, 'ALU-007-SEEN') ? 'ALU-008' : 'ALU-007')}>Sou eu! →</Button><Button variant="secondary" onPress={() => { setCode(''); p.navigate('ALU-001'); }}>Esse não sou eu</Button>
  </>);
  if (p.id === 'ALU-006') return frame(<>
    {header('Onde vamos descobrir hoje?', 'Só os contextos fictícios deste perfil aparecem aqui.')}
    {['Colégio Jardim · 2º ano A', 'Ateliê de experiências · exemplo'].map((context, index) => <Card key={context} onPress={() => { record('ALU-006-CONTEXT', context); p.navigate('ALU-008'); }}><Row><Avatar name={index ? 'Ateliê Experiências' : 'Colégio Jardim'} color={index ? '#F7E9C9' : C.mint} /><View style={{ flex: 1 }}><T bold>{context.split(' · ')[0]}</T><T size={12} color={C.muted}>{context.split(' · ')[1]}</T></View><Icon name="arrow-forward" /></Row></Card>)}
    <T size={12} color={C.muted}>Troca de contexto ilustrativa. Autorizações e isolamento de dados reais ainda não estão conectados.</T>
  </>);
  if (p.id === 'ALU-007') return frame(<>
    <View style={ss.welcomeScene}><Ossi size={245} /></View><Pill>OI, EU SOU O OSSI</Pill><T size={31} bold>Vamos descobrir{ '\n' }juntos?</T><T size={17}>Aqui você pode escolher um bichinho, criar uma ideia e brincar no seu ritmo.</T><Card><T bold>Não precisa acertar de primeira.</T><T color={C.muted}>Pode pedir ajuda, tentar de outro jeito ou parar. Seu companheiro continua por aqui.</T></Card><Button onPress={() => { record('ALU-007-SEEN', 'yes'); p.navigate(p.state.childWorld.pet.chosen?'ALU-008':'ALU-031'); }}>Escolher meu companheiro →</Button><Button variant="secondary" onPress={() => p.navigate('ALU-029')}>Meu jeito de usar</Button>
  </>);
  if (p.id === 'ALU-008') return frame(<>
    <Row style={{ justifyContent: 'space-between' }}><View><T size={12} color={C.muted}>UM NOVO JEITO DE DESCOBRIR</T><T size={31} bold>Oi, Lia! ☀️</T></View><Avatar name="Lia" size={49} /></Row>
    <Pressable accessibilityRole="button" accessibilityLabel="Escolher contexto escolar" onPress={() => p.navigate('ALU-006')} style={{ minHeight: 44, justifyContent: 'center' }}><T size={12} bold color={C.green}>{latest(p, 'ALU-006-CONTEXT') || 'Colégio Jardim · 2º ano A'} ⌄</T></Pressable>
    <View style={ss.homeHero}><View style={{ flex: 1, maxWidth: '56%', gap: 9 }}><Pill bg="#BFDDCC">MEU CANTINHO</Pill><T size={27} bold>Uma ideia.{ '\n' }Mil descobertas.</T><T size={13} color="#42675B">{p.state.childWorld.pet.nickname} vai com você!</T><Pressable accessibilityRole="button" onPress={()=>p.navigate(p.state.childWorld.pet.chosen?'ALU-024':'ALU-031')} style={{minHeight:48,justifyContent:'center'}}><T size={12} bold color={C.green}>{p.state.childWorld.pet.chosen?'Trocar o visual ↗':'Escolher meu bichinho ↗'}</T></Pressable></View><View style={{ position: 'absolute', right: -9, bottom: 0 }}><PetAvatar pet={p.state.childWorld.pet} size={187} /></View></View>
    <View style={ss.tiles}><Tile title="Vamos brincar" subtitle="6 jogos para descobrir" symbol="🧩" background="#E4EFE8" onPress={() => p.navigate('JOG-001')} /><Tile title="Pintar e criar" subtitle="Um mundo de cores" symbol="🎨" background="#FAECC8" onPress={() => p.navigate('ALU-033')} /><Tile title="Meu bichinho" subtitle="Um visual só meu" symbol="🐾" background="#E8EEDF" onPress={() => p.navigate('ALU-023')} /><Tile title="Minha galeria" subtitle={`${p.state.childWorld.creations.length} ideias guardadas`} symbol="🖼️" background="#F3E7DE" onPress={() => p.navigate('ALU-035')} /></View>
    <Card onPress={()=>p.navigate('ALU-037')}><Row><View style={{backgroundColor:'#F4E8C9',borderRadius:18,padding:12}}><Icon name="happy-outline" size={28}/></View><View style={{flex:1}}><T bold>Como estou me sentindo?</T><T size={12} color={C.muted}>Todo sentimento merece cuidado.</T></View><Icon name="chevron-forward"/></Row></Card>
    {schoolActivity && <Card onPress={() => {replace('ALU-ACTIVITY',schoolActivity.id);p.navigate('ALU-010');}}><Row><View style={{ backgroundColor: C.mint, padding: 13, borderRadius: 17 }}><Icon name="leaf-outline" size={27} /></View><View style={{ flex: 1 }}><T size={11} color={C.muted}>UM CONVITE DA SUA TURMA</T><T bold>{schoolActivity.title}</T></View><Icon name="arrow-forward" /></Row></Card>}
    <Row style={{flexWrap:'wrap'}}><Button variant="secondary" onPress={beginFree}>Desenhar livre</Button><Button variant="secondary" onPress={()=>p.navigate('ALU-039')}>Meu caminho</Button></Row>
    <Button variant="ghost" icon="help-circle-outline" onPress={() => p.navigate('ALU-030')}>Pedir ajuda ou terminar</Button>
  </>);
  if (p.id === 'ALU-009') return frame(<>
    {header('O que vamos descobrir?', 'Cada trabalho pode começar com uma pequena ideia.')}
    {p.state.activities.length ? p.state.activities.map(item => <Card key={item.id} onPress={() => { record('ALU-ACTIVITY', item.id); p.navigate('ALU-010'); }}><Row><View style={{ backgroundColor: item.status === 'approved' ? C.mint : '#FAECC9', padding: 14, borderRadius: 17 }}><Icon name={item.status === 'approved' ? 'checkmark-outline' : 'brush-outline'} /></View><View style={{ flex: 1, gap: 5 }}><T size={18} bold>{item.title}</T><T size={12} color={C.muted}>{item.format}</T><Pill>{item.status === 'approved' ? 'Já no meu caminho' : item.status === 'submitted' ? 'Com meu professor' : 'Posso começar'}</Pill></View><Icon name="chevron-forward" /></Row></Card>) : <Empty title="Hoje você pode escolher" body="Que tal começar um desenho ou brincar?" />}
    <Button variant="secondary" onPress={beginFree}>Criar por minha conta</Button>
  </>);
  if (p.id === 'ALU-010') return frame(<>
    {header(schoolActivity?.title || 'Uma descoberta para contar', 'Um convite da Profa. Marina · dados de exemplo')}
    <GardenScene /><Card><T size={18} bold>Vamos observar?</T><T>{schoolActivity?.description || 'Observe uma planta e conte o que descobriu.'}</T>{['Olhe com calma para o que chamou sua atenção.', 'Escolha como quer contar sua ideia.', 'Veja seu trabalho antes de enviar.'].map((step, index) => <Row key={step}><Pill>{index + 1}</Pill><T style={{ flex: 1 }}>{step}</T></Row>)}</Card>
    <Card style={{ backgroundColor: '#EAF3E8' }}><Row><Icon name="shield-checkmark-outline" /><T bold>Quem vai ver?</T></Row><T size={13}>Primeiro, seu professor. Sua família verá depois da aprovação, na versão conectada.</T></Card><Button disabled={!schoolActivity} onPress={() => {if(schoolActivity){replace('ALU-ACTIVITY',schoolActivity.id);replace(creationRecordKey('ALU-CURRENT-WORK-ID',schoolActivity.id),'');p.navigate(schoolActivity.status === 'submitted' ? 'ALU-017' : 'ALU-011');}}}>{schoolActivity?.status === 'submitted' ? 'Ver meu envio de exemplo' : 'Quero começar →'}</Button><Button variant="ghost" onPress={() => p.navigate('ALU-030')}>Quero pedir ajuda</Button>
  </>);
  if (p.id === 'ALU-011') return frame(<>
    {header('Como quero contar?', 'Uma ideia pode aparecer de muitos jeitos.')}
    <ReadAloud text="Como quero contar? Você pode desenhar com traços, cores e formas, escolher uma pintura, usar uma ilustração de exemplo ou escrever uma ideia. Pode fazer com ajuda."/>
    <View style={ss.tiles}><Tile title="Desenhar" subtitle="Traços, cores e formas" symbol="🖍️" background="#FAECC8" onPress={() => openTool('drawing', 'ALU-012')} /><Tile title="Pintar" subtitle="Cores do meu jeito" symbol="🎨" background="#E4EFE8" onPress={() => p.navigate('ALU-033')} /><Tile title="Uma imagem" subtitle="Ver opção demonstrativa" symbol="🪴" background="#E8EEDF" onPress={() => openTool('illustration', 'ALU-013')} /><Tile title="Escrever" subtitle="Palavras para uma ideia" symbol="✏️" background="#F3E7DE" onPress={() => openTool('text', 'ALU-015')} /></View>
    <Card><Row><Ossi size={90} /><T size={14} style={{ flex: 1 }}>Pode fazer com ajuda. Seu jeito de contar também faz parte da descoberta.</T></Row></Card><T size={11} color={C.muted}>Câmera e microfone não estão conectados nesta demonstração.</T>
  </>);
  if (p.id === 'ALU-012') return frame(<DrawingEditor p={p} />);
  if (p.id === 'ALU-013') return frame(<>
    {header('Uma imagem da descoberta', 'A câmera não está conectada a esta demonstração.')}
    <Card style={{ alignItems: 'center', paddingVertical: 26 }}><Icon name="camera-outline" size={58} /><T size={20} bold>Não vamos fotografar agora.</T><T style={{ textAlign: 'center' }} color={C.muted}>Você pode desenhar ou usar uma ilustração de exemplo. Nenhuma foto real será capturada.</T></Card><Button onPress={() => { replace(workKey(p,'ALU-011-FORMAT'), 'illustration'); p.navigate('ALU-016'); }}>Usar ilustração de exemplo</Button><Button variant="secondary" onPress={() => openTool('drawing', 'ALU-012')}>Prefiro desenhar</Button><Button variant="ghost" onPress={() => openTool('text', 'ALU-015')}>Prefiro escrever</Button>
  </>);
  if (p.id === 'ALU-014') return frame(<>
    {header('Uma ideia com a sua voz', 'Nesta demonstração, o microfone fica desligado.')}
    <Card style={{ alignItems: 'center', paddingVertical: 25 }}><Icon name="mic-off-outline" size={56} /><T size={20} bold>Vamos contar de outro jeito?</T><T color={C.muted} style={{ textAlign: 'center' }}>Você pode falar com um adulto ao seu lado e escrever ou desenhar a ideia. Não estamos gravando.</T></Card><Button onPress={() => openTool('text', 'ALU-015')}>Contar com palavras</Button><Button variant="secondary" onPress={() => openTool('drawing', 'ALU-012')}>Contar com um desenho</Button>
  </>);
  if (p.id === 'ALU-015') return frame(<>
    {header('Palavras para uma ideia', 'Pode escrever sozinho ou com alguém ao seu lado.')}
    <Field label="Minha descoberta de exemplo" value={text} onChangeText={value => setText(value.slice(0, 1500))} placeholder="Descobri que a plantinha…" multiline /><T size={12} color={C.muted}>Use só uma história fictícia. Não coloque telefone, endereço ou informação de uma criança real.</T><Button onPress={() => { if (!text.trim()) { p.notify('Conte uma pequena ideia ou escolha desenhar.'); return; } saveTextDraft(); p.registerLeaveGuard?.(null); replace(workKey(p,'ALU-015-TEXT'), text.trim().slice(0, 1500)); replace(workKey(p,'ALU-011-FORMAT'), 'text'); p.navigate('ALU-016'); }}>Ver meu trabalho</Button><Button variant="secondary" onPress={() => openTool('drawing', 'ALU-012')}>Prefiro desenhar</Button>
  </>);
  if (p.id === 'ALU-016') return frame(<>
    {header('Olha o que eu fiz!', 'Seu trabalho merece um momento para olhar com calma.')}{workPreview}
    <Card style={{ backgroundColor: '#EAF3E8' }}><Row><Icon name={activity?'school-outline':'images-outline'} /><T bold>{activity?'Primeiro, meu professor':'Uma criação só minha'}</T></Row><T size={13}>{activity?'A família verá depois da aprovação. Nesta demonstração, o envio só muda o estado no aparelho.':'Esta ideia vai para sua galeria local. Nenhuma tarefa da escola será enviada.'}</T></Card><Button disabled={!workExists} onPress={keepWork}>{activity?'Enviar na demonstração →':'Guardar minha criação →'}</Button><Button variant="secondary" onPress={() => p.navigate(format === 'drawing' ? 'ALU-012' : format === 'text' ? 'ALU-015' : 'ALU-011')}>Continuar fazendo</Button>
  </>);
  if (p.id === 'ALU-017') return frame(<>
    <View style={{ alignItems: 'center' }}><Ossi size={175} /></View>{header(activity?.status === 'approved' ? 'Uma ideia no meu caminho.' : 'Meu trabalho está aqui.', 'Um envio de demonstração, com cada etapa no seu lugar.')}
    <Card>{['Meu trabalho', 'Com meu professor', 'Depois, com a família'].map((step, index) => <Row key={step}><View style={{ width: 35, height: 35, borderRadius: 18, backgroundColor: index < 2 ? C.mint : '#F1F4EC', alignItems: 'center', justifyContent: 'center' }}><T bold>{index < 2 ? '✓' : '3'}</T></View><T bold={index < 2} color={index === 2 ? C.muted : C.ink}>{step}</T></Row>)}<Pill>{activity?.status === 'approved' ? 'Aprovado · exemplo' : 'Aguardando revisão · exemplo'}</Pill></Card><Button onPress={() => p.navigate('ALU-019')}>Ver meu trabalho</Button><Button variant="secondary" onPress={() => p.navigate('ALU-008')}>Voltar ao meu dia</Button>
  </>);
  if (p.id === 'ALU-018') return frame(<>
    {header('Meus trabalhos', 'Cada ideia tem um pedacinho de você.')}
    {workExists && <Card onPress={() => p.navigate('ALU-019')}>{format === 'drawing' ? <DrawingPreview drawing={drawing} height={155} /> : <GardenScene />}<T size={20} bold>{activity?.title || 'Minha nova descoberta'}</T><Pill>{activity?.status === 'submitted' ? 'Com meu professor · exemplo' : 'Minha produção local'}</Pill></Card>}
    <Card onPress={() => p.navigate('ALU-019')}><GardenScene /><T size={20} bold>Um cantinho que cresce</T><T size={12} color={C.muted}>Vivência ilustrativa da turma · já no meu caminho</T></Card><Button icon="images-outline" onPress={()=>p.navigate('ALU-035')}>Minha galeria · {p.state.childWorld.creations.length} criações</Button><Button icon="add-outline" variant="secondary" onPress={beginFree}>Criar uma nova ideia</Button>
  </>);
  if (p.id === 'ALU-019') return frame(<>
    {header(activity?.title || 'Minha descoberta', 'Um trabalho para rever e conversar.')}{workExists ? workPreview : <GardenScene />}
    <Card><Row><Avatar name="Marina" /><View><T bold>Profa. Marina</T><T size={11} color={C.muted}>Mensagem fictícia sobre a atividade</T></View></Row><T>Que parte da sua descoberta você gostaria de contar para alguém?</T></Card><Button variant="secondary" onPress={() => p.navigate('ALU-011')}>Quero continuar criando</Button><Button variant="ghost" onPress={() => p.navigate('ALU-018')}>Voltar aos meus trabalhos</Button>
  </>);
  if (p.id === 'ALU-020') return frame(<>
    {header('Coisas da nossa turma', 'Vivências escolhidas pelo professor para este mural de exemplo.')}
    {p.state.posts.slice(0, 2).map(post => <Card key={post.id}><Pill>{post.kind}</Pill><T size={21} bold>{post.title}</T>{post.id === 'horta' && <GardenScene />}<T>{post.body}</T><T size={11} color={C.muted}>{post.author} · publicação fictícia</T></Card>)}<T size={12} color={C.muted}>Aqui é um espaço de leitura. Não há conversa pública nem busca por outras crianças.</T>
  </>);
  if (p.id === 'ALU-027') return frame(<>
    {header('Nosso jardim', 'Cada pessoa pode participar de um jeito. O jardim é de toda a turma.')}
    <GardenScene extra={!!latest(p, 'ALU-027-PIECE')} /><Card><T size={21} bold>Um cuidado de cada vez.</T><Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>{['Preparar', 'Plantar', 'Cuidar', 'Celebrar'].map((step, index) => <View key={step} style={{ alignItems: 'center', gap: 5 }}><View style={ss.pathDot}><T bold>{index < 2 || latest(p, 'ALU-027-PIECE') ? '✓' : index + 1}</T></View><T size={10} bold>{step}</T></View>)}</Row><T size={13} color={C.muted}>Ilustração cooperativa local. Sem nomes, comparação ou lista de quem ainda não participou.</T></Card><Button disabled={!!latest(p, 'ALU-027-PIECE')} onPress={() => { record('ALU-027-PIECE', 'flower'); p.notify('Sua flor apareceu neste jardim de demonstração.'); }}>{latest(p, 'ALU-027-PIECE') ? '✓ Minha flor está no jardim' : 'Colocar uma flor no jardim'}</Button><Button variant="secondary" onPress={() => p.showDialog({ title: 'Um jardim de todos', body: 'Também dá para participar com uma atividade presencial. Ninguém precisa jogar, ter um aparelho ou ganhar mais pontos para fazer parte da celebração.', confirm: 'Quero cuidar junto' })}>Como participamos juntos?</Button><Button variant="ghost" onPress={() => p.navigate('ALU-008')}>Voltar ao meu dia</Button>
  </>);
  if (p.id === 'ALU-028') {
    const story = [
      { symbol: '🌱', title: 'Ossi e a sementinha', body: 'Ossi encontrou um vasinho vazio. “O que será que pode crescer aqui?”, perguntou. Um amigo trouxe uma semente. Juntos, prepararam a terra.' },
      { symbol: '💧', title: 'Um cuidado, depois outro', body: 'A semente não virou planta de uma vez. Eles combinaram pequenos cuidados: um pouco de água e um lugar com a luz de que ela precisava. Quando surgiu uma dúvida, pediram ajuda.' },
      { symbol: '🌼', title: 'Cada descoberta tem seu tempo', body: 'Um dia, uma folhinha apareceu. Ossi sorriu: havia um caminho inteiro naquela pequena descoberta. “Que coisa você gostaria de cuidar com alguém?”, perguntou.' },
    ][storyPage];
    return frame(<><Pill>UMA HISTÓRIA DO OSSI · {storyPage + 1} DE 3</Pill><View style={[ss.welcomeScene, { height: 215 }]}><Ossi size={190} /><View style={{ position: 'absolute', right: 22, bottom: 22 }}><T size={43}>{story.symbol}</T></View></View><T size={28} bold>{story.title}</T><Card><T size={18}>{story.body}</T></Card><Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}><Button variant="secondary" disabled={storyPage === 0} onPress={() => setStoryPage(value => value - 1)}>← Anterior</Button><Button onPress={() => setStoryPage(value => value === 2 ? 0 : value + 1)}>{storyPage === 2 ? 'Ler outra vez' : 'Próxima página →'}</Button></Row><Button variant="ghost" onPress={() => p.navigate('ALU-023')}>Guardar a história e sair</Button></>);
  }
  if (p.id === 'ALU-029') return frame(<>
    {header('Meu jeito de usar', 'Podemos deixar esta área mais confortável para você.')}
    <Card>{([
      ['large', 'Textos maiores', 'Aumenta títulos e textos desta área infantil.'],
      ['contrast', 'Mais contraste nos textos', 'Usa verde-petróleo nos textos desta área.'],
      ['still', 'Preferir imagens paradas', 'Estas telas já não usam movimento obrigatório. A preferência fica guardada aqui.'],
    ] as const).map(([key, title, subtitle]) => <Pressable key={key} accessibilityRole="switch" accessibilityLabel={title} accessibilityState={{ checked: prefs[key] }} aria-checked={prefs[key]} onPress={() => setPreference(key)} style={{ minHeight: 72, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.line }}><Row><View style={{ flex: 1, gap: 4 }}><T bold>{title}</T><T size={12} color={C.muted}>{subtitle}</T></View><View style={{ backgroundColor: prefs[key] ? C.green : '#CAD7CD', borderRadius: 16, width: 47, height: 29, justifyContent: 'center', alignItems: prefs[key] ? 'flex-end' : 'flex-start', padding: 3 }}><View style={{ width: 23, height: 23, backgroundColor: 'white', borderRadius: 12 }} /></View></Row></Pressable>)}</Card>
    <Card style={{ backgroundColor: C.mint }}><T size={22} bold>Uma ideia de cada vez.</T><T>Este é um exemplo do tamanho e do contraste dos textos. Nada disso muda suas descobertas ou recompensas.</T></Card><Button onPress={() => p.navigate('ALU-008')}>Voltar ao meu dia</Button><T size={11} color={C.muted}>Preferências locais de demonstração. Acessibilidade completa ainda precisa de testes nas plataformas alvo.</T>
  </>);
  if (p.id === 'ALU-030') return frame(<>
    {header('Tudo bem pedir companhia.', 'Você pode continuar depois ou chamar alguém que esteja com você.')}
    <View style={{ alignItems: 'center' }}><Ossi size={180} /></View><Button icon="hand-left-outline" onPress={() => setRevealHelp(value => !value)}>{revealHelp ? 'Fechar a ajuda' : 'Quero pedir ajuda'}</Button>{revealHelp && <Card><T size={18} bold>Um adulto pode olhar com você.</T><T>Mostre este aparelho a alguém de confiança que esteja por perto. Este botão não envia mensagens nem chama uma pessoa à distância.</T></Card>}
    <Button variant="secondary" onPress={() => p.showDialog({ title: 'Terminou por agora?', body: 'Vamos voltar ao início da demonstração. Ela usa apenas dados fictícios; limpeza de sessão e autorização reais ainda serão conectadas.', confirm: 'Terminei — sair', onConfirm: () => p.navigate('ACC-001') })}>Terminei — sair</Button>
    <Card style={{ backgroundColor: '#FFF0D3' }}><T bold>Área dos adultos · demonstração</T><T size={13}>A passagem abaixo só mostra o fluxo. Ela não comprova quem é adulto e não autentica ninguém.</T><Button variant="secondary" onPress={adultGate}>Continuar com um adulto</Button></Card><Button variant="ghost" onPress={() => p.navigate('ALU-008')}>Quero voltar ao meu dia</Button>
  </>);
  if (p.id === 'JOG-001') return frame(<>
    {header('Brincar. Tentar. Descobrir.', 'Escolha uma brincadeira. Seu jeito de aprender tem espaço aqui.')}
    <View style={ss.libraryHero}><PetAvatar pet={p.state.childWorld.pet} size={132} /><View style={{ flex: 1 }}><Pill bg="white">6 CONVITES PARA EXPLORAR</Pill><T size={23} bold>Vamos juntos?</T><T size={13}>Pode tentar de novo, pedir uma pista ou parar.</T></View></View>
    {(['memory','counting','sounds'] as const).map((kind,index)=><Card key={kind} onPress={()=>p.navigate(['JOG-011','JOG-012','JOG-013'][index])} style={{backgroundColor:['#E2EEE7','#FAECCF','#F1E3DD'][index],borderWidth:0}}><Row><View style={{backgroundColor:'#FFFFFFAA',width:62,height:62,borderRadius:20,alignItems:'center',justifyContent:'center'}}><T size={30}>{['🧩','🍎','🔤'][index]}</T></View><View style={{flex:1,gap:4}}><Pill bg="#FFFFFFAA">{p.state.records['CHILD-GAME-'+kind]?.[0]?'POSSO CONTINUAR':'NOVAS DESCOBERTAS'}</Pill><T size={19} bold>{learningDefinitions[kind].title}</T><T size={12} color="#526C62">{['Encontrar pares e observar detalhes','Contar pequenas coleções','Descobrir o começo das palavras'][index]}</T></View><Icon name="arrow-forward"/></Row></Card>)}
    {(['patterns', 'stories', 'care'] as const).map((kind, index) => { const definition = gameDefinitions[kind]; return <Card key={kind} onPress={() => p.navigate(['JOG-002', 'JOG-005', 'JOG-008'][index])} style={{ backgroundColor: ['#F4EBCD', '#E4EFE7', '#ECECDC'][index], borderWidth: 0 }}><Row><View style={{ backgroundColor: '#FFFFFFAA', width: 62, height: 62, borderRadius: 21, alignItems: 'center', justifyContent: 'center' }}><T size={32}>{definition.icon}</T></View><View style={{ flex: 1, gap: 4 }}><T size={19} bold>{definition.title}</T><T size={12} color="#526C62">{definition.subtitle}</T><T size={11} bold color={C.green}>3 descobertas · no seu ritmo</T></View><Icon name="arrow-forward" /></Row></Card>; })}
    <Card onPress={()=>p.navigate('ALU-033')} style={{backgroundColor:'#F5E6C5'}}><Row><T size={33}>🎨</T><View style={{flex:1}}><T size={20} bold>Pintar sem certo ou errado</T><T size={12}>Um jardim, um foguete, uma borboleta.</T></View><Icon name="arrow-forward"/></Row></Card>
    <T size={12} color={C.muted}>Sem som obrigatório, tempo para perder, ranking ou compra. Resultados locais não avaliam a criança.</T><Button variant="ghost" onPress={() => p.navigate('ALU-023')}>Voltar ao meu bichinho</Button>
  </>);
  return null;
}

const ss = StyleSheet.create({
  welcomeScene: { height: 270, backgroundColor: C.mint, borderRadius: 35, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  ossiShadow: { position: 'absolute', bottom: 25, width: 210, height: 43, borderRadius: 105, backgroundColor: '#BEDBC8' },
  welcomePill: { position: 'absolute', bottom: 14, backgroundColor: 'white', paddingVertical: 9, paddingHorizontal: 17, borderRadius: 22 },
  homeHero: { borderRadius: 28, backgroundColor: C.mint, padding: 20, minHeight: 214, justifyContent: 'center', overflow: 'hidden' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { flexBasis: '46%', flexGrow: 1, minWidth: 125, minHeight: 150, borderRadius: 23, padding: 17, gap: 5, justifyContent: 'center' },
  garden: { height: 176, borderRadius: 23, backgroundColor: '#E8EFDA', justifyContent: 'flex-end', paddingHorizontal: 9, paddingBottom: 24, overflow: 'hidden' },
  sun: { width: 39, height: 39, borderRadius: 20, backgroundColor: '#F4D07A', position: 'absolute', top: 15, right: 25 },
  milestoneHero: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.mint, padding: 14, borderRadius: 27, gap: 13 },
  pathDot: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#AED0BB' },
  ossiCorner: { height: 295, alignItems: 'center', justifyContent: 'center', borderRadius: 30, overflow: 'hidden' },
  cornerSun: { position: 'absolute', top: 20, right: 23, width: 54, height: 54, backgroundColor: '#F8ECC6', borderRadius: 28 },
  cornerRug: { width: 233, height: 57, backgroundColor: '#FFF8EE', borderRadius: 120, position: 'absolute', bottom: 21 },
  libraryHero: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.mint, borderRadius: 29, padding: 17, gap: 10 },
});
