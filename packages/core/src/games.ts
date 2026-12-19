/** Local, fictional practice only. No identity, storage or server validation. */
export type GameKind = 'patterns' | 'stories' | 'care';
export interface GameResult { runId: string; score: number; kind: GameKind }
export type GameStage = 'tutorial' | 'playing' | 'feedback' | 'paused' | 'result';
export interface GameOption { id: string; label: string; symbol: string; description?: string; color: string }
export interface GameRound {
  id: string; title: string; prompt: string; detail: string;
  mode: 'choice' | 'sequence'; options: GameOption[]; pattern?: string[];
  solutions: string[][]; hint: string; explanation: string; success: string;
  scene: string; sceneLabel: string;
}
export interface GameDefinition {
  kind: GameKind; title: string; eyebrow: string; subtitle: string; goal: string;
  icon: string; duration: string; steps: string[]; ending: string; rounds: GameRound[];
}
export interface GameRun {
  kind: GameKind; runId: string; stage: GameStage; roundIndex: number;
  answer: string[]; score: number; feedback: 'retry' | 'success' | null;
  notice: string; hintVisible: boolean; resumeStage: 'playing' | 'feedback' | null;
}
export type GameAction =
  | { type: 'start' | 'check' | 'next' | 'retry' | 'pause' | 'resume' | 'hint' | 'undo' | 'clear' }
  | { type: 'select'; id: string }
  | { type: 'new-run'; runId: string };

const leaf: GameOption = { id: 'leaf', label: 'Folha', symbol: '🍃', color: '#D9EFE4' };
const flower: GameOption = { id: 'flower', label: 'Flor', symbol: '✿', color: '#F9E5DC' };
const circle: GameOption = { id: 'circle', label: 'Círculo', symbol: '●', color: '#D9EFE4' };
const square: GameOption = { id: 'square', label: 'Quadrado', symbol: '■', color: '#F7E8BB' };
const triangle: GameOption = { id: 'triangle', label: 'Triângulo', symbol: '▲', color: '#E8E2F3' };

