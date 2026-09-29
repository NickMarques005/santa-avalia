import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { Timeline } from "vis-timeline/standalone";
import type { DataItem, TimelineOptions } from "vis-timeline/standalone";
import { DataSet } from "vis-data";
import "vis-timeline/styles/vis-timeline-graph2d.min.css";
import LiveSessionPreviewTrigger from "../LiveSessionPreviewTrigger/LiveSessionPreviewTrigger";
import type { SessionsTimelineRange } from "../../helpers/buildSessionsTimelineRange.helper";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import useScrollReset from "@/shared/hooks/ui/scroll/useScrollReset";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import styles from "./LiveSessionsTimeline.module.scss";

interface LiveSessionsTimelineProps {
  groups: OccurrenceEvaluationGroup[];
  range: SessionsTimelineRange;
  // "Agora" da página (ver useLiveSessionsNow) — só usado pra decidir se a
  // linha do "Agora" faz sentido pro dia selecionado (ver isNowWithinRange).
  now: Date;
  // Sessão pra focar ao montar (deep-link ?sessionId=X vindo de
  // EventSessionsSummaryCard, aba Avaliações) — abre o popover/drawer de
  // detalhes já centralizado nela.
  focusSessionId?: string | null;
}

const MIN_TIMELINE_WIDTH_PX = 640;
// Largura mínima que UMA sessão (a mais curta do dia) precisa pra caber com
// o card legível — o resto da timeline escala em cima dessa proporção.
const MIN_CARD_WIDTH_PX = 170;

const MS_PER_MINUTE = 60_000;
// Passos candidatos (minutos) pra régua de horas — do mais fino ao mais
// grosso. O passo de verdade é escolhido em runtime (ver axisStepMinutes)
// com base na largura real disponível por minuto de range: um passo fixo
// (ex: sempre 15min) fica ótimo num dia curto/com poucas sessões, mas num
// dia longo (ex: 08h-18h) com poucas sessões (sem o scaling de
// MIN_CARD_WIDTH_PX puxando a largura pra cima) sobra pouquíssimo espaço por
// tick — os horários (ex: "08h15", "08h30") acabam se sobrepondo.
const AXIS_STEP_CANDIDATES_MINUTES = [5, 10, 15, 20, 30, 60, 120];
// Espaço mínimo (px) entre dois ticks pro horário renderizar legível — maior
// em telas pequenas (mobileLarge/600px pra baixo), onde cada tick some entre
// os cards e o texto ocupa proporcionalmente mais espaço.
const MIN_PX_PER_TICK = 60;
const MIN_PX_PER_TICK_SMALL_SCREEN = 84;

// Bate com `margin.item.vertical` nas options do vis-timeline abaixo.
const ITEM_VERTICAL_MARGIN_PX = 18;

// Altura inicial do `.mount` antes da primeira medição real (ver
// `mountHeightPx`/ResizeObserver abaixo) — só evita um flash de altura 0 no
// primeiro paint, antes do vis-timeline sequer existir. Depois disso, a
// altura nunca mais é um valor "adivinhado": é sempre a altura real do
// conteúdo, lida ao vivo do próprio `.vis-timeline` (dom.root) e animada via
// CSS `transition` (ver `.mount` no .scss) — inclusive DURANTE uma troca de
// dia, onde a mudança fica escondida por baixo do `BaseLoader` (ver
// `isDayTransitioning` mais abaixo) até estabilizar no valor final; o
// usuário nunca vê o valor intermediário, só a transição suave do tamanho
// antigo pro novo quando o loading sai.
const STANDARD_TIMELINE_HEIGHT_PX = 260;

