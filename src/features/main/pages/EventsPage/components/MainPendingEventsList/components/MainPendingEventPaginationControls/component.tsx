import { MainPaginationControlsProps } from './types';
import { usePaginationControls } from './hooks/usePaginationControls';
import styles from './MainPendingEventPaginationControls.module.scss';
import clsx from 'clsx';
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
const MainPendingEventPaginationControls = ({
  currentPage,
  totalPages,
  onPageChange
}: MainPaginationControlsProps) => {
  const {
    handleNext,
    handlePrev
  } = usePaginationControls({
    currentPage,
    totalPages,
    onPageChange
  });
  const renderPageButtons = () => {
    const buttons = [];
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, startPage + 2);
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(<button key={i} className={clsx(styles.pageButton, {
        [styles.active]: i === currentPage
      })} onClick={() => onPageChange(i)}>
          {i}
        </button>);
    }
    return buttons;
  };
  return <div className={styles.paginationContainer}>
      <button className={styles.navButton} onClick={handlePrev} disabled={currentPage === 1}>
        <FaAngleLeft size={14} color="currentColor" />
      </button>

      {renderPageButtons()}

      <button className={styles.navButton} onClick={handleNext} disabled={currentPage === totalPages}>
        <FaAngleRight size={14} color="currentColor" />
      </button>
    </div>;
};
export default MainPendingEventPaginationControls;