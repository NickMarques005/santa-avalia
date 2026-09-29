import React from "react";
import clsx from "clsx";
import { LuPlus } from "react-icons/lu";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { getDragPreviewIcon } from "./types";
import styles from "./RemoteDragStackOverlay.module.scss";

const MAX_VISIBLE_CARDS = 3;
const AVATAR_SIZE = 20;

/**
 * Indicador de "outro usuário está arrastando isto agora" — feature nova da
 * Fase 3 (não fazia parte do RDN original), decidida na sessão de
 * planejamento em `progress/PLANO-fase3-form-builder.md`. Nunca é um
 * cursor persistente: só existe enquanto `useFormBuilderYjs().remoteDragging`
 * tiver entradas, publicado/limpo por `BuilderDndProvider` durante um drag
 * ativo (canvas ou toolbox).
 *
 * Montado DENTRO do container de scroll do canvas (`BuilderCanvas`, o
 * mesmo elemento com `canvasRef` que o publisher usa — ver
 * `builderDragCoords.helpers.ts`), como filho posicionado `absolute` dele
 * — nunca `fixed`/portal solto na página. `dragging.pointer` já é relativo
 * ao conteúdo do canvas (inclui scrollTop, `toCanvasRelativeCoords`), ou
 * seja, é EXATAMENTE o mesmo sistema de coordenadas que os cards reais
 * (top/left em px a partir do canto superior esquerdo do canvas) — dá pra
 * usar direto como `top`/`left`, sem reconverter pra coordenada de tela.
 * Isso também é o que mantém o indicador PRESO ao canvas: por estar dentro
 * dele (não um portal fixed cobrindo a viewport inteira), o `overflow-y:
 * auto` do canvas naturalmente recorta o indicador nas bordas do canvas,
 * então ele nunca aparece por cima do header/toolbar/toolbox — só dentro
 * da área de conteúdo, como esperado (cada cliente reprojeta com seu
 * próprio scroll, então a posição aparece na mesma altura de CONTEÚDO
 * mesmo com scroll divergente entre quem arrasta e quem observa — não é
 * pixel-perfect ao mouse real do outro usuário).
 *
 * Visual: um cursor de verdade (seta SVG com o avatar do ator encostado
 * nela, cor da borda = cor de presença) em vez de só um retângulo com o
 * nome escrito — o nome de quem arrasta não é mostrado (só o avatar já
 * identifica). O stack de cards arrastados fica no canto inferior direito
 * do cursor.
 */
const RemoteDragStackOverlay: React.FC = () => {
  const { remoteDragging } = useFormBuilderYjs();

  const activeDrags = remoteDragging.filter((state) => !!state.dragging);
  if (activeDrags.length === 0) return null;

  return (
    <>
      {activeDrags.map((state) => {
        const dragging = state.dragging!;
        const color = state.color || getPresenceAvatarColor(state.actor.id);
        const visible = dragging.items.slice(0, MAX_VISIBLE_CARDS);
        const overflow = dragging.items.length - visible.length;

        return (
          <div
            key={state.actor.id}
            className={styles.wrap}
            style={{
              left: dragging.pointer.x,
              top: dragging.pointer.y,
              // @ts-expect-error custom property lido pelo scss
              "--presence-color": color,
            }}
          >
            <div className={styles.pointerGroup}>
              <svg
                className={styles.pointerIcon}
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M5.5 3.3 5.5 20.2 10.2 15.9 13.1 21.7 16.2 20.2 13.3 14.5 19.2 14.5Z"
                  fill="#ffffff"
                  stroke="var(--presence-color)"
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
              <div className={styles.avatarBadge}>
                <ProfileAvatar
                  avatarImage={state.actor.avatar}
                  size={AVATAR_SIZE}
                  backgroundColor={color}
                  boxShadow="0 0 0 2px #ffffff"
                />
              </div>
            </div>

            <div className={styles.stack}>
              {visible.map((item, index) => {
                const Icon = getDragPreviewIcon(item);
                return (
                  <div
                    key={item.id}
                    className={styles.card}
                    style={{
                      zIndex: visible.length - index,
                      transform: `translate(${index * 6}px, ${index * 6}px)`,
                    }}
                  >
                    <span className={styles.iconWrap}>
                      <Icon size={14} />
                    </span>
                    <span className={styles.cardLabel}>{item.label}</span>
                  </div>
                );
              })}
              {overflow > 0 && (
                <div
                  className={clsx(styles.card, styles.overflowCard)}
                  style={{
                    zIndex: 0,
                    transform: `translate(${visible.length * 6}px, ${visible.length * 6}px)`,
                  }}
                >
                  <span className={styles.iconWrap}>
                    <LuPlus size={13} />
                  </span>
                  <span className={styles.cardLabel}>+{overflow}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default RemoteDragStackOverlay;
