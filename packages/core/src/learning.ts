/** Jogos locais: participação pessoal, sem relógio ou punição por tentativa. */
export type LearningKind = "memory" | "counting" | "sounds";
export type LearningLevel = "gentle" | "explorer";
export type LearningPhase =
  | "tutorial"
  | "play"
  | "feedback"
  | "paused"
  | "result";
export interface MemoryCard {
  pair: string;
  symbol: string;
  label: string;
}
export interface LearningRun {
  v: 1;
  runId: string;
  kind: LearningKind;
  level: LearningLevel;
  phase: LearningPhase;
  round: number;
  cards: MemoryCard[];
  selected: number[];
  matched: number[];
  counted: number[];
  feedback: "none" | "retry" | "match" | "correct";
  hint: boolean;
  resumePhase: "play" | "feedback";
}
export type LearningAction =
  | { type: "start" | "next" | "retry" | "hint" | "pause" | "resume" }
  | { type: "flip"; index: number }
  | { type: "toggle-count"; index: number }
  | { type: "answer"; value: string | number };
export interface LearningResult {
  runId: string;
  score: number;
  kind: LearningKind;
}
export const learningDefinitions = {
  memory: {
    title: "Pares do jardim",
    icon: "🌼",
    subtitle: "Olhe, vire e encontre companhias.",
    instruction:
      "Toque em duas cartas. Quando forem iguais, elas ficam abertas. Se forem diferentes, observe com calma e tente outra vez.",
    rounds: { gentle: 4, explorer: 6 },
  },
  counting: {
    title: "Cestinha de números",
    icon: "🍎",
    subtitle: "Cada objeto tem seu lugar na contagem.",
    instruction:
      "Conte os objetos, um por vez. Depois toque no número que conta todos eles. Você pode tocar em cada objeto para marcar os que já contou.",
    rounds: { gentle: 5, explorer: 5 },
  },
  sounds: {
    title: "O começo das palavras",
    icon: "☀️",
    subtitle: "Uma palavra, um som para descobrir.",
    instruction:
      "Olhe a imagem e a palavra. Diga a palavra devagar e descubra o som que vem primeiro. Depois escolha a letra. Ouvir é opcional.",
    rounds: { gentle: 3, explorer: 5 },
  },
} as const;
const pairs: MemoryCard[] = [
  { pair: "leaf", symbol: "🌿", label: "Folha" },
  { pair: "apple", symbol: "🍎", label: "Maçã" },
  { pair: "sun", symbol: "☀️", label: "Sol" },
  { pair: "fish", symbol: "🐟", label: "Peixe" },
  { pair: "flower", symbol: "🌼", label: "Flor" },
  { pair: "butterfly", symbol: "🦋", label: "Borboleta" },
];
function deck(runId: string, count: number): MemoryCard[] {
  let seed = 2166136261;
  for (const char of runId)
    seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
  const cards = pairs.slice(0, count).flatMap((c) => [{ ...c }, { ...c }]);
  for (let i = cards.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
export function createLearningRun(
  kind: LearningKind,
  runId: string,
  level: LearningLevel = "gentle",
): LearningRun {
  return {
    v: 1,
    runId,
    kind,
    level,
    phase: "tutorial",
    round: 0,
    cards: kind === "memory" ? deck(runId, level === "gentle" ? 4 : 6) : [],
    selected: [],
    matched: [],
    counted: [],
    feedback: "none",
    hint: false,
    resumePhase: "play",
  };
}
const soundWords = {
  gentle: [
    ["SOL", "☀️", "S", "sss"],
    ["FADA", "🧚", "F", "fff"],
    ["MALA", "🧳", "M", "mmm"],
  ],
  explorer: [
    ["PATO", "🦆", "P", "p"],
    ["LUA", "🌙", "L", "lll"],
    ["SAPO", "🐸", "S", "sss"],
    ["FOCA", "🦭", "F", "fff"],
    ["MOLA", "🌀", "M", "mmm"],
  ],
} as const;
export interface LearningRound {
  answer: string | number;
  options: (string | number)[];
  word?: string;
  symbol: string;
  hint: string;
  prompt: string;
  count?: number;
}
export function getLearningRound(run: LearningRun): LearningRound {
  if (run.kind === "counting") {
    const count = (run.level === "gentle" ? 1 : 6) + run.round;
    const low = Math.max(1, Math.min(8, count - 1));
    const options = [low, low + 1, low + 2];
    return {
      answer: count,
      options,
      symbol: ["🍎", "🌼", "🐟", "🍐", "⭐"][run.round % 5],
      count,
      prompt: "Quantos objetos há na cestinha?",
      hint: `Toque em cada objeto uma vez. O último número que você disser conta o grupo inteiro: ${count}.`,
    };
  }
  if (run.kind === "sounds") {
    const [word, symbol, letter, sound] =
      soundWords[run.level][
        Math.min(run.round, soundWords[run.level].length - 1)
      ];
    const all = ["S", "F", "M", "P", "L"];
    const options = [
      letter,
      ...all
        .filter((v) => v !== letter)
        .slice(run.round % 2, (run.round % 2) + 2),
    ].sort();
    return {
      answer: letter,
      options,
      word,
      symbol,
      prompt: `Qual letra representa o som inicial de ${word}?`,
      hint: `Diga ${word} devagar. O começo faz “${sound}”. Veja também a primeira letra da palavra: ${letter}.`,
    };
  }
  return {
    answer: "",
    options: [],
    symbol: "🌿",
    prompt: "Encontre duas cartas iguais.",
    hint: "Vire uma carta. Lembre de onde já viu uma figura igual. As cartas diferentes só fecham quando você tocar em Tentar outra vez.",
  };
}
export function learningReducer(
  state: LearningRun,
  action: LearningAction,
): LearningRun {
  if (action.type === "start")
    return state.phase === "tutorial" ? { ...state, phase: "play" } : state;
  if (action.type === "pause")
    return state.phase === "play" || state.phase === "feedback"
      ? { ...state, phase: "paused", resumePhase: state.phase }
      : state;
  if (action.type === "resume")
    return state.phase === "paused"
      ? { ...state, phase: state.resumePhase }
      : state;
  if (action.type === "hint")
    return (state.phase === "play" || state.phase === "feedback") && !state.hint
      ? { ...state, hint: true }
      : state;
  if (action.type === "retry")
    return state.phase === "feedback" && state.feedback === "retry"
      ? { ...state, phase: "play", selected: [], feedback: "none" }
      : state;
  if (action.type === "toggle-count") {
    if (
      state.kind !== "counting" ||
      state.phase !== "play" ||
      !Number.isInteger(action.index) ||
      action.index < 0 ||
      action.index >= (getLearningRound(state).count || 0)
    )
      return state;
    return {
      ...state,
      counted: state.counted.includes(action.index)
        ? state.counted.filter((index) => index !== action.index)
        : [...state.counted, action.index],
    };
  }
  if (action.type === "flip") {
    const index = action.index;
    if (
      state.kind !== "memory" ||
      state.phase !== "play" ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= state.cards.length ||
      state.selected.includes(index) ||
      state.matched.includes(index)
    )
      return state;
    const selected = [...state.selected, index];
    if (selected.length < 2) return { ...state, selected };
    const same =
      state.cards[selected[0]].pair === state.cards[selected[1]].pair;
    return {
      ...state,
      selected,
      phase: "feedback",
      feedback: same ? "match" : "retry",
    };
  }
  if (action.type === "answer") {
    if (state.kind === "memory" || state.phase !== "play") return state;
    return {
      ...state,
      phase: "feedback",
      feedback:
        action.value === getLearningRound(state).answer ? "correct" : "retry",
    };
  }
  if (
    action.type === "next" &&
    state.phase === "feedback" &&
    (state.feedback === "correct" || state.feedback === "match")
  ) {
    if (state.kind === "memory") {
      const matched = [...state.matched, ...state.selected];
      return {
        ...state,
        matched,
        selected: [],
        feedback: "none",
        hint: false,
        phase: matched.length === state.cards.length ? "result" : "play",
      };
    }
    const round = state.round + 1;
    return {
      ...state,
      counted: [],
      round: Math.min(
        round,
        learningDefinitions[state.kind].rounds[state.level] - 1,
      ),
      feedback: "none",
      hint: false,
      phase:
        round === learningDefinitions[state.kind].rounds[state.level]
          ? "result"
          : "play",
    };
  }
  return state;
}
export function getLearningResult(run: LearningRun): LearningResult | null {
  return run.phase === "result"
    ? { runId: run.runId, score: 5, kind: run.kind }
    : null;
}
export function serializeLearningRun(run: LearningRun): string {
  const { cards: _, ...snapshot } = run;
  return JSON.stringify(snapshot);
}
/** Resultados nunca são retomados: evita ressuscitar uma recompensa já entregue. */
export function restoreLearningRun(
  raw: string,
  kind: LearningKind,
): LearningRun | null {
  try {
    if (raw.length > 6000) return null;
    const d = JSON.parse(raw) as Partial<LearningRun>;
    if (
      !d ||
      d.v !== 1 ||
      d.kind !== kind ||
      !["gentle", "explorer"].includes(d.level || "") ||
      typeof d.runId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(d.runId) ||
      !["tutorial", "play", "feedback", "paused"].includes(d.phase || "")
    )
      return null;
    const base = createLearningRun(kind, d.runId, d.level);
    const counted = d.counted === undefined ? [] : d.counted;
    if (
      !Array.isArray(counted) ||
      new Set(counted).size !== counted.length ||
      counted.some(
        (index) =>
          !Number.isInteger(index) ||
          index < 0 ||
          kind !== "counting" ||
          index >= (d.level === "gentle" ? 1 : 6) + (d.round || 0),
      )
    )
      return null;
    const total = learningDefinitions[kind].rounds[base.level];
    if (
      !Number.isInteger(d.round) ||
      d.round! < 0 ||
      d.round! >= total ||
      typeof d.hint !== "boolean" ||
      !["play", "feedback"].includes(d.resumePhase || "") ||
      !["none", "retry", "match", "correct"].includes(d.feedback || "")
    )
      return null;
    if (!Array.isArray(d.selected) || !Array.isArray(d.matched)) return null;
    const valid = (values: number[]) =>
      values.every(
        (i) => Number.isInteger(i) && i >= 0 && i < base.cards.length,
      ) && new Set(values).size === values.length;
    if (
      d.selected.length > 2 ||
      !valid(d.selected) ||
      !valid(d.matched) ||
      d.selected.some((i) => d.matched!.includes(i))
    )
      return null;
    if (
      d.matched.some(
        (i) =>
          d.matched!.filter((j) => base.cards[j].pair === base.cards[i].pair)
            .length !== 2,
      ) ||
      (d.matched.length === base.cards.length && kind === "memory")
    )
      return null;
    const phase = d.phase === "paused" ? d.resumePhase : d.phase;
    if (kind === "memory") {
      if (d.round !== 0 || d.feedback === "correct") return null;
      if (phase === "play" && (d.selected.length > 1 || d.feedback !== "none"))
        return null;
      if (
        phase === "feedback" &&
        (d.selected.length !== 2 || !["retry", "match"].includes(d.feedback!))
      )
        return null;
      if (
        d.selected.length === 2 &&
        (base.cards[d.selected[0]].pair === base.cards[d.selected[1]].pair) !==
          (d.feedback === "match")
      )
        return null;
    } else if (
      d.selected.length ||
      d.matched.length ||
      d.feedback === "match" ||
      (phase === "play" && d.feedback !== "none") ||
      (phase === "feedback" && !["correct", "retry"].includes(d.feedback!))
    )
      return null;
    if (
      phase === "tutorial" &&
      (d.round !== 0 ||
        d.selected.length ||
        d.matched.length ||
        d.feedback !== "none")
    )
      return null;
    return {
      ...base,
      phase: d.phase as LearningPhase,
      round: d.round!,
      selected: [...d.selected],
      matched: [...d.matched],
      counted: [...counted],
      feedback: d.feedback!,
      hint: d.hint,
      resumePhase: d.resumePhase!,
    };
  } catch {
    return null;
  }
}