// Timeline profissional (vis-timeline) da aba Sessões: a janela de tempo
// (min/max = range do dia selecionado), o eixo de horas e o empilhamento de
// sessões sobrepostas ficam por conta do vis-timeline — o motor só cuida do
// layout/posicionamento. O CONTEÚDO de cada item é o LiveSessionPreviewTrigger
// de sempre, portalizado pro container que o vis-timeline cria pra cada item
// (ver `template` abaixo).
const LiveSessionsTimeline: React.FC<LiveSessionsTimelineProps> = ({ groups, range, now, focusSessionId }) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<Timeline | null>(null);
  const itemsRef = useRef<DataSet<DataItem>>(new DataSet());
  const elementsRef = useRef<Map<string, HTMLElement>>(new Map());

  const [renderedItemIds, setRenderedItemIds] = useState<string[]>([]);

  // Altura real e ao vivo do conteúdo do vis-timeline (ver
  // STANDARD_TIMELINE_HEIGHT_PX acima e o ResizeObserver criado junto com a
  // instância mais abaixo) — aplicada no `.mount` com CSS `transition`, pra
  // toda mudança de altura (troca de dia, card ganhando/perdendo linha, etc)
  // ser sempre uma animação suave, nunca um salto abrupto.
  const [mountHeightPx, setMountHeightPx] = useState(STANDARD_TIMELINE_HEIGHT_PX);

  // Troca de dia em andamento (ver o efeito de detecção/conclusão mais
  // abaixo) — enquanto true, mostra o loading por cima escondendo a
  // remoção/adição/reempilhamento real dos itens; a altura (ver
  // `mountHeightPx` acima) continua sendo atualizada por baixo dele, então
  // quando o loading sai a caixa já está (ou está terminando de) animar pro
  // tamanho certo, nunca um valor "adivinhado" no meio do caminho.
  const [isDayTransitioning, setIsDayTransitioning] = useState(false);
  const isDayTransitioningRef = useRef(false);
  const rangeKey = `${range.rangeStartMs}-${range.rangeEndMs}`;
  const prevRangeKeyRef = useRef(rangeKey);

  const groupsById = useMemo(
    () => new Map(groups.map((group) => [group.occurrence.id, group])),
    [groups],
  );

  // Ordem cronológica das sessões do dia — usada só pra escalonar o delay da
  // animação de entrada dos cards (ver `template` abaixo): o primeiro card
  // (mais cedo) aparece primeiro, os seguintes vão aparecendo em sequência
  // da esquerda pra direita. Guardado em ref pra `template` (criado uma
  // única vez, ver o efeito de criação da instância) sempre ler a ordem MAIS
  // RECENTE, mesmo depois de uma troca de dia.
  const chronologicalOrder = useMemo(() => {
    const order = new Map<string, number>();
    [...groups]
      .sort((a, b) => Date.parse(a.occurrence.startsAt) - Date.parse(b.occurrence.startsAt))
      .forEach((group, index) => order.set(group.occurrence.id, index));
    return order;
  }, [groups]);
  const chronologicalOrderRef = useRef(chronologicalOrder);
  chronologicalOrderRef.current = chronologicalOrder;

  // Dias que não são "hoje" (passados ou futuros) não contêm o instante
  // "Agora" dentro da janela [rangeStartMs, rangeEndMs]. Se deixar
  // `showCurrentTime` ligado mesmo assim, o vis-timeline extrapola a posição
  // do marcador (toScreen calcula x proporcional à janela visível, sem
  // clampar em min/max) pra um x muito fora da área renderizada — e como os
  // painéis do vis-timeline são overflow:visible (ver .scss), esse x vira
  // scroll horizontal "gigante" em `.outer` só pra alcançar um marcador que
  // não faz sentido fora do dia selecionado.
  const isNowWithinRange = now.getTime() >= range.rangeStartMs && now.getTime() <= range.rangeEndMs;

  // A largura de cada item no vis-timeline é só proporção do tempo (duração
  // do item / duração total do range) × largura do mount — então "dar um
  // min-width pro mount" sozinho não resolve nada: com o range fixo, mais
  // itens (ou itens mais curtos) sempre geram itens mais estreitos, não
  // importa o quão largo o mount seja em termos absolutos. O que precisa ser
  // garantido é que a sessão MAIS CURTA do dia ainda renderize com pelo
  // menos MIN_CARD_WIDTH_PX — a partir dela, escala a largura do mount
  // inteiro (todo o resto fica proporcionalmente maior, nunca menor). O
  // `.outer` (overflow-x: auto) cuida do scroll horizontal quando isso passa
  // da largura da viewport.
  const mountMinWidthPx = useMemo(() => {
    const totalRangeMs = range.rangeEndMs - range.rangeStartMs;
    if (totalRangeMs <= 0 || groups.length === 0) return MIN_TIMELINE_WIDTH_PX;

    const shortestSessionMs = Math.min(
      ...groups.map((group) => Date.parse(group.occurrence.endsAt) - Date.parse(group.occurrence.startsAt)),
    );
    if (!Number.isFinite(shortestSessionMs) || shortestSessionMs <= 0) return MIN_TIMELINE_WIDTH_PX;

    const pxPerMs = MIN_CARD_WIDTH_PX / shortestSessionMs;
    return Math.max(MIN_TIMELINE_WIDTH_PX, Math.ceil(totalRangeMs * pxPerMs));
  }, [range.rangeStartMs, range.rangeEndMs, groups]);

  const isSmallScreen = useBreakpointDown("mobileLarge");

  // Passo da régua de horas (ver AXIS_STEP_CANDIDATES_MINUTES acima): usa
  // `mountMinWidthPx` (já calculado acima, sem precisar medir o DOM) como
  // pior caso de largura real — se o container renderizar mais largo que
  // isso, os ticks só ficam com ainda mais espaço, nunca menos. Escolhe o
  // menor passo candidato que ainda garante o espaçamento mínimo legível;
  // se nem o maior passo candidato for suficiente, usa o maior mesmo assim.
  const axisStepMinutes = useMemo(() => {
    const totalRangeMinutes = (range.rangeEndMs - range.rangeStartMs) / MS_PER_MINUTE;
    if (totalRangeMinutes <= 0) return AXIS_STEP_CANDIDATES_MINUTES[0];

    const pxPerMinute = mountMinWidthPx / totalRangeMinutes;
    const minPxPerTick = isSmallScreen ? MIN_PX_PER_TICK_SMALL_SCREEN : MIN_PX_PER_TICK;

    const fittingStep = AXIS_STEP_CANDIDATES_MINUTES.find((step) => step * pxPerMinute >= minPxPerTick);
    return fittingStep ?? AXIS_STEP_CANDIDATES_MINUTES[AXIS_STEP_CANDIDATES_MINUTES.length - 1];
  }, [mountMinWidthPx, range.rangeStartMs, range.rangeEndMs, isSmallScreen]);

  // Instancia o vis-timeline uma única vez — o resto dos efeitos abaixo só
  // atualiza janela/itens da instância existente (evita recriar o DOM/perder
  // os cards portalizados a cada re-render).
  useEffect(() => {
    if (!mountRef.current) return;

    const options: TimelineOptions = {
      min: range.rangeStartMs,
      max: range.rangeEndMs,
      start: range.rangeStartMs,
      end: range.rangeEndMs,
      zoomable: false,
      moveable: false,
      selectable: false,
      stack: true,
      showCurrentTime: isNowWithinRange,
      showMajorLabels: false,
      orientation: { axis: "top" },
      margin: { item: { horizontal: 8, vertical: ITEM_VERTICAL_MARGIN_PX }, axis: 24 },
      // Passo inicial da régua — recalculado/responsivo (ver axisStepMinutes
      // e o efeito abaixo que chama setOptions quando ele muda), em vez de
      // fixo, pra não sobrepor horários em ranges longos ou telas pequenas.
      timeAxis: { scale: "minute", step: axisStepMinutes },
      format: {
        minorLabels: { hour: "HH[h]", minute: "HH[h]mm" },
      },
      // O vis-timeline SEMPRE passa `element` = o próprio `.vis-item-content`
      // que ele criou pro item (criado uma vez, reaproveitado em todo
      // redraw) — nunca null. A gente não devolve conteúdo pra ele desenhar
      // (retornar o próprio `element` faz ele tentar `element.appendChild
      // (element)`, um HierarchyRequestError); em vez disso guarda essa
      // referência estável e portaliza o card nela por fora.
      template: (item: DataItem, element: HTMLElement) => {
        if (!element) return "";
        const id = String(item.id);
        element.dataset.sessionId = id;

        if (!elementsRef.current.has(id)) {
          elementsRef.current.set(id, element);
          // Animação de entrada escalonada (ver `chronologicalOrder` acima e
          // o keyframe `itemEnter` no .scss): só na PRIMEIRA vez que o
          // elemento desse item é criado — redraws seguintes (ex: o "nudge"
          // de reempilhamento abaixo) não devem reiniciar a animação.
          const order = chronologicalOrderRef.current.get(id) ?? 0;
          element.style.setProperty("--item-enter-delay", `${Math.min(order, 8) * 45}ms`);
          element.classList.add(styles.itemEnter);
          setRenderedItemIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
        }

        return "";
      },
    };

    const timeline = new Timeline(mountRef.current, itemsRef.current, options);
    timelineRef.current = timeline;

    // O vis-timeline sempre registra, no elemento raiz, os reconhecedores
    // Hammer.js padrão do preset (tap, press, pan, swipe, pinch, rotate) —
    // independente de moveable/zoomable/selectable, que só desligam o
    // HANDLER de cada gesto, nunca o reconhecedor em si. Enquanto um
    // reconhecedor de pan/swipe/pinch está ATIVO, o Hammer calcula um
    // touch-action PRÓPRIO a partir dele (não a partir do `touch-action` CSS
    // real do elemento — ver .module.scss) e usa ESSE valor pra decidir se
    // chama `preventDefault()` em cada arrasto, o que trava o scroll nativo
    // do `.outer` no touch. Como moveable, zoomable e selectable são sempre
    // false aqui, nenhum desses três gestos tem função nenhuma — desativando
    // os três de vez, a ação computada fica vazia e o Hammer não chama mais
    // preventDefault(). "tap" e "press" continuam ativos (é o que abre o
    // popover do card no toque).
    type HammerRecognizerLike = { set: (options: Record<string, unknown>) => void };
    type HammerManagerLike = { get: (name: string) => HammerRecognizerLike | null };
    const hammer = (timeline as unknown as { hammer?: HammerManagerLike }).hammer;
    hammer?.get("pan")?.set({ enable: false });
    hammer?.get("swipe")?.set({ enable: false });
    hammer?.get("pinch")?.set({ enable: false });

    // O ItemSet interno (dono dos cards) cria um SEGUNDO Hammer manager,
    // independente do de cima, num elemento diferente: `.vis-panel.vis-center`
    // (o painel com overflow que efetivamente contém os itens — não o
    // `.vis-timeline`/dom.root tratado acima). Esse manager sempre habilita
    // um reconhecedor "pan" com `direction: ALL` (serviria pra arrastar um
    // item selecionado — irrelevante aqui, selectable/editable são false) e
    // mantém o "swipe" padrão do preset (direction horizontal) ativo. Como
    // são instâncias Hammer distintas em elementos distintos, desligar só a
    // de cima não basta: esse painel calcula seu PRÓPRIO touch-action
    // ("none"/"pan-y") a partir desses dois reconhecedores e, sendo
    // ANCESTRAL do ponto tocado (o card), essa restrição prevalece sobre o
    // valor mais permissivo do `.vis-timeline" acima (touch-action efetivo =
    // interseção com TODOS os ancestrais, não só o mais próximo) — por isso
    // o swipe horizontal continuava travado mesmo com o hammer do root já
    // desabilitado.
    const itemSetHammer = (timeline as unknown as { itemSet?: { hammer?: HammerManagerLike } }).itemSet?.hammer;
    itemSetHammer?.get("pan")?.set({ enable: false });
    itemSetHammer?.get("swipe")?.set({ enable: false });

    // `dom.root` é o `.vis-timeline` de verdade, cuja altura o PRÓPRIO
    // vis-timeline recalcula e seta inline sempre que o empilhamento muda
    // (novos itens, remoção, reempilhamento pela altura real — ver o
    // "nudge" mais abaixo). Observar ESSE elemento (e não `.mount`, que é
    // quem a gente estiliza) evita um loop: `.mount` nunca é a fonte da
    // altura, só reflete o que o `.vis-timeline` reporta.
    const timelineRootEl = (timeline as unknown as { dom?: { root?: HTMLElement } }).dom?.root;
    const heightObserver = new ResizeObserver((entries) => {
      const height = entries[0]?.contentRect.height;
      if (height && height > 0) setMountHeightPx(height);
    });
    if (timelineRootEl) heightObserver.observe(timelineRootEl);

    return () => {
      heightObserver.disconnect();
      timeline.destroy();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Troca de dia (aba) — reancora a janela visível pro novo range, sem
  // animação (é uma troca de contexto, não um "avançar no tempo").
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    timeline.setOptions({ min: range.rangeStartMs, max: range.rangeEndMs });
    timeline.setWindow(range.rangeStartMs, range.rangeEndMs, { animation: false });
  }, [range.rangeStartMs, range.rangeEndMs]);

  // Detecta troca de dia de verdade (não dispara por causa do "Agora"
  // recalculando `range` a cada segundo pra um dia sem sessão — ver
  // buildSessionsTimelineRange — porque compara os VALORES, não a
  // identidade do objeto) e liga o loading. A partir daqui, até a conclusão
  // detectada no efeito de sync do DataSet mais abaixo, a UI mostra só o
  // `BaseLoader` por cima.
  useEffect(() => {
    if (prevRangeKeyRef.current === rangeKey) return;
    prevRangeKeyRef.current = rangeKey;
    isDayTransitioningRef.current = true;
    setIsDayTransitioning(true);
  }, [rangeKey]);

  // Passo da régua responsivo (ver axisStepMinutes) — muda tanto com o range
  // (troca de dia) quanto com a largura mínima do mount ou o breakpoint, sem
  // depender de recriar a instância do vis-timeline.
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    timeline.setOptions({ timeAxis: { scale: "minute", step: axisStepMinutes } });
  }, [axisStepMinutes]);

  // Liga/desliga a linha do "Agora" conforme ela entra/sai da janela do dia
  // selecionado (ver isNowWithinRange acima).
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    timeline.setOptions({ showCurrentTime: isNowWithinRange });
  }, [isNowWithinRange]);

  // Troca de dia também reseta o scroll horizontal do `.outer` pro início —
  // sem isso, ao trocar de aba a timeline mantém a posição de scroll do dia
  // anterior, que pode não fazer sentido pro novo range/quantidade de sessões.
  useScrollReset(outerRef, { dependencies: [range.rangeStartMs, range.rangeEndMs] });

  // Sincroniza o DataSet de itens com as sessões do dia selecionado — upsert
  // por id (preserva o elemento/portal de quem já existia) + remove quem
  // saiu (troca de dia/escopo). Isso acontece por baixo do loading (ver
  // `isDayTransitioning`) quando é uma troca de dia — o usuário não vê esse
  // redesenho intermediário.
  useEffect(() => {
    const dataset = itemsRef.current;
    const nextIds = new Set(groups.map((group) => group.occurrence.id));

    dataset.getIds().forEach((id) => {
      if (!nextIds.has(String(id))) {
        dataset.remove(id);
        elementsRef.current.delete(String(id));
      }
    });
    setRenderedItemIds((prev) => prev.filter((id) => nextIds.has(id)));

    dataset.update(
      groups.map(
        (group): DataItem => ({
          id: group.occurrence.id,
          start: group.occurrence.startsAt,
          end: group.occurrence.endsAt,
          type: "range",
          content: "",
        }),
      ),
    );
  }, [groups]);

  // Conclusão da troca de dia (ver `isDayTransitioning` acima): só desliga o
  // loading quando TODOS os grupos do dia novo já têm elemento renderizado
  // (ou não há nenhum). Os dois `requestAnimationFrame` encadeados dão um
  // respiro pro vis-timeline reempilhar com a altura real dos cards (ver o
  // ResizeObserver de "nudge" logo abaixo) antes de revelar — a timeline só
  // aparece quando já está pronta, nunca no meio do redesenho.
  useEffect(() => {
    if (!isDayTransitioningRef.current) return;
    const allRendered = groups.every((group) => elementsRef.current.has(group.occurrence.id));
    if (!allRendered) return;

    let cancelled = false;
    let secondFrameId = 0;
    const firstFrameId = requestAnimationFrame(() => {
      secondFrameId = requestAnimationFrame(() => {
        if (cancelled) return;
        isDayTransitioningRef.current = false;
        setIsDayTransitioning(false);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(firstFrameId);
      cancelAnimationFrame(secondFrameId);
    };
  }, [groups, renderedItemIds]);

  // O vis-timeline empilha (evita sobreposição de sessões concorrentes) na
  // hora que o item entra no DataSet — mas nesse momento o card ainda não
  // pintou de verdade (o portal React só comita DEPOIS, num commit
  // separado), então ele empilha com altura ~0 e os cards ficam sobrepostos
  // até algo forçar um reempilhamento. `stackDirty` (interno do vis-timeline)
  // só é marcado de novo quando um item recebe `setData` — por isso, ao
  // detectar que o conteúdo portalizado ganhou altura de verdade, a gente
  // republica o próprio item no DataSet (sem mudar nada, só id) só pra
  // disparar esse `setData`/reempilhamento com a altura real.
  useEffect(() => {
    if (renderedItemIds.length === 0) return;
    const dataset = itemsRef.current;
    const observer = new ResizeObserver((entries) => {
      const idsToNudge = entries
        .map((entry) => (entry.target as HTMLElement).dataset.sessionId)
        .filter((id): id is string => Boolean(id) && dataset.get(id!) != null);
      if (idsToNudge.length === 0) return;
      dataset.update(idsToNudge.map((id) => ({ id })));
    });
    renderedItemIds.forEach((id) => {
      const el = elementsRef.current.get(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [renderedItemIds]);

  // Deep-link (?sessionId=X): rola a timeline até o card assim que ele
  // existir no DOM — moveable:false então quem centraliza é o scroll nativo
  // do `.outer`, não a janela do vis-timeline. O popover/drawer em si quem
  // abre é o LiveSessionPreviewTrigger (via prop `isFocused`).
  const hasScrolledToFocusRef = useRef<string | null>(null);
  useEffect(() => {
    if (!focusSessionId || hasScrolledToFocusRef.current === focusSessionId) return;
    const el = elementsRef.current.get(focusSessionId);
    if (!el) return;
    hasScrolledToFocusRef.current = focusSessionId;
    el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [focusSessionId, renderedItemIds]);

  return (
    <div className={styles.outer} ref={outerRef}>
      <div
        className={styles.mount}
        ref={mountRef}
        style={{ minWidth: mountMinWidthPx, height: mountHeightPx }}
      />
      {renderedItemIds.map((id) => {
        const el = elementsRef.current.get(id);
        const group = groupsById.get(id);
        if (!el || !group) return null;
        return createPortal(
          <LiveSessionPreviewTrigger
            key={id}
            group={group}
            siblingGroups={groups.filter((g) => g.occurrence.id !== id)}
            isFocused={id === focusSessionId}
          />,
          el,
        );
      })}
      {/* Sempre montado (nunca condicional): entrar/sair só por classe (ver
          .scss) permite um fade suave nos dois sentidos — desmontar
          direto no `isDayTransitioning=false` faria o loading desaparecer
          num "pop" instantâneo, no MESMO instante em que a altura começa
          a animar pro tamanho novo. */}
      <div className={clsx(styles.loadingOverlay, isDayTransitioning && styles.loadingOverlayVisible)}>
        <BaseLoader color="#999" size={28} />
      </div>
    </div>
  );
};

export default LiveSessionsTimeline;
