import { MainHeaderVariant } from "@/shared/types/components/header.types";
import styles from "./RouteBadge.module.scss";
import { RiBookOpenLine, RiQuestionLine } from "react-icons/ri";
interface RouteBadgeProps {
  variant: Exclude<MainHeaderVariant, "default">;
}
const CONFIG = {
  doc: {
    icon: RiBookOpenLine,
    label: "Documentação"
  },
  help: {
    icon: RiQuestionLine,
    label: "Ajuda"
  }
} as const;
const RouteBadge = ({
  variant
}: RouteBadgeProps) => {
  const {
    icon: Icon,
    label
  } = CONFIG[variant];
  return <div className={styles.badge}>
      <span className={styles.iconWrap}>
        {Icon && <Icon size={14} color="currentColor" />}
      </span>
      <span className={styles.label}>{label}</span>
    </div>;
};
export default RouteBadge;