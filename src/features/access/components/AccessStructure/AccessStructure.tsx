import { Outlet } from "react-router-dom";
import Page from "@/shared/components/layout/Page";
import styles from "./AccessStructure.module.scss";

/**
 * Layout base para páginas de controle de acesso
 */
const AccessStructure: React.FC = () => {
  return (
    <Page
      scrollable
      className={styles.root}
      contentClassName={styles.content}
      bodyClassName={styles.body}
    >
      <Outlet />
    </Page>
  );
};

export default AccessStructure;