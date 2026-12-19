export interface ColoringRegion {
  id: string;
  label: string;
  d: string;
}
export interface ColoringTemplate {
  id: string;
  title: string;
  description: string;
  symbol: string;
  regions: ColoringRegion[];
}
export interface ColoringData {
  templateId: string;
  colors: Record<string, string>;
}
export interface ColoringSession extends ColoringData {
  past: Record<string, string>[];
  future: Record<string, string>[];
}
export type ColoringAction =
  | { type: "fill"; region: string; color: string }
  | { type: "undo" | "redo" | "reset" };
export const coloringPalette = [
  { name: "Verde folha", value: "#5EAC78" },
  { name: "Amarelo sol", value: "#F2C75C" },
  { name: "Coral", value: "#E98974" },
  { name: "Azul céu", value: "#78B8D2" },
  { name: "Lilás", value: "#AF94CD" },
  { name: "Rosa", value: "#E8A8C3" },
  { name: "Marrom terra", value: "#B78460" },
  { name: "Branco", value: "#FFFEF8" },
] as const;
export const coloringTemplates: ColoringTemplate[] = [
  {
    id: "garden",
    title: "Um jardim para cuidar",
    description: "Sol, folhas e uma flor do seu jeito.",
    symbol: "🌼",
    regions: [
      { id: "sky", label: "Céu", d: "M8 8H292V252H8Z" },
      {
        id: "ground",
        label: "Terra",
        d: "M8 208Q80 186 150 210T292 202V252H8Z",
      },
      {
        id: "sun",
        label: "Sol",
        d: "M249 49a25 25 0 1 0-50 0a25 25 0 1 0 50 0",
      },
      { id: "stem", label: "Caule", d: "M142 129H154V219H142Z" },
      {
        id: "left-leaf",
        label: "Folha esquerda",
        d: "M146 184Q80 182 80 147Q128 143 146 184Z",
      },
      {
        id: "right-leaf",
        label: "Folha direita",
        d: "M153 170Q161 131 209 139Q204 175 153 180Z",
      },
      {
        id: "petals",
        label: "Pétalas",
        d: "M149 83C120 32 94 75 117 97C57 94 71 145 116 130C96 180 146 193 151 145C168 190 213 161 183 128C233 137 239 87 185 98C211 56 161 35 149 83Z",
      },
      {
        id: "flower-center",
        label: "Centro da flor",
        d: "M175 115a25 25 0 1 0-50 0a25 25 0 1 0 50 0",
      },
    ],
  },
  {
    id: "rocket",
    title: "Um passeio nas estrelas",
    description: "Um foguete pronto para sua imaginação.",
    symbol: "🚀",
    regions: [
      { id: "space", label: "Espaço", d: "M8 8H292V252H8Z" },
      {
        id: "moon",
        label: "Lua",
        d: "M261 51a23 23 0 1 0-46 0a23 23 0 1 0 46 0",
      },
      {
        id: "star",
        label: "Estrela",
        d: "M55 38L62 57L83 58L67 71L72 92L55 80L37 92L43 71L27 58L48 57Z",
      },
      { id: "left-wing", label: "Asa esquerda", d: "M121 130L78 185L122 180Z" },
      {
        id: "right-wing",
        label: "Asa direita",
        d: "M179 130L222 185L178 180Z",
      },
      {
        id: "fire",
        label: "Chama",
        d: "M128 193Q121 217 150 246Q179 217 172 193Z",
      },
      {
        id: "body",
        label: "Corpo do foguete",
        d: "M121 190V112Q125 70 150 47Q175 70 179 112V190Z",
      },
      {
        id: "window",
        label: "Janela",
        d: "M169 120a19 19 0 1 0-38 0a19 19 0 1 0 38 0",
      },
      { id: "nose", label: "Ponta", d: "M130 82Q137 62 150 47Q163 62 170 82Z" },
    ],
  },
  {
    id: "butterfly",
    title: "Asas de todas as cores",
    description: "Uma borboleta, muitas combinações.",
    symbol: "🦋",
    regions: [
      { id: "background", label: "Fundo", d: "M8 8H292V252H8Z" },
      {
        id: "left-top",
        label: "Asa de cima esquerda",
        d: "M144 116Q116 26 48 40Q15 86 65 145L144 155Z",
      },
      {
        id: "right-top",
        label: "Asa de cima direita",
        d: "M156 116Q184 26 252 40Q285 86 235 145L156 155Z",
      },
      {
        id: "left-bottom",
        label: "Asa de baixo esquerda",
        d: "M141 146Q66 123 57 183Q71 244 137 213L150 165Z",
      },
      {
        id: "right-bottom",
        label: "Asa de baixo direita",
        d: "M159 146Q234 123 243 183Q229 244 163 213L150 165Z",
      },
      {
        id: "left-spot",
        label: "Detalhe esquerdo",
        d: "M105 94a18 18 0 1 0-36 0a18 18 0 1 0 36 0",
      },
      {
        id: "right-spot",
        label: "Detalhe direito",
        d: "M231 94a18 18 0 1 0-36 0a18 18 0 1 0 36 0",
      },
      {
        id: "body",
        label: "Corpo da borboleta",
        d: "M140 106Q150 94 160 106L158 208Q150 226 142 208Z",
      },
      {
        id: "head",
        label: "Cabeça",
        d: "M165 92a15 15 0 1 0-30 0a15 15 0 1 0 30 0",
      },
    ],
  },
];
export function createColoringSession(
  templateId: string,
  colors: Record<string, string> = {},
): ColoringSession {
  const template =
    coloringTemplates.find((t) => t.id === templateId) || coloringTemplates[0];
  return {
    templateId: template.id,
    colors: cleanColors(template, colors),
    past: [],
    future: [],
  };
}
function cleanColors(
  template: ColoringTemplate,
  value: unknown,
): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      ([key, color]) =>
        template.regions.some((r) => r.id === key) &&
        typeof color==='string' && /^#[0-9a-fA-F]{6}$/.test(color),
    ),
  );
}
export function coloringReducer(
  state: ColoringSession,
  action: ColoringAction,
): ColoringSession {
  if (action.type === "undo") {
    const last = state.past.at(-1);
    return last
      ? {
          ...state,
          colors: last,
          past: state.past.slice(0, -1),
          future: [state.colors, ...state.future].slice(0, 60),
        }
      : state;
  }
  if (action.type === "redo") {
    const first = state.future[0];
    return first
      ? {
          ...state,
          colors: first,
          past: [...state.past, state.colors].slice(-60),
          future: state.future.slice(1),
        }
      : state;
  }
  if (action.type === "reset")
    return Object.keys(state.colors).length
      ? {
          ...state,
          colors: {},
          past: [...state.past, state.colors].slice(-60),
          future: [],
        }
      : state;
  if (action.type !== "fill") return state;
  if (
    !coloringTemplates
      .find((t) => t.id === state.templateId)
      ?.regions.some((r) => r.id === action.region) ||
    !coloringPalette.some((c) => c.value === action.color) ||
    state.colors[action.region] === action.color
  )
    return state;
  return {
    ...state,
    colors: { ...state.colors, [action.region]: action.color },
    past: [...state.past, state.colors].slice(-60),
    future: [],
  };
}
export function serializeColoring(data: ColoringData): string {
  return JSON.stringify({ templateId: data.templateId, colors: data.colors });
}
export function readColoringPayload(raw: string): ColoringData | null {
  try {
    if (raw.length > 12000) return null;
    const d = JSON.parse(raw);
    const template = coloringTemplates.find((t) => t.id === d?.templateId);
    return template
      ? { templateId: template.id, colors: cleanColors(template, d.colors) }
      : null;
  } catch {
    return null;
  }
}
