import { BaseIcon } from '@/shared-components/icon/BaseIcon';
import styles from './mainPaginationControls.module.css';

type MainPaginationControlsProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const MainPaginationControls = ({ 
    currentPage, 
    totalPages, 
    onPageChange 
}: MainPaginationControlsProps) => {
    const handlePrev = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    const renderPageButtons = () => {
        const buttons = [];
        const startPage = Math.max(1, currentPage - 1);
        const endPage = Math.min(totalPages, startPage + 2);

        for (let i = startPage; i <= endPage; i++) {
            buttons.push(
                <button
                    key={i}
                    className={`${styles.pageButton} ${i === currentPage ? styles.active : ''}`}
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
            <button className={styles.navButton} onClick={handlePrev} disabled={currentPage === 1}>
                {
                    <BaseIcon name={"FaAngleLeft"} size={14} />
                }
            </button>
            {renderPageButtons()}
            <button className={styles.navButton} onClick={handleNext} disabled={currentPage === totalPages}>
                {
                    <BaseIcon name={"FaAngleRight"} size={14} />
                }
            </button>
        </div>
    );
};

export default MainPaginationControls;
