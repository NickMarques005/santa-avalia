import { Outlet } from "react-router-dom";
import styles from "./DocumentationLayout.module.scss";
import DocSidebar from "../DocumentationSidebar/DocumentationNavSidebar";

const DocumentationLayout = () => {
  return (
    <div className={styles.layout}>
      <DocSidebar />
      <div className={styles.containerWrapper}>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DocumentationLayout;