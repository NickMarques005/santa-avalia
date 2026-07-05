import HorizontalScrollSlider from "../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { UnderlineFilterGroupProps } from "./types";
import styles from "./UnderlineFilterGroup.module.scss";
import clsx from "clsx";

const UnderlineFilterGroup = <T extends string>({
  options,
  selected,
  onChange,
  showCount = false,
}: UnderlineFilterGroupProps<T>) => {
  return (
    <HorizontalScrollSlider>
      <div className={styles.filtersContainer}>
        {options.map((option) => {
          const isActive = selected === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={clsx(styles.filterButton, {
                [styles.active]: isActive,
              })}
            >
              {option.label}
              {showCount && option.count !== undefined && (
                <span className={styles.count}>{option.count}</span>
              )}
            </button>
          );
        })}
      </div>
    </HorizontalScrollSlider>
  );
};

export default UnderlineFilterGroup;