export const gameDefinitions: Record<GameKind, GameDefinition> = {
  patterns: {
    kind: 'patterns', title: 'Pontes de Padrões', eyebrow: 'PEQUENAS DESCOBERTAS',
    subtitle: 'Um caminho cheio de possibilidades.', icon: '🌿', duration: '3 pequenas pontes · no seu tempo',
    goal: 'Observe o que se repete e escolha uma peça para continuar a ponte do Ossi.',
    steps: ['Observe as peças que já estão na ponte.', 'Toque na peça que continua o caminho.', 'Confira. Você pode pedir uma dica e tentar de outro jeito.'],
    ending: 'Você observou, experimentou e encontrou um caminho. Cada tentativa faz parte da descoberta.',
    rounds: [
      {
        id: 'leaves', title: 'Uma folha, uma flor', prompt: 'Qual peça continua a ponte?',
        detail: 'Siga o ritmo das folhas e das flores.', mode: 'choice', options: [flower, leaf, triangle],
        pattern: ['leaf', 'flower', 'leaf', 'flower'], solutions: [['leaf']],
        hint: 'Depois de cada flor vem uma folha. Veja: folha, flor… folha, flor…',
        explanation: 'Observe as duas peças que se repetem: folha e flor. O que vem depois da flor?',
        success: 'Folha e flor se alternam. Sua folha continuou o caminho!', scene: '🌿', sceneLabel: 'Um riacho tranquilo e uma ponte de folhas e flores',
      },
      {
        id: 'shapes', title: 'Duas redondas, uma quadrada', prompt: 'O que vem depois dos dois círculos?',
        detail: 'Agora a ponte tem um grupo de três formas.', mode: 'choice', options: [circle, triangle, square],
        pattern: ['circle', 'circle', 'square', 'circle', 'circle'], solutions: [['square']],
        hint: 'O grupo é: círculo, círculo, quadrado. Depois, ele começa de novo.',
        explanation: 'Vamos olhar um grupo de cada vez: dois círculos e um quadrado.',
        success: 'Dois círculos e um quadrado: você encontrou o grupo que se repete.', scene: '🌉', sceneLabel: 'Ponte feita de grupos de formas',
      },
      {
        id: 'dots', title: 'O ritmo dos pontinhos', prompt: 'Quantos pontos completam este grupo?',
        detail: 'Conte um, dois, três. Depois o grupo recomeça.', mode: 'choice',
        options: [
          { id: 'two', label: 'Dois pontos', symbol: '●●', color: '#F7E8BB' },
          { id: 'three', label: 'Três pontos', symbol: '●●●', color: '#D9EFE4' },
          { id: 'one', label: 'Um ponto', symbol: '●', color: '#E8E2F3' },
        ], pattern: ['one', 'two', 'three', 'one', 'two'], solutions: [['three']],
        hint: 'Cada grupo tem um ponto, dois pontos e três pontos. Qual parte ainda falta?',
        explanation: 'Este grupo está quase completo: um ponto, dois pontos…',
        success: 'Um, dois e três. Sua terceira ponte está pronta!', scene: '☀️', sceneLabel: 'O caminho chega a um cantinho de leitura ao sol',
      },
    ],
  },
  stories: {
    kind: 'stories', title: 'Mochila de Histórias', eyebrow: 'HISTÓRIAS PARA CONTAR',
    subtitle: 'Um começo, um caminho, uma história.', icon: '🎒', duration: '3 histórias curtinhas · sem pressa',
    goal: 'Escolha os cartões na ordem dos acontecimentos e descubra a história que eles contam.',
    steps: ['Observe o que acontece em cada cartão.', 'Toque primeiro no começo, depois no meio e no fim.', 'Confira sua história. Toque em um cartão escolhido para mudar a ordem.'],
    ending: 'Você juntou acontecimentos e contou três histórias. Que tal contar uma delas para alguém?',
    rounds: [
      {
        id: 'seed-story', title: 'A primeira sementinha', prompt: 'Vamos preparar um vaso?',
        detail: 'Escolha o que acontece primeiro, depois e por último.', mode: 'sequence',
        options: [
          { id: 'water', label: 'Regar a semente', symbol: '💧', description: 'A semente já está no vaso e recebe um pouco de água.', color: '#DCEBF0' },
          { id: 'soil', label: 'Colocar a terra', symbol: '🪴', description: 'Um vaso vazio recebe terra macia.', color: '#F7E8BB' },
          { id: 'seed', label: 'Plantar a semente', symbol: '🌱', description: 'A semente é colocada na terra do vaso.', color: '#D9EFE4' },
        ], solutions: [['soil', 'seed', 'water']],
        hint: 'O vaso começa vazio. Precisamos colocar terra antes da semente.',
        explanation: 'Antes de regar a semente, ela precisa estar na terra. Qual cartão prepara o vaso?',
        success: 'Terra, semente e água: sua história de plantar ganhou um caminho.', scene: '🪴', sceneLabel: 'Um pequeno vaso esperando uma semente',
      },
      {
        id: 'book-story', title: 'Um livro viajante', prompt: 'Qual é o caminho deste livro?',
        detail: 'Ossi vai escolher, ler e devolver o mesmo livro.', mode: 'sequence',
        options: [
          { id: 'read', label: 'Ler a história', symbol: '📖', description: 'Ossi abre o livro escolhido e explora suas páginas.', color: '#D9EFE4' },
          { id: 'return', label: 'Devolver à estante', symbol: '📚', description: 'Depois de ler, Ossi guarda o livro na estante.', color: '#F7E8BB' },
          { id: 'choose', label: 'Escolher o livro', symbol: '🔎', description: 'Ossi procura na estante o livro que quer ler.', color: '#E8E2F3' },
        ], solutions: [['choose', 'read', 'return']],
        hint: 'Primeiro encontramos um livro. Depois podemos abrir e ler.',
        explanation: 'Ossi ainda está procurando o livro no começo. O que ele faz depois de encontrar?',
        success: 'Escolher, ler e guardar. O livro está pronto para uma nova aventura.', scene: '📚', sceneLabel: 'Uma estante e um livro que será compartilhado',
      },
      {
        id: 'drawing-story', title: 'Uma descoberta no papel', prompt: 'Como este desenho nasceu?',
        detail: 'Conte o caminho da folha vazia ao desenho na parede.', mode: 'sequence',
        options: [
          { id: 'display', label: 'Mostrar o desenho', symbol: '🖼️', description: 'O desenho pronto é colocado na parede.', color: '#F9E5DC' },
          { id: 'paper', label: 'Pegar o papel', symbol: '📄', description: 'Uma folha vazia é colocada sobre a mesa.', color: '#DCEBF0' },
          { id: 'draw', label: 'Desenhar uma ideia', symbol: '🖍️', description: 'Ossi usa lápis para fazer um desenho no papel.', color: '#F7E8BB' },
        ], solutions: [['paper', 'draw', 'display']],
        hint: 'O desenho começa com uma folha vazia. Qual cartão mostra essa parte?',
        explanation: 'Antes de mostrar um desenho pronto, precisamos fazê-lo. Vamos olhar o começo?',
        success: 'Papel, ideia e descoberta compartilhada. Você contou a história inteira!', scene: '🖍️', sceneLabel: 'Lápis e papel para uma nova ideia',
      },
    ],
  },
  care: {
    kind: 'care', title: 'Trilha do Cuidado', eyebrow: 'CUIDAR É CONSTRUIR JUNTO',
    subtitle: 'Pequenos combinados, um lugar para todos.', icon: '🌱', duration: '3 combinados · cada um no seu tempo',
    goal: 'Descubra os pedidos do cantinho e experimente planos que ajudam a organizar tudo.',
    steps: ['Observe o pedido de cada cenário.', 'Escolha um plano para experimentar.', 'Confira o que aconteceu. Pode haver mais de um jeito de combinar.'],
    ending: 'Você observou pedidos e experimentou combinados. Cuidar também é pedir ajuda e combinar de novo.',
    rounds: [
      {
        id: 'thirsty-plant', title: 'Um pedido da horta', prompt: 'A terra desta muda está seca.',
        detail: 'Qual material atende ao pedido de um pouco de água?', mode: 'choice',
        options: [
          { id: 'book', label: 'Levar um livro', symbol: '📖', color: '#F7E8BB' },
          { id: 'water', label: 'Levar o regador', symbol: '💧', color: '#DCEBF0' },
          { id: 'pillow', label: 'Levar uma almofada', symbol: '☁️', color: '#E8E2F3' },
        ], solutions: [['water']],
        hint: 'A muda precisa de água. Qual objeto pode levar água até o vaso?',
        explanation: 'Esse material tem outro uso. Vamos procurar algo que leve um pouco de água à terra?',
        success: 'O regador atende ao pedido da muda. Um pouquinho de água já ajuda.', scene: '🪴', sceneLabel: 'Uma muda com terra seca precisa de um pouco de água',
      },
      {
        id: 'shared-book', title: 'Um livro, duas pessoas', prompt: 'Duas pessoas querem ler o mesmo livro.',
        detail: 'Qual combinado permite que as duas leiam?', mode: 'choice',
        options: [
          { id: 'turns', label: 'Combinar uma vez de cada', symbol: '🔁', description: 'Uma pessoa lê e depois passa o livro à outra.', color: '#D9EFE4' },
          { id: 'hide', label: 'Guardar sem combinar', symbol: '📦', description: 'O livro fica na caixa e ninguém consegue ler agora.', color: '#F7E8BB' },
          { id: 'together', label: 'Ler lado a lado', symbol: '📖', description: 'As duas pessoas combinam de explorar juntas as páginas.', color: '#E8E2F3' },
        ], solutions: [['turns'], ['together']],
        hint: 'Podemos revezar ou ler juntos. Que plano dá espaço para as duas pessoas?',
        explanation: 'Na caixa, o livro não chega às pessoas que querem ler. Qual outro combinado podemos tentar?',
        success: 'Esse combinado dá espaço para as duas pessoas. Revezar e ler juntos são caminhos possíveis.', scene: '📖', sceneLabel: 'Duas pessoas e um livro para compartilhar',
      },
      {
        id: 'cozy-corner', title: 'Nosso cantinho pronto', prompt: 'Livros na estante. Almofadas no cesto.',
        detail: 'Qual plano atende aos dois pedidos do cantinho?', mode: 'choice',
        options: [
          { id: 'books-only', label: 'Guardar só os livros', symbol: '📚', description: 'Os livros ficam na estante; as almofadas continuam no chão.', color: '#F7E8BB' },
          { id: 'both', label: 'Guardar livros e almofadas', symbol: '🧺', description: 'Livros na estante e almofadas no cesto, com ajuda se precisar.', color: '#D9EFE4' },
          { id: 'pillows-only', label: 'Guardar só as almofadas', symbol: '☁️', description: 'As almofadas ficam no cesto; os livros continuam no chão.', color: '#E8E2F3' },
        ], solutions: [['both']],
        hint: 'São dois pedidos: um para os livros e outro para as almofadas. Podemos pedir ajuda para os dois.',
        explanation: 'Uma parte já tem um plano. Qual opção também inclui o outro pedido?',
        success: 'Cada coisa ganhou um lugar. E pedir ajuda também faz parte do plano!', scene: '🧺', sceneLabel: 'Livros e almofadas esperam ser guardados em seus lugares',
      },
    ],
  },
};

