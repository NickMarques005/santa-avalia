import { BaseIcon } from '@/shared/components/icon/BaseIcon';
import { MainPaginationControlsProps } from './types';
import { usePaginationControls } from './hooks/usePaginationControls';

import styles from './MainPendingEventPaginationControls.module.scss';
import clsx from 'clsx';

const MainPendingEventPaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
}: MainPaginationControlsProps) => {
  const { handleNext, handlePrev } = usePaginationControls({
    currentPage,
    totalPages,
    onPageChange,
  });

  const renderPageButtons = () => {
    const buttons = [];
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, startPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          className={clsx(styles.pageButton, {
            [styles.active]: i === currentPage,
          })}
          onClick={() => onPageChange(i)}
        >
          {i}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className={styles.paginationContainer}>
      <button
        className={styles.navButton}
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        <BaseIcon name="FaAngleLeft" size={14} />
      </button>

      {renderPageButtons()}

      <button
        className={styles.navButton}
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <BaseIcon name="FaAngleRight" size={14} />
      </button>
    </div>
  );
};

export default MainPendingEventPaginationControls;
