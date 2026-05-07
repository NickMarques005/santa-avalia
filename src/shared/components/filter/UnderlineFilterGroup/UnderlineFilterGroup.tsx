import HorizontalScrollSlider from "../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { UnderlineFilterGroupProps } from "./types";
import styles from "./UnderlineFilterGroup.module.scss";
import clsx from "clsx";

const UnderlineFilterGroup = <T extends string>({
  options,
  selected,
  onChange,
}: UnderlineFilterGroupProps<T>) => {
  return (
    <HorizontalScrollSlider>
    <div className={styles.filtersContainer}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={clsx(styles.filterButton, {
            [styles.active]: selected === option.value,
          })}
        >
          {option.label}
        </button>
      ))}
    </div>
    </HorizontalScrollSlider>
  );
};

export default UnderlineFilterGroup;
