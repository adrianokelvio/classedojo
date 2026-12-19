import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import * as Speech from "expo-speech";
import {
  createLearningRun,
  getLearningResult,
  getLearningRound,
  learningDefinitions,
  learningReducer,
  restoreLearningRun,
  serializeLearningRun,
} from "../../../../packages/core/src/learning";
import type {
  LearningKind,
  LearningLevel,
  LearningResult,
} from "../../../../packages/core/src/learning";
import { Button, Card, C, Dialog, Ossi, Pill, Row, S, Txt } from "../ui";
import type { DialogData } from "../ui";
import type { ScreenProps } from "../types";
export interface LearningGameScreenProps {
  kind: LearningKind;
  onExit: () => void;
  onComplete: (result: LearningResult) => void;
  resume?: string;
  onProgress?: (snapshot: string) => void;
  registerLeaveGuard?: ScreenProps["registerLeaveGuard"];
}
const newRun = (kind: LearningKind, level: LearningLevel = "gentle") =>
  createLearningRun(
    kind,
    `learn-${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    level,
  );
export function LearningGameScreen(props: LearningGameScreenProps) {
  return <LearningSession key={props.kind} {...props} />;
}
function LearningSession({
  kind,
  onExit,
  onComplete,
  resume,
  onProgress,
  registerLeaveGuard,
}: LearningGameScreenProps) {
  const [run, setRun] = useState(() => newRun(kind));
  const [saved, setSaved] = useState(() =>
    restoreLearningRun(resume || "", kind),
  );
  const [dialog, setDialog] = useState<DialogData | null>(null);
  const marked = run.counted;
  const [speechStatus, setSpeechStatus] = useState(
    "Você pode jogar lendo ou ouvir a explicação.",
  );
  const callbacks = useRef({
    onComplete,
    onProgress,
    onExit,
    registerLeaveGuard,
  });
  callbacks.current = { onComplete, onProgress, onExit, registerLeaveGuard };
  const reported = useRef(new Set<string>());
  const lastSnapshot = useRef("");
  const alive = useRef(true);
  const definition = learningDefinitions[kind];
  const round = useMemo(() => getLearningRound(run), [run]);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      void Speech.stop().catch(() => {});
    };
  }, []);
  useEffect(() => {
    if (run.phase === "tutorial") return;
    const snapshot = serializeLearningRun(run);
    if (snapshot !== lastSnapshot.current) {
      lastSnapshot.current = snapshot;
      callbacks.current.onProgress?.(snapshot);
    }
    const result = getLearningResult(run);
    if (result && !reported.current.has(result.runId)) {
      reported.current.add(result.runId);
      callbacks.current.onComplete(result);
    }
  }, [run]);
  const confirmExit = (proceed: () => void) => {
    void Speech.stop().catch(() => {});
    setDialog({
      title: "Fazer uma pausa por aqui?",
      body: callbacks.current.onProgress
        ? "Sua brincadeira fica guardada neste aparelho. Você poderá escolher continuar quando voltar."
        : "Você poderá começar uma nova brincadeira quando voltar.",
      hideDefaultActions: true,
      content: (
        <View style={{ gap: 10 }}>
          <Button onPress={() => setDialog(null)}>Continuar brincando</Button>
          <Button
            variant="secondary"
            onPress={() => {
              callbacks.current.registerLeaveGuard?.(null);
              setDialog(null);
              proceed();
            }}
          >
            {callbacks.current.onProgress
              ? "Guardar e sair"
              : "Sair da brincadeira"}
          </Button>
        </View>
      ),
    });
  };
  const confirmRef = useRef(confirmExit);
  confirmRef.current = confirmExit;
  const active = run.phase !== "tutorial" && run.phase !== "result";
  useEffect(() => {
    if (!active || !registerLeaveGuard) return;
    registerLeaveGuard((proceed) => confirmRef.current(proceed));
    return () => registerLeaveGuard(null);
  }, [active, registerLeaveGuard]);
  const speak = async (text: string) => {
    setSpeechStatus("A explicação também está escrita na tela.");
    try {
      await Speech.stop();
      if (!alive.current) return;
      Speech.speak(text, {
        language: "pt-BR",
        rate: 0.85,
        onError: () => {
          if (alive.current)
            setSpeechStatus(
              "Não foi possível ouvir agora. O texto e as figuras permitem continuar.",
            );
        },
      });
    } catch {
      if (alive.current)
        setSpeechStatus(
          "O áudio não está disponível. Continue com o texto e as figuras.",
        );
    }
  };
  const act = (action: Parameters<typeof learningReducer>[1]) =>
    setRun((previous) => learningReducer(previous, action));
  const start = (level: LearningLevel) => {
    setSaved(null);
    setRun(learningReducer(newRun(kind, level), { type: "start" }));
  };
  const progress =
    kind === "memory"
      ? `${run.matched.length / 2} de ${definition.rounds[run.level]} pares`
      : `Descoberta ${run.round + 1} de ${definition.rounds[run.level]}`;
  const title =
    run.phase === "result" ? "Você descobriu no seu tempo!" : definition.title;
  const instruction =
    run.phase === "tutorial" ? definition.instruction : round.prompt;
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.cream }}
      contentContainerStyle={[S.screen, { maxWidth: 560, gap: 17 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Row style={{ justifyContent: "space-between" }}>
        <Pill>BRINCAR E DESCOBRIR</Pill>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sair da brincadeira"
          onPress={() =>
            active
              ? confirmExit(() => callbacks.current.onExit())
              : callbacks.current.onExit()
          }
          style={{
            minHeight: 48,
            minWidth: 48,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Txt size={14} bold>
            Sair
          </Txt>
        </Pressable>
      </Row>
      <Txt size={29} bold style={{ letterSpacing: -0.6 }}>
        {title}
      </Txt>
      {run.phase === "tutorial" ? (
        <>
          <View
            style={{
              backgroundColor: C.mint,
              borderRadius: 28,
              padding: 22,
              alignItems: "center",
              gap: 10,
            }}
          >
            <Txt size={62}>{definition.icon}</Txt>
            <Txt size={20} bold style={{ textAlign: "center" }}>
              {definition.subtitle}
            </Txt>
            <Txt style={{ textAlign: "center" }}>{definition.instruction}</Txt>
            <Pill bg="white">Sem relógio. Pode tentar de novo.</Pill>
          </View>
          {saved && (
            <Card style={{ backgroundColor: "#FFF5DC" }}>
              <Txt size={19} bold>
                Uma brincadeira está esperando
              </Txt>
              <Txt size={13}>
                Você pode continuar de onde parou ou fazer novas descobertas.
              </Txt>
              <Button
                onPress={() => {
                  const restored = saved;
                  setSaved(null);
                  setRun(
                    restored.phase === "paused"
                      ? learningReducer(restored, { type: "resume" })
                      : restored,
                  );
                }}
              >
                Continuar minha brincadeira
              </Button>
              <Button variant="ghost" onPress={() => setSaved(null)}>
                Começar outra
              </Button>
            </Card>
          )}
          <Txt size={17} bold>
            Escolha seu jeito
          </Txt>
          {(["gentle", "explorer"] as const).map((level) => (
            <Card key={level}>
              <Row>
                <Txt size={27}>{level === "gentle" ? "🌱" : "🌻"}</Txt>
                <View style={{ flex: 1, gap: 3 }}>
                  <Txt bold>
                    {level === "gentle" ? "Com calma" : "Quero explorar"}
                  </Txt>
                  <Txt size={12} color={C.muted}>
                    {kind === "memory"
                      ? `${definition.rounds[level]} pares de figuras`
                      : kind === "counting"
                        ? level === "gentle"
                          ? "Contar de 1 a 5"
                          : "Contar de 6 a 10"
                        : `${definition.rounds[level]} palavras para descobrir`}
                  </Txt>
                </View>
              </Row>
              <Button
                variant={level === "gentle" ? "primary" : "secondary"}
                onPress={() => start(level)}
              >
                {level === "gentle" ? "Brincar com calma" : "Explorar mais"}
              </Button>
            </Card>
          ))}
        </>
      ) : run.phase === "result" ? (
        <>
          <Card
            style={{
              backgroundColor: C.mint,
              alignItems: "center",
              paddingVertical: 25,
            }}
          >
            <Ossi size={150} />
            <Txt size={23} bold style={{ textAlign: "center" }}>
              Cada tentativa fez parte.
            </Txt>
            <Txt style={{ textAlign: "center" }}>
              {kind === "memory"
                ? "Você encontrou todas as companhias do jardim."
                : kind === "counting"
                  ? "Você contou objetos, um por vez."
                  : "Você explorou o começo das palavras."}
            </Txt>
            <Pill bg="white">Participação guardada · +5 descobertas</Pill>
          </Card>
          <Button
            onPress={() => {
              void Speech.stop().catch(() => {});
              setRun(newRun(kind, run.level));
              setSaved(null);
            }}
          >
            Uma nova brincadeira
          </Button>
          <Button
            variant="secondary"
            onPress={() => callbacks.current.onExit()}
          >
            Voltar às brincadeiras
          </Button>
        </>
      ) : run.phase === "paused" ? (
        <Card style={{ alignItems: "center", paddingVertical: 25 }}>
          <Txt size={50}>🌿</Txt>
          <Txt size={23} bold>
            Uma pausa é bem-vinda.
          </Txt>
          <Txt style={{ textAlign: "center" }}>
            As suas escolhas continuam aqui. Volte quando quiser.
          </Txt>
          <Button onPress={() => act({ type: "resume" })}>
            Retomar brincadeira
          </Button>
          <Button
            variant="ghost"
            onPress={() => confirmExit(() => callbacks.current.onExit())}
          >
            Guardar e sair
          </Button>
        </Card>
      ) : (
        <>
          <Row style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
            <Pill bg="#F9EDCC">{progress}</Pill>
            <Button
              variant="ghost"
              icon="pause-outline"
              onPress={() => {
                void Speech.stop().catch(() => {});
                act({ type: "pause" });
              }}
            >
              Pausar
            </Button>
          </Row>
          <Txt size={20} bold>
            {round.prompt}
          </Txt>
          {kind === "memory" ? (
            <>
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 10,
                  justifyContent: "center",
                }}
              >
                {run.cards.map((card, index) => {
                  const open =
                    run.selected.includes(index) || run.matched.includes(index);
                  const matched = run.matched.includes(index);
                  return (
                    <Pressable
                      key={index}
                      accessibilityRole="button"
                      accessibilityLabel={`Carta ${index + 1}${open ? `: ${card.label}${matched ? ", par encontrado" : ""}` : ", fechada"}`}
                      accessibilityState={{
                        disabled: matched || run.phase === "feedback",
                      }}
                      disabled={matched || run.phase === "feedback"}
                      onPress={() => act({ type: "flip", index })}
                      style={{
                        width: "30%",
                        minHeight: 84,
                        backgroundColor: matched
                          ? "#D5ECD8"
                          : open
                            ? "#FFF9E8"
                            : C.green,
                        borderWidth: 2,
                        borderColor: open ? "#B8D6C1" : "#17685F",
                        borderRadius: 18,
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 7,
                        gap: 1,
                      }}
                    >
                      <Txt size={open ? 29 : 30} color={open ? C.ink : "white"}>
                        {open ? card.symbol : "✦"}
                      </Txt>
                      {open && (
                        <Txt size={10} bold>
                          {card.label}
                        </Txt>
                      )}
                      {matched && (
                        <Txt size={10} bold>
                          ✓
                        </Txt>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : kind === "counting" ? (
            <>
              <Card
                style={{
                  backgroundColor: "#FFF9E9",
                  alignItems: "center",
                  padding: 16,
                }}
              >
                <Txt size={12} color={C.muted}>
                  Toque nos objetos para marcar sua contagem
                </Txt>
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 8,
                    justifyContent: "center",
                  }}
                >
                  {Array.from({ length: round.count || 0 }, (_, i) => (
                    <Pressable
                      key={i}
                      accessibilityRole="button"
                      accessibilityLabel={`Objeto ${i + 1}${marked.includes(i) ? ", contado" : ""}`}
                      onPress={() => act({ type: "toggle-count", index: i })}
                      style={{
                        width: 48,
                        minHeight: 55,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 13,
                        backgroundColor: marked.includes(i)
                          ? "#D4E8D3"
                          : "white",
                        borderWidth: 1,
                        borderColor: marked.includes(i) ? C.green : "#ECE7D8",
                      }}
                    >
                      <Txt size={28}>{round.symbol}</Txt>
                      {marked.includes(i) && (
                        <Txt size={10} bold>
                          {marked.indexOf(i) + 1}
                        </Txt>
                      )}
                    </Pressable>
                  ))}
                </View>
              </Card>
            </>
          ) : (
            <Card
              style={{
                alignItems: "center",
                backgroundColor: "#FFF5DA",
                paddingVertical: 22,
              }}
            >
              <Txt size={67}>{round.symbol}</Txt>
              <Txt size={38} bold style={{ letterSpacing: 6 }}>
                {round.word}
              </Txt>
              <Txt size={12} color={C.muted}>
                Diga a palavra devagar. Observe seu começo.
              </Txt>
            </Card>
          )}
          {kind !== "memory" && (
            <Row>
              {round.options.map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityLabel={`Escolher ${option}`}
                  disabled={run.phase === "feedback"}
                  accessibilityState={{ disabled: run.phase === "feedback" }}
                  onPress={() => act({ type: "answer", value: option })}
                  style={{
                    flex: 1,
                    minHeight: 72,
                    borderRadius: 19,
                    borderWidth: 2,
                    borderColor: "#C2DACC",
                    backgroundColor: "white",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Txt size={29} bold>
                    {option}
                  </Txt>
                </Pressable>
              ))}
            </Row>
          )}
          {run.phase === "feedback" && (
            <Card
              style={{
                backgroundColor: run.feedback === "retry" ? "#FFF3D5" : C.mint,
              }}
            >
              <Txt size={19} bold>
                {run.feedback === "retry"
                  ? "Vamos observar outra vez?"
                  : run.feedback === "match"
                    ? "Uma companhia encontrada!"
                    : "Você descobriu!"}
              </Txt>
              <Txt size={13}>
                {run.feedback === "retry"
                  ? "Sem pressa. Você pode olhar uma dica e experimentar de novo."
                  : kind === "sounds"
                    ? `${round.word} começa com ${round.answer}.`
                    : kind === "counting"
                      ? `São ${round.answer} objetos na cestinha.`
                      : "As duas figuras são iguais. Vamos procurar as outras?"}
              </Txt>
              <Button
                onPress={() =>
                  act({ type: run.feedback === "retry" ? "retry" : "next" })
                }
              >
                {run.feedback === "retry"
                  ? "Tentar outra vez"
                  : kind === "memory"
                    ? "Continuar procurando"
                    : run.round === definition.rounds[run.level] - 1
                      ? "Ver minhas descobertas"
                      : "Próxima descoberta"}
              </Button>
            </Card>
          )}
          <Button
            variant="secondary"
            icon="bulb-outline"
            onPress={() => act({ type: "hint" })}
          >
            Uma dica
          </Button>
          {run.hint && (
            <Card style={{ backgroundColor: "#F0EAF8" }}>
              <Txt size={14}>{round.hint}</Txt>
            </Card>
          )}
        </>
      )}
      {run.phase !== "result" && run.phase !== "paused" && (
        <>
          <Button
            variant="ghost"
            icon="volume-high-outline"
            onPress={() =>
              void speak(`${instruction}${run.hint ? " " + round.hint : ""}`)
            }
          >
            Ouvir explicação
          </Button>
          <Txt size={11} color={C.muted} style={{ textAlign: "center" }}>
            {speechStatus}
          </Txt>
        </>
      )}
      <Dialog data={dialog} onClose={() => setDialog(null)} />
    </ScrollView>
  );
}
export default LearningGameScreen;
