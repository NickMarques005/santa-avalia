import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import styles from "./FaqFilter.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseChip from "@/shared/components/controls/toggle/chip/BaseChip";

interface Category {
  id: string;
  label: string;
}

interface FaqFilterProps {
  categories: Category[];
  active: string;
  onChange: (id: string) => void;
}

const FaqFilter = ({ categories, active, onChange }: FaqFilterProps) => {
  const { isTabletDown } = useResponsive();

  return (
    <nav className={styles.nav} aria-label="Filtrar por categoria">
      <div className={styles.filterContainer}>
        <span className={styles.label}>Categorias</span>
        {isTabletDown ? (
          <HorizontalScrollSlider buttonVariant="ghost">
            <div className={styles.chipRow}>
              {categories.map((cat) => (
                <BaseChip
                  key={cat.id}
                  label={cat.label}
                  variant="outlined"
                  size="sm"
                  isActive={active === cat.id}
                  onClick={() => onChange(cat.id)}
                />
              ))}
            </div>
          </HorizontalScrollSlider>
        ) : (
          <ul className={styles.list}>
            {categories.map((cat) => (
              <li key={cat.id}>
                <BaseChip
                  label={cat.label}
                  variant="default"
                  size="sm"
                  isActive={active === cat.id}
                  onClick={() => onChange(cat.id)}
                  className={styles.chip}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default FaqFilter;
