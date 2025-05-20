import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";

const NoNoticesFound = () => {
    return (
        <div className={styles.noNoticesContainer}>
            <div className={styles.iconBox}>
                <BaseIcon name={"FaBellSlash"} size={45} color={"#FFFFFF"} />
            </div>

            <p className={styles.noNoticesText}>Nenhum aviso importante disponível no momento.</p>
        </div>
    );
};

export default NoNoticesFound;