export function createGameRun(kind: GameKind, runId: string): GameRun {
  return { kind, runId, stage: 'tutorial', roundIndex: 0, answer: [], score: 0, feedback: null, notice: '', hintVisible: false, resumeStage: null };
}

export function gameReducer(state: GameRun, action: GameAction): GameRun {
  if (action.type === 'new-run') return state.stage === 'result' && action.runId && action.runId !== state.runId ? createGameRun(state.kind, action.runId) : state;
  if (action.type === 'start') return state.stage === 'tutorial' ? { ...state, stage: 'playing' } : state;
  if (action.type === 'pause') return state.stage === 'playing' || state.stage === 'feedback' ? { ...state, resumeStage: state.stage, stage: 'paused' } : state;
  if (action.type === 'resume') return state.stage === 'paused' && state.resumeStage ? { ...state, stage: state.resumeStage, resumeStage: null } : state;
  if (action.type === 'retry') return state.stage === 'feedback' && state.feedback === 'retry' ? { ...state, stage: 'playing', feedback: null, notice: '' } : state;
  if (action.type === 'next') {
    if (state.stage !== 'feedback' || state.feedback !== 'success') return state;
    if (state.roundIndex === gameDefinitions[state.kind].rounds.length - 1) return { ...state, stage: 'result', score: 5 };
    return { ...state, stage: 'playing', roundIndex: state.roundIndex + 1, answer: [], feedback: null, notice: '', hintVisible: false };
  }
  if (state.stage !== 'playing') return state;
  const round = gameDefinitions[state.kind].rounds[state.roundIndex];
  switch (action.type) {
    case 'select': {
      if (!round.options.some(option => option.id === action.id)) return state;
      const answer = round.mode === 'choice' ? [action.id] : state.answer.includes(action.id) ? state.answer.filter(id => id !== action.id) : [...state.answer, action.id];
      return { ...state, answer, notice: '' };
    }
    case 'undo': return { ...state, answer: state.answer.slice(0, -1), notice: '' };
    case 'clear': return { ...state, answer: [], notice: '' };
    case 'hint': return { ...state, hintVisible: true };
    case 'check': {
      const required = round.mode === 'choice' ? 1 : round.options.length;
      if (state.answer.length !== required) return { ...state, notice: round.mode === 'choice' ? 'Escolha uma opção para experimentar.' : 'Escolha os três cartões para contar sua história.' };
      const correct = round.solutions.some(solution => solution.length === state.answer.length && solution.every((id, index) => id === state.answer[index]));
      return { ...state, stage: 'feedback', feedback: correct ? 'success' : 'retry', notice: '' };
    }
    default: return state;
  }
}

