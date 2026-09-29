import React from "react";
import { TbInfoCircle } from "react-icons/tb";
import DashboardSectionHeader from "@/shared/components/layout/dashboard/DashboardSectionHeader";
import styles from "./LiveSessionsInfoFooter.module.scss";

interface LiveSessionsInfoFooterProps {
  // Quantidade de vínculos form×projeto sem sessão designada (sessionMode
  // "free") — essa timeline é só sobre sessões reais/agendadas, então esses
  // vínculos não aparecem nela; a nota linka pra aba Avaliações, que é onde
  // eles são exibidos (ver CurrentEventLiveEvaluationsPage).
  unassignedCount?: number;
  onViewUnassigned?: () => void;
}

// Nota fixa de contexto sobre o modelo de sessões — ajuda quem não
// participou da configuração do evento a entender por que projetos "somem"
// de uma sessão pra outra (é o vínculo form×projeto que é designado, não o
// projeto inteiro, ver event.live.evaluation.types.ts).
const LiveSessionsInfoFooter: React.FC<LiveSessionsInfoFooterProps> = ({
  unassignedCount = 0,
  onViewUnassigned,
}) => (
  <div className={styles.wrapper}>
    <DashboardSectionHeader
      title="Sobre as sessões"
      iconSlot={
        <span className={styles.icon} aria-hidden="true">
          <TbInfoCircle size={18} />
        </span>
      }
    />
    <p className={styles.text}>
      Cada sessão é composta por um conjunto de projetos que serão avaliados por um grupo de avaliadores.
      Acompanhe o andamento em tempo real e fique atento às mudanças de status.
    </p>

    {unassignedCount > 0 && (
      <p className={styles.text}>
        {unassignedCount === 1
          ? "1 avaliação não exige sessão"
          : `${unassignedCount} avaliações não exigem sessão`}{" "}
        — disponíveis durante todo o evento.{" "}
        {onViewUnassigned && (
          <button type="button" className={styles.link} onClick={onViewUnassigned}>
            Ver na aba Avaliações
          </button>
        )}
      </p>
    )}
  </div>
);

export default LiveSessionsInfoFooter;
