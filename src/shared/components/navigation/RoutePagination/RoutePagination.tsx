import { useNavigate } from "react-router-dom";
import styles from "./RoutePagination.module.scss";
import { PageNavigationItem } from "@/shared/types/navigation/page.navigation.types";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export interface RoutePaginationProps {
  prev?: PageNavigationItem;
  next?: PageNavigationItem;
  className?: string;
}

const RoutePagination = ({ prev, next, className }: RoutePaginationProps) => {
  const navigate = useNavigate();
  if (!prev && !next) return null;
  return (
    <nav
      className={`${styles.nav} ${className ?? ""}`}
      aria-label="Navegação entre páginas"
    >
      <div className={styles.side}>
        {prev && (
          <button
            className={`${styles.card} ${styles.cardPrev}`}
            onClick={() => navigate(prev.path)}
            aria-label={`Página anterior: ${prev.label}`}
          >
            <span className={styles.iconWrapper}>
              <LuChevronLeft color={"currentColor"} />
            </span>
            <span className={styles.textGroup}>
              <span className={styles.direction}>Voltar</span>
              <span className={styles.label}>{prev.label}</span>
            </span>
          </button>
        )}
      </div>

      <div className={`${styles.side} ${styles.sideRight}`}>
        {next && (
          <button
            className={`${styles.card} ${styles.cardNext}`}
            onClick={() => navigate(next.path)}
            aria-label={`Próxima página: ${next.label}`}
          >
            <span className={styles.textGroup}>
              <span className={styles.direction}>Próximo</span>
              <span className={styles.label}>{next.label}</span>
            </span>
            <span className={styles.iconWrapper}>
              <LuChevronRight color={"currentColor"} />
            </span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default RoutePagination;
