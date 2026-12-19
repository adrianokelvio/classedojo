import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import {
  coloringPalette,
  coloringTemplates,
  coloringReducer,
  createColoringSession,
  readColoringPayload,
  serializeColoring,
} from "../../../../packages/core/src/coloring";
import type { ColoringData } from "../../../../packages/core/src/coloring";
import type {
  Artwork,
  ChildWorldState,
} from "../../../../packages/core/src/child";
import { Button, Card, C, Empty, Field, Ossi, Pill, Row, S, Txt } from "../ui";
import type { ScreenProps } from "../types";
const TEMPLATE_KEY = "CHILD-COLORING-TEMPLATE";
const ARTWORK_KEY = "CHILD-ARTWORK-ID";
const EDIT_KEY = "CHILD-COLORING-EDIT-ID";
const TITLE_KEY = "CHILD-COLORING-TITLE";
const read = (p: ScreenProps, key: string) => p.state.records[key]?.[0] || "";
// O estado é integrado pelo shell; a forma padrão também protege links profundos durante migrações.
const child = (p: ScreenProps) =>
  (p.state as typeof p.state & { childWorld?: ChildWorldState }).childWorld;
const creations = (p: ScreenProps) => child(p)?.creations || [];
const record = (p: ScreenProps, key: string, value: string) =>
  p.dispatch({ type: "replace-record", screenId: key, value });