/** Participation credit is fixed; hints, accessibility and retries never reduce it. */
export function getGameResult(state: GameRun): GameResult | null {
  return state.stage === 'result' ? { runId: state.runId, score: state.score, kind: state.kind } : null;
}

/** Only unfinished, fictional runs are resumable. Completion is recorded separately. */
export function serializeGameRun(run:GameRun):string {
  return run.stage==='tutorial'||run.stage==='result'?'':JSON.stringify({v:1,run});
}
export function restoreGameRun(raw:string,kind:GameKind):GameRun|null {
  try{
    if(!raw||raw.length>10000)return null;
    const data=JSON.parse(raw);const run=data?.run;
    if(data?.v!==1||!run||run.kind!==kind||typeof run.runId!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(run.runId))return null;
    if(!['playing','feedback','paused'].includes(run.stage)||!Number.isInteger(run.roundIndex)||run.roundIndex<0||run.roundIndex>=gameDefinitions[kind].rounds.length)return null;
    const round=gameDefinitions[kind].rounds[run.roundIndex];
    if(!Array.isArray(run.answer)||run.answer.length>round.options.length||new Set(run.answer).size!==run.answer.length||!run.answer.every((id:unknown)=>typeof id==='string'&&round.options.some(option=>option.id===id)))return null;
    if(![null,'success','retry'].includes(run.feedback)||typeof run.hintVisible!=='boolean')return null;
    const stage=run.stage==='paused'?run.resumeStage:run.stage;
    if(stage!=='playing'&&stage!=='feedback')return null;
    if(stage==='feedback'&&run.feedback===null)return null;
    if(run.feedback==='success'&&!round.solutions.some(solution=>solution.length===run.answer.length&&solution.every((id,index)=>id===run.answer[index])))return null;
    return {kind,runId:run.runId,stage,roundIndex:run.roundIndex,answer:[...run.answer],score:0,feedback:run.feedback,notice:typeof run.notice==='string'?run.notice.slice(0,300):'',hintVisible:run.hintVisible,resumeStage:null};
  }catch{return null;}
}
