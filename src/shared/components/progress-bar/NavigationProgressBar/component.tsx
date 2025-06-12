import { useNavigationProgressBar } from "./hooks/useNavigationProgressBar";
import styles from "./NavigationProgressBar.module.scss";

const NavigationProgressBar: React.FC = () => {
  const { progressRef } = useNavigationProgressBar();

  return <div ref={progressRef} className={styles.progressBar} />;
};

export default NavigationProgressBar;
