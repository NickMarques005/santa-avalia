import styles from "./styles.module.css";

const ImportantNoticesHeader = () => {
    return (
        <div className={styles.importantHeader}>
            <div className={styles.infoContainer}>
                <h2 className={styles.title}>Avisos Importantes</h2>
                <div className={styles.infoDescription}>
                    <span className={styles.descriptionText}>
                        Veja comunicados relevantes sobre eventos, solicitações, formulários e muito mais.
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ImportantNoticesHeader;