export function supportsPaintingScreen(id: string): boolean {
  return ["ALU-033", "ALU-034", "ALU-035", "ALU-036"].includes(id);
}
function ColoringPicture({
  data,
  height = 230,
  onFill,
  selected,
}: {
  data: ColoringData;
  height?: number;
  onFill?: (region: string) => void;
  selected?: string;
}) {
  const template =
    coloringTemplates.find((t) => t.id === data.templateId) ||
    coloringTemplates[0];
  return (
    <View
      style={{
        width: "100%",
        height,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#FFFEF8",
        borderWidth: 1,
        borderColor: "#DBE5DA",
      }}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 300 260"
        accessibilityLabel={`Pintura: ${template.title}`}
      >
        {template.regions.map((region) => (
          <Path
            key={region.id}
            d={region.d}
            fill={data.colors[region.id] || "#FFFEF8"}
            stroke={selected === region.id ? "#175F55" : "#42645C"}
            strokeWidth={selected === region.id ? 3 : 2}
            strokeLinejoin="round"
            onPress={onFill ? () => onFill(region.id) : undefined}
          />
        ))}
        {template.id === "butterfly" && (
          <Path
            d="M143 80Q127 55 120 66M157 80Q173 55 180 66"
            fill="none"
            stroke="#42645C"
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
      </Svg>
    </View>
  );
}
const drawingColors = [
  "#16786F",
  "#173F46",
  "#E8B74A",
  "#D97965",
  "#7B71A0",
  "#78A7B4",
  "#FFFEFA",
];
function DrawingPicture({
  payload,
  height,
}: {
  payload: string;
  height: number;
}) {
  const strokes = useMemo<
    { color: string; size: number; points: number[][] }[]
  >(() => {
    try {
      const d = JSON.parse(payload);
      if (d?.v !== 1 || !Array.isArray(d.strokes)) return [];
      return d.strokes
        .slice(0, 64)
        .flatMap((s: { c: unknown; s: unknown; p: unknown }) => {
          if (
            typeof s.p !== "string" ||
            typeof s.c !== "number" ||
            typeof s.s !== "number"
          )
            return [];
          const points = (s.p.match(/.{4}/g) || [])
            .slice(0, 1000)
            .map((n) => [
              parseInt(n.slice(0, 2), 36),
              parseInt(n.slice(2, 4), 36),
            ])
            .filter((n) =>
              n.every((v) => Number.isFinite(v) && v >= 0 && v <= 999),
            );
          return [
            {
              color: drawingColors[Math.max(0, Math.min(6, Math.round(s.c)))],
              size: Math.max(3, Math.min(55, s.s)),
              points,
            },
          ];
        });
    } catch {
      return [];
    }
  }, [payload]);
  return (
    <View
      style={{
        height,
        width: "100%",
        backgroundColor: "#FFFEFA",
        borderRadius: 18,
        overflow: "hidden",
      }}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        accessibilityLabel="Prévia dos traços do desenho"
      >
        {strokes.map((s, i) =>
          s.points.length === 1 ? (
            <Circle
              key={i}
              cx={s.points[0][0]}
              cy={s.points[0][1]}
              r={s.size / 2}
              fill={s.color}
            />
          ) : (
            <Path
              key={i}
              d={s.points
                .map(
                  (v: number[], n: number) => `${n ? "L" : "M"}${v[0]} ${v[1]}`,
                )
                .join(" ")}
              stroke={s.color}
              strokeWidth={s.size}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ),
        )}
      </Svg>
      {!strokes.length && (
        <View
          style={{
            position: "absolute",
            left: 15,
            right: 15,
            top: height / 2 - 10,
          }}
        >
          <Txt size={13} color={C.muted}>
            Não foi possível mostrar os traços deste desenho.
          </Txt>
        </View>
      )}
    </View>
  );
}
function ArtworkPicture({
  artwork,
  height = 170,
}: {
  artwork: Artwork;
  height?: number;
}) {
  if (artwork.kind === "coloring") {
    const data = readColoringPayload(artwork.payload);
    return data ? (
      <ColoringPicture data={data} height={height} />
    ) : (
      <Txt>Esta pintura não pôde ser aberta.</Txt>
    );
  }
  if (artwork.kind === "drawing")
    return <DrawingPicture payload={artwork.payload} height={height} />;
  return (
    <View
      style={{
        minHeight: height,
        padding: 20,
        borderRadius: 20,
        backgroundColor: "#FFF8E7",
        gap: 10,
      }}
    >
      <Txt size={25}>✍️</Txt>
      <Txt size={17}>{artwork.payload.slice(0, 10000)}</Txt>
    </View>
  );
}
function Library({ p }: { p: ScreenProps }) {
  const draft = child(p)?.draft;
  const open = (id: string) => {
    p.dispatch({ type: "child", action: { type: "draft", draft: null } });
    record(p, TEMPLATE_KEY, id);
    record(p, EDIT_KEY, "");
    record(
      p,
      TITLE_KEY,
      coloringTemplates.find((t) => t.id === id)?.title || "Minha pintura",
    );
    p.navigate("ALU-034");
  };
  const choose = (id: string) => {
    if (draft)
      p.showDialog({
        title: "Começar outra pintura?",
        body: "Há um rascunho de pintura neste aparelho. Começar este desenho substitui só esse rascunho; as obras da galeria continuam guardadas.",
        confirm: "Começar este desenho",
        onConfirm: () => open(id),
      });
    else open(id);
  };
  return (
    <View style={S.screen}>
      <Pill>UM ATELIÊ SÓ SEU</Pill>
      <Row>
        <View style={{ flex: 1 }}>
          <Txt size={29} bold>
            Um toque.{"\n"}Muitas cores.
          </Txt>
          <Txt color={C.muted}>Escolha um desenho para imaginar.</Txt>
        </View>
        <Ossi size={108} />
      </Row>
      {draft && (
        <Card style={{ backgroundColor: C.mint }}>
          <Txt size={18} bold>
            Sua pintura está esperando
          </Txt>
          <Txt size={13}>
            {coloringTemplates.find((t) => t.id === draft.templateId)?.title ||
              "Seu rascunho"}
          </Txt>
          <Button
            onPress={() => {
              record(p, TEMPLATE_KEY, draft.templateId);
              p.navigate("ALU-034");
            }}
          >
            Continuar meu rascunho
          </Button>
        </Card>
      )}
      {coloringTemplates.map((template) => (
        <Card key={template.id}>
          <ColoringPicture
            data={{ templateId: template.id, colors: {} }}
            height={160}
          />
          <Txt size={20} bold>
            {template.title}
          </Txt>
          <Txt size={13} color={C.muted}>
            {template.description}
          </Txt>
          <Button variant="secondary" onPress={() => choose(template.id)}>
            Pintar {template.title.toLocaleLowerCase("pt-BR")}
          </Button>
        </Card>
      ))}
      <Button variant="ghost" onPress={() => p.navigate("ALU-035")}>
        Ver minha galeria
      </Button>
      <Txt size={11} color={C.muted}>
        Atividade livre neste aparelho. Você escolhe as cores; não há resposta
        certa.
      </Txt>
    </View>
  );
}
function PaintingEditor({ p }: { p: ScreenProps }) {
  const all = creations(p);
  const editId = read(p, EDIT_KEY);
  const existing = all.find((a) => a.id === editId && a.kind === "coloring");
  const selectedTemplate =
    read(p, TEMPLATE_KEY) ||
    child(p)?.draft?.templateId ||
    coloringTemplates[0].id;
  const initial =
    child(p)?.draft?.templateId === selectedTemplate
      ? child(p)!.draft!
      : existing
        ? readColoringPayload(existing.payload)
        : null;
  const [session, setSession] = useState(() =>
    createColoringSession(selectedTemplate, initial?.colors || {}),
  );
  const [color, setColor] = useState<string>(coloringPalette[0].value);
  const [region, setRegion] = useState("");
  const [title, setTitle] = useState(
    read(p, TITLE_KEY) ||
      existing?.title ||
      coloringTemplates.find((t) => t.id === session.templateId)?.title ||
      "Minha pintura",
  );
  const artworkId = useRef(
    existing?.id ||
      `art-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  );
  const serialized = serializeColoring(session);
  const saved = useRef({ payload: serialized, title });
  const current = useRef({ p, session, title });
  current.current = { p, session, title };
  const dirty =
    serialized !== saved.current.payload || title !== saved.current.title;
  const template = coloringTemplates.find((t) => t.id === session.templateId)!;
  const saveDraft = () => {
    const now = current.current;
    now.p.dispatch({
      type: "child",
      action: {
        type: "draft",
        draft: {
          templateId: now.session.templateId,
          colors: now.session.colors,
        },
      },
    });
    record(now.p, EDIT_KEY, existing?.id || "");
    record(now.p, TITLE_KEY, now.title);
    saved.current = {
      payload: serializeColoring(now.session),
      title: now.title,
    };
  };
  const saveDraftRef = useRef(saveDraft);
  saveDraftRef.current = saveDraft;
  useEffect(() => {
    if (!dirty || !p.registerLeaveGuard) return;
    p.registerLeaveGuard((proceed) => {
      const close = () => current.current.p.closeDialog?.();
      const leave = (keep: boolean) => {
        if (keep) saveDraftRef.current();
        else {
          const data = readColoringPayload(saved.current.payload);
          if (data)
            setSession(createColoringSession(data.templateId, data.colors));
          setTitle(saved.current.title);
        }
        current.current.p.registerLeaveGuard?.(null);
        close();
        proceed();
      };
      current.current.p.showDialog({
        title: "Guardar sua pintura antes de sair?",
        body: "Você pode continuar, guardar o último rascunho ou descartar apenas as mudanças que ainda não guardou.",
        hideDefaultActions: true,
        content: (
          <View style={{ gap: 10 }}>
            <Button onPress={close}>Continuar pintando</Button>
            <Button variant="secondary" onPress={() => leave(true)}>
              Guardar rascunho e sair
            </Button>
            <Button variant="ghost" onPress={() => leave(false)}>
              Descartar alterações e sair
            </Button>
          </View>
        ),
      });
    });
    return () => p.registerLeaveGuard?.(null);
  }, [dirty, p.registerLeaveGuard]);
  const fill = (id: string) => {
    setRegion(id);
    setSession((previous) =>
      coloringReducer(previous, { type: "fill", region: id, color }),
    );
  };
  const saveArtwork = () => {
    if (!Object.keys(session.colors).length) {
      p.notify("Escolha uma cor e pinte uma parte antes de guardar.");
      return;
    }
    if (!existing && all.length >= 60) {
      p.showDialog({
        title: "Sua galeria tem 60 criações",
        body: "As obras antigas continuam guardadas. Você pode guardar esta pintura como rascunho e escolher depois, na galeria, uma obra para excluir.",
        confirm: "Guardar como rascunho",
        onConfirm: () => {
          saveDraftRef.current();
          p.notify("Rascunho guardado sem apagar suas obras.");
        },
      });
      return;
    }
    const artwork: Artwork = {
      id: artworkId.current,
      title: title.trim().slice(0, 80) || template.title,
      kind: "coloring",
      payload: serialized,
      createdAt: existing?.createdAt || new Date().toISOString(),
      activityId: existing?.activityId || null,
    };
    p.dispatch({ type: "child", action: { type: "save-artwork", artwork } });
    p.dispatch({ type: "child", action: { type: "draft", draft: null } });
    record(p, EDIT_KEY, "");
    record(p, ARTWORK_KEY, artwork.id);
    saved.current = { payload: serialized, title };
    p.registerLeaveGuard?.(null);
    p.notify(
      existing
        ? "Sua pintura foi atualizada na galeria."
        : "Sua pintura ganhou um lugar na galeria.",
    );
    p.navigate("ALU-035");
  };
  return (
    <View style={S.screen}>
      <Pill>{existing ? "UM NOVO TOQUE NA SUA OBRA" : "PINTURA LIVRE"}</Pill>
      <Txt size={26} bold>
        {template.title}
      </Txt>
      <Txt size={13} color={C.muted}>
        Escolha uma cor e toque em uma parte. Sua imaginação decide.
      </Txt>
      <ColoringPicture
        data={session}
        height={280}
        selected={region}
        onFill={fill}
      />
      <Txt size={16} bold>
        Minha paleta
      </Txt>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 9 }}>
        {coloringPalette.map((item) => (
          <Pressable
            key={item.value}
            accessibilityRole="button"
            accessibilityLabel={`Cor ${item.name}`}
            accessibilityState={{ selected: color === item.value }}
            onPress={() => setColor(item.value)}
            style={{
              minWidth: 54,
              minHeight: 58,
              padding: 4,
              borderRadius: 15,
              borderWidth: 2,
              borderColor: color === item.value ? C.ink : "transparent",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: item.value,
                borderWidth: 1,
                borderColor: "#ADBCAF",
              }}
            />
            <Txt size={9} bold>
              {item.name.split(" ")[0]}
              {color === item.value ? " ✓" : ""}
            </Txt>
          </Pressable>
        ))}
      </View>
      <Txt size={12} color={C.muted}>
        Cor escolhida: {coloringPalette.find((c) => c.value === color)?.name}.
        Você também pode pintar pelos botões:
      </Txt>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {template.regions.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={`Pintar ${item.label} com ${coloringPalette.find((c) => c.value === color)?.name}`}
            onPress={() => fill(item.id)}
            style={{
              minHeight: 48,
              paddingHorizontal: 13,
              paddingVertical: 10,
              borderRadius: 13,
              backgroundColor: region === item.id ? C.mint : "white",
              borderWidth: 1,
              borderColor: "#D2E2D4",
              justifyContent: "center",
            }}
          >
            <Txt size={12} bold>
              {item.label}
            </Txt>
          </Pressable>
        ))}
      </View>
      <Row>
        <Button
          style={{ flex: 1, paddingHorizontal: 10 }}
          variant="secondary"
          disabled={!session.past.length}
          onPress={() =>
            setSession((previous) =>
              coloringReducer(previous, { type: "undo" }),
            )
          }
        >
          Desfazer
        </Button>
        <Button
          style={{ flex: 1, paddingHorizontal: 10 }}
          variant="secondary"
          disabled={!session.future.length}
          onPress={() =>
            setSession((previous) =>
              coloringReducer(previous, { type: "redo" }),
            )
          }
        >
          Refazer
        </Button>
      </Row>
      <Button
        variant="ghost"
        onPress={() =>
          p.showDialog({
            title: "Recomeçar as cores?",
            body: "Esta folha volta a ficar sem cores. Você ainda poderá usar Desfazer enquanto continuar nesta pintura.",
            confirm: "Recomeçar esta pintura",
            onConfirm: () =>
              setSession((previous) =>
                coloringReducer(previous, { type: "reset" }),
              ),
          })
        }
      >
        Recomeçar as cores
      </Button>
      <Field
        label="Nome da minha pintura"
        value={title}
        onChangeText={setTitle}
        maxLength={80}
      />
      <Button onPress={saveArtwork}>
        {existing ? "Atualizar na minha galeria" : "Guardar na minha galeria"}
      </Button>
      <Button
        variant="secondary"
        onPress={() => {
          saveDraftRef.current();
          p.registerLeaveGuard?.(null);
          p.notify("Último rascunho guardado neste aparelho.");
          setSession((previous) => ({ ...previous }));
        }}
      >
        Guardar rascunho
      </Button>
      <Txt size={11} color={C.muted}>
        {all.length}/60 criações na galeria. Pintura livre não envia uma tarefa
        para a escola.
      </Txt>
    </View>
  );
}
function Gallery({ p }: { p: ScreenProps }) {
  const all = creations(p);
  return (
    <View style={S.screen}>
      <Pill>MEMÓRIAS DA SUA IMAGINAÇÃO</Pill>
      <Txt size={29} bold>
        Minha galeria
      </Txt>
      <Txt color={C.muted}>Cores, traços e ideias que nasceram por aqui.</Txt>
      <Button icon="add" onPress={() => p.navigate("ALU-033")}>
        Criar uma pintura
      </Button>
      {!all.length ? (
        <Empty
          title="Uma ideia pode começar agora"
          body="Suas criações livres ficam aqui, neste aparelho. Escolha um desenho e brinque com as cores."
        />
      ) : (
        <>
          <Txt size={12} color={C.muted}>
            {all.length} de 60 criações · Só neste aparelho
          </Txt>
          {all.map((artwork) => (
            <Card key={artwork.id}>
              <ArtworkPicture artwork={artwork} />
              <Pill bg={artwork.activityId ? "#F7EDCB" : C.mint}>
                {artwork.activityId ? "CRIAÇÃO DE ATIVIDADE" : "CRIAÇÃO LIVRE"}
              </Pill>
              <Txt size={20} bold>
                {artwork.title}
              </Txt>
              <Button
                variant="secondary"
                onPress={() => {
                  record(p, ARTWORK_KEY, artwork.id);
                  p.navigate("ALU-036");
                }}
              >
                Abrir {artwork.title}
              </Button>
            </Card>
          ))}
        </>
      )}
    </View>
  );
}
function Detail({ p }: { p: ScreenProps }) {
  const artwork = creations(p).find((a) => a.id === read(p, ARTWORK_KEY));
  const artworkId = artwork?.id;
  const viewedId = read(p, "CHILD-ARTWORK-VIEWED");
  useEffect(() => {
    if (artworkId && artworkId !== viewedId) {
      p.dispatch({
        type: "replace-record",
        screenId: "CHILD-ARTWORK-VIEWED",
        value: artworkId,
      });
    }
  }, [artworkId, viewedId, p.dispatch]);
  if (!artwork)
    return (
      <View style={S.screen}>
        <Empty
          title="Vamos encontrar sua criação?"
          body="Ela pode ter sido retirada da galeria neste aparelho."
        />
        <Button onPress={() => p.navigate("ALU-035")}>
          Voltar à minha galeria
        </Button>
      </View>
    );
  const reopen = () => {
    const data = readColoringPayload(artwork.payload);
    if (!data) {
      p.notify(
        "Esta pintura não pôde ser aberta. Você pode começar outro desenho.",
      );
      return;
    }
    const open = () => {
      p.dispatch({ type: "child", action: { type: "draft", draft: data } });
      record(p, TEMPLATE_KEY, data.templateId);
      record(p, EDIT_KEY, artwork.id);
      record(p, TITLE_KEY, artwork.title);
      p.navigate("ALU-034");
    };
    const draft = child(p)?.draft;
    if (draft && serializeColoring(draft) !== serializeColoring(data))
      p.showDialog({
        title: "Abrir esta pintura para continuar?",
        body: "Seu rascunho atual será substituído por esta pintura. As obras da galeria continuam guardadas.",
        confirm: "Continuar esta pintura",
        onConfirm: open,
      });
    else open();
  };
  return (
    <View style={S.screen}>
      <Pill>
        {artwork.kind === "coloring"
          ? "MINHAS CORES"
          : artwork.kind === "drawing"
            ? "MEUS TRAÇOS"
            : "MINHAS PALAVRAS"}
      </Pill>
      <Txt size={28} bold>
        {artwork.title}
      </Txt>
      <Card>
        <ArtworkPicture artwork={artwork} height={290} />
      </Card>
      <Txt size={12} color={C.muted}>
        Guardada neste aparelho ·{" "}
        {artwork.activityId
          ? "Vinculada à atividade indicada ao criar"
          : "Criação livre"}
      </Txt>
      {artwork.kind === "coloring" && (
        <Button onPress={reopen}>Continuar esta pintura</Button>
      )}
      <Button variant="secondary" onPress={() => p.navigate("ALU-035")}>
        Voltar à minha galeria
      </Button>
      <Button
        variant="ghost"
        onPress={() =>
          p.showDialog({
            title: "Retirar esta criação da galeria?",
            body: "Esta ação exclui somente esta obra deste aparelho. Suas outras criações continuam guardadas.",
            confirm: "Excluir esta criação",
            danger: true,
            onConfirm: () => {
              p.dispatch({
                type: "child",
                action: { type: "delete-artwork", id: artwork.id },
              });
              if (read(p, EDIT_KEY) === artwork.id) record(p, EDIT_KEY, "");
              p.notify("Criação retirada da galeria.");
              p.navigate("ALU-035");
            },
          })
        }
      >
        Excluir esta criação
      </Button>
    </View>
  );
}
export function PaintingScreen(p: ScreenProps) {
  if (p.id === "ALU-033") return <Library p={p} />;
  if (p.id === "ALU-034") return <PaintingEditor p={p} />;
  if (p.id === "ALU-035") return <Gallery p={p} />;
  if (p.id === "ALU-036") return <Detail p={p} />;
  return null;
}
