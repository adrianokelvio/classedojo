import { describe, it, expect } from "vitest";
import {
  coloringTemplates,
  coloringPalette,
  createColoringSession,
  coloringReducer,
  readColoringPayload,
  serializeColoring,
} from "./coloring";
describe("pintura livre por regiões", () => {
  it("contém três desenhos originais com regiões nomeadas", () => {
    expect(coloringTemplates).toHaveLength(3);
    for (const t of coloringTemplates) {
      expect(t.regions.length).toBeGreaterThan(4);
      expect(new Set(t.regions.map((r) => r.id)).size).toBe(t.regions.length);
    }
  });
  it("pinta, desfaz e refaz sem alterar o estado anterior", () => {
    const initial = createColoringSession("garden");
    const filled = coloringReducer(initial, {
      type: "fill",
      region: "sun",
      color: coloringPalette[0].value,
    });
    expect(initial.colors).toEqual({});
    expect(filled.colors.sun).toBe(coloringPalette[0].value);
    const undone = coloringReducer(filled, { type: "undo" });
    expect(undone.colors).toEqual({});
    expect(coloringReducer(undone, { type: "redo" }).colors).toEqual(
      filled.colors,
    );
  });
  it("uma nova pincelada descarta somente o refazer", () => {
    let s = coloringReducer(createColoringSession("garden"), {
      type: "fill",
      region: "sun",
      color: coloringPalette[0].value,
    });
    s = coloringReducer(s, { type: "undo" });
    s = coloringReducer(s, {
      type: "fill",
      region: "sun",
      color: coloringPalette[1].value,
    });
    expect(s.future).toEqual([]);
    expect(s.colors.sun).toBe(coloringPalette[1].value);
  });
  it("ignora regiões/cores desconhecidas e preenchimentos repetidos", () => {
    const s = createColoringSession("garden");
    expect(
      coloringReducer(s, { type: "fill", region: "nope", color: "#fff" }),
    ).toBe(s);
    const fill = {
      type: "fill",
      region: "sun",
      color: coloringPalette[0].value,
    } as const;
    const painted = coloringReducer(s, fill);
    expect(coloringReducer(painted, fill)).toBe(painted);
  });
  it("recomeçar pode ser desfeito e o histórico é limitado", () => {
    let s = createColoringSession("garden");
    for (let i = 0; i < 90; i++)
      s = coloringReducer(s, {
        type: "fill",
        region: "sun",
        color: coloringPalette[i % 2].value,
      });
    expect(s.past.length).toBeLessThanOrEqual(60);
    s = coloringReducer(s, { type: "reset" });
    expect(s.colors).toEqual({});
    expect(coloringReducer(s, { type: "undo" }).colors.sun).toBeTruthy();
  });
  it("preserva cores hex de obras antigas fora da paleta atual",()=>{
    const colors={sun:'#E8B74A',sky:'#D9EFE4',ground:'#78A7B4',stem:'#16786F'};
    const payload=serializeColoring({templateId:'garden',colors});
    expect(readColoringPayload(payload)?.colors).toEqual(colors);
    expect(createColoringSession('garden',colors).colors).toEqual(colors);
  });
  it("valida dados de pintura e restaura somente regiões e cores seguras", () => {
    const payload = serializeColoring({
      templateId: "garden",
      colors: { sun: coloringPalette[0].value },
    });
    expect(readColoringPayload(payload)).toEqual({
      templateId: "garden",
      colors: { sun: coloringPalette[0].value },
    });
    expect(
      readColoringPayload('{"templateId":"unknown","colors":{}}'),
    ).toBeNull();
    expect(
      readColoringPayload(
        '{"templateId":"garden","colors":{"evil":"url(x)","sun":"javascript:x"}}',
      ),
    ).toEqual({ templateId: "garden", colors: {} });
    expect(readColoringPayload("null")).toBeNull();
  });
});
