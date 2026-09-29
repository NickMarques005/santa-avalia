import React from "react";
import styles from "./PostEventBanner.module.scss";
import images from "@/shared/utils/ui/images/images";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatEffectiveDateRangeParts } from "@/shared/utils/date/formatDate";
import { LuCheck, LuCalendarDays, LuArrowRight, LuPartyPopper } from "react-icons/lu";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventBannerProps {
  event: EventLiveData;
  durationLabel: string | null;
}

const PostEventBanner: React.FC<PostEventBannerProps> = ({ event, durationLabel }) => {
  const rangeParts = formatEffectiveDateRangeParts(event.effectiveStartAt, event.effectiveEndAt);

  return (
    <div className={styles.card}>
      <div className={styles.leftContent}>
        {/* Placeholder de images.ts a pedido do usuário — troca por uma
            ilustração dedicada do pós-evento depois. */}
        <img
          className={styles.mascot}
          src={images.main_images.illustration.public_events_seahorse_illustration}
          alt=""
        />

        <div className={styles.textColumn}>
          <div className={styles.badgeRow}>
            <LuCheck size={13} className={styles.badgeIcon} />
            <TextBadge text="Evento encerrado" className={styles.statusBadge} />
          </div>

          <h1 className={styles.title}>{event.name}</h1>
          <p className={styles.subtitle}>
            O evento chegou ao fim. Obrigado a todos que participaram e contribuíram para o sucesso desta edição.
          </p>

          {(rangeParts || durationLabel) && (
            <div className={styles.dateRow}>
              <LuCalendarDays size={15} />
              {rangeParts &&
                (rangeParts.sameDay ? (
                  <span>{rangeParts.start}</span>
                ) : (
                  <>
                    <span>{rangeParts.start}</span>
                    <LuArrowRight size={13} aria-hidden="true" />
                    <span>{rangeParts.end}</span>
                  </>
                ))}
              {durationLabel && <span className={styles.durationChip}>{durationLabel} de evento</span>}
            </div>
          )}

          <div className={styles.congratsBox}>
            <LuPartyPopper size={32} className={styles.congratsIcon} aria-hidden="true" />
            <div>
              <strong>Parabéns! O evento foi concluído com sucesso!</strong>
              <p>Confira os resultados finais e gere os relatórios abaixo.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reservado pra uma imagem de background (ilustração + a frase que
          saiu daqui) — ainda vazio de propósito, ver conversa sobre o
          redesign do banner de pós-evento. */}
      <div className={styles.decorPanel} aria-hidden="true" />
    </div>
  );
};

export default PostEventBanner;
