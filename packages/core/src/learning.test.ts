import { describe, it, expect } from "vitest";
import {
  createLearningRun,
  learningReducer,
  learningDefinitions,
  getLearningResult,
  serializeLearningRun,
  restoreLearningRun,
  getLearningRound,
} from "./learning";

describe("novas brincadeiras educativas", () => {
  it("oferece quatro pares tranquilos ou seis pares na versão explorar", () => {
    for (const [level, count] of [
      ["gentle", 8],
      ["explorer", 12],
    ] as const) {
      const run = createLearningRun("memory", "pares", level);
      expect(run.cards).toHaveLength(count);
      for (const pair of new Set(run.cards.map((c) => c.pair)))
        expect(run.cards.filter((c) => c.pair === pair)).toHaveLength(2);
    }
  });
  it("embaralha de forma estável para retomar a mesma memória", () => {
    expect(createLearningRun("memory", "a").cards).toEqual(
      createLearningRun("memory", "a").cards,
    );
    expect(createLearningRun("memory", "b").cards).not.toEqual(
      createLearningRun("memory", "a").cards,
    );
  });
  it("ignora duplo toque na mesma carta e protege pares encontrados", () => {
    let r = learningReducer(createLearningRun("memory", "mem"), {
      type: "start",
    });
    r = learningReducer(r, { type: "flip", index: 0 });
    expect(learningReducer(r, { type: "flip", index: 0 })).toBe(r);
    const pair = r.cards.findIndex(
      (c, i) => i !== 0 && c.pair === r.cards[0].pair,
    );
    r = learningReducer(r, { type: "flip", index: pair });
    expect(r.feedback).toBe("match");
    r = learningReducer(r, { type: "next" });
    expect(r.matched).toContain(0);
    expect(learningReducer(r, { type: "flip", index: 0 })).toBe(r);
  });
  it("mantém cartas diferentes abertas até a criança decidir tentar outra vez", () => {
    let r = learningReducer(createLearningRun("memory", "mem"), {
      type: "start",
    });
    const other = r.cards.findIndex((c) => c.pair !== r.cards[0].pair);
    r = learningReducer(learningReducer(r, { type: "flip", index: 0 }), {
      type: "flip",
      index: other,
    });
    expect(r.feedback).toBe("retry");
    expect(r.selected).toHaveLength(2);
    expect(learningReducer(r, { type: "flip", index: 2 })).toBe(r);
    r = learningReducer(r, { type: "retry" });
    expect(r.selected).toEqual([]);
    expect(r.phase).toBe("play");
  });
  it("termina memória sem relógio ou punição por tentativa", () => {
    let r = learningReducer(createLearningRun("memory", "finish", "gentle"), {
      type: "start",
    });
    for (const pair of new Set(r.cards.map((c) => c.pair))) {
      for (const [index, card] of r.cards.entries())
        if (card.pair === pair) r = learningReducer(r, { type: "flip", index });
      r = learningReducer(r, { type: "next" });
    }
    expect(r.phase).toBe("result");
    expect(getLearningResult(r)).toEqual({
      runId: "finish",
      score: 5,
      kind: "memory",
    });
    expect(learningReducer(r, { type: "next" })).toBe(r);
  });
  it("trabalha os números 1 a 10 em cinco rodadas por nível", () => {
    const counts = new Set<number>();
    for (const level of ["gentle", "explorer"] as const) {
      let r = learningReducer(createLearningRun("counting", "count", level), {
        type: "start",
      });
      for (let i = 0; i < 5; i++) {
        const q = getLearningRound(r);
        counts.add(q.answer as number);
        expect(q.options).toContain(q.answer);
        r = learningReducer(r, { type: "answer", value: q.answer });
        expect(r.feedback).toBe("correct");
        r = learningReducer(r, { type: "next" });
      }
      expect(r.phase).toBe("result");
    }
    expect([...counts].sort((a, b) => a - b)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });
  it("erro e dica permitem continuar sem reduzir a participação", () => {
    let r = learningReducer(createLearningRun("counting", "retry"), {
      type: "start",
    });
    r = learningReducer(r, { type: "answer", value: 99 });
    expect(r.feedback).toBe("retry");
    r = learningReducer(r, { type: "hint" });
    expect(r.hint).toBe(true);
    r = learningReducer(r, { type: "retry" });
    r = learningReducer(r, {
      type: "answer",
      value: getLearningRound(r).answer,
    });
    expect(r.feedback).toBe("correct");
    expect(getLearningResult(r)).toBeNull();
  });
  it("sons iniciais usam letras inequívocas e toda resposta pode ser lida", () => {
    for (const level of ["gentle", "explorer"] as const) {
      let r = learningReducer(createLearningRun("sounds", "sounds", level), {
        type: "start",
      });
      for (let i = 0; i < learningDefinitions.sounds.rounds[level]; i++) {
        const q = getLearningRound(r);
        expect(q.word?.[0]).toBe(q.answer);
        expect(q.options).toContain(q.answer);
        expect(q.hint.length).toBeGreaterThan(8);
        r = learningReducer(r, { type: "answer", value: q.answer });
        r = learningReducer(r, { type: "next" });
      }
      expect(r.phase).toBe("result");
    }
  });
  it("pausa bloqueia jogadas e retoma exatamente as escolhas abertas", () => {
    let r = learningReducer(createLearningRun("memory", "pause"), {
      type: "start",
    });
    r = learningReducer(r, { type: "flip", index: 0 });
    const p = learningReducer(r, { type: "pause" });
    expect(p.phase).toBe("paused");
    expect(learningReducer(p, { type: "flip", index: 1 })).toBe(p);
    expect(learningReducer(p, { type: "resume" })).toEqual(r);
  });
  it("restaura progresso versionado sem perder pares ou feedback", () => {
    let r = learningReducer(createLearningRun("memory", "restore"), {
      type: "start",
    });
    r = learningReducer(r, { type: "flip", index: 0 });
    expect(restoreLearningRun(serializeLearningRun(r), "memory")).toEqual(r);
    expect(restoreLearningRun(serializeLearningRun(r), "sounds")).toBeNull();
  });
  it("descarta snapshots corrompidos, inconsistentes e resultados concluídos", () => {
    const base = createLearningRun("memory", "bad");
    for (const value of [
      "",
      "null",
      "{}",
      "[]",
      "x",
      JSON.stringify({ ...base, v: 2 }),
      JSON.stringify({ ...base, selected: [-1] }),
      JSON.stringify({ ...base, matched: [0] }),
      JSON.stringify({ ...base, round: 999 }),
      JSON.stringify({ ...base, phase: "result" }),
      JSON.stringify({ ...base, selected: [0, 0] }),
    ])
      expect(restoreLearningRun(value, "memory")).toBeNull();
  });
});

describe("contagem retomável", () => {
  it("guarda os objetos já contados e limpa somente ao passar de rodada", () => {
    let r = learningReducer(createLearningRun("counting", "markers"), {
      type: "start",
    });
    r = learningReducer(r, { type: "toggle-count", index: 0 });
    expect(r.counted).toEqual([0]);
    expect(
      restoreLearningRun(serializeLearningRun(r), "counting")?.counted,
    ).toEqual([0]);
    r = learningReducer(r, {
      type: "answer",
      value: getLearningRound(r).answer,
    });
    r = learningReducer(r, { type: "next" });
    expect(r.counted).toEqual([]);
  });
});
