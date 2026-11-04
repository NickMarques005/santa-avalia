import React from "react";
import { LuTriangleAlert } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./ReportsAttentionBanner.module.scss";

interface ReportsAttentionBannerProps {
  failed: number;
  stuck: number;
  onSeeFailed: () => void;
  onSeeInProgress: () => void;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// Faixa sob o cabeçalho: só aparece quando há falha ou relatório sem andamento. O botão aplica o filtro certo.
const ReportsAttentionBanner: React.FC<ReportsAttentionBannerProps> = ({ failed, stuck, onSeeFailed, onSeeInProgress }) => {
  const total = failed + stuck;
  if (total === 0) return null;

  const parts = [
    failed > 0 ? `${plural(failed, "falhou", "falharam")}` : null,
    stuck > 0 ? `${plural(stuck, "está", "estão")} sem andamento há mais de 15 min` : null,
  ].filter(Boolean);

  return (
    <div className={styles.banner} role="status">
      <LuTriangleAlert size={18} className={styles.icon} />
      <p className={styles.text}>
        <strong>{plural(total, "relatório precisa", "relatórios precisam")} de atenção:</strong> {parts.join(" e ")}
      </p>
      <Button variant="outline" scheme="warning" size="sm" onClick={failed > 0 ? onSeeFailed : onSeeInProgress}>
        {failed > 0 ? "Ver falhas" : "Ver em andamento"}
      </Button>
    </div>
  );
};

export default ReportsAttentionBanner;
