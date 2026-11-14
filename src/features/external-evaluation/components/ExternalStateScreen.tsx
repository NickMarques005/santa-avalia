import React from "react";
import { LuCircleAlert, LuClock } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import ExternalPageHeader from "./ExternalPageHeader";
import styles from "../externalEvaluation.module.scss";
import type { ExternalStateView } from "../helpers/externalError.helper";
import type { ExternalContextView } from "../types/externalEvaluation.types";

export const ExternalLoading: React.FC<{ message: string }> = ({ message }) => (
  <div className={styles.shell}>
    <ExternalPageHeader />
    <div className={styles.state} role="status" aria-live="polite">
      <BaseLoader size={44} color="#e03030" />
      <p className={styles.stateText}>{message}</p>
    </div>
  </div>
);

const ExternalStateScreen: React.FC<{ view: ExternalStateView; context?: ExternalContextView; children?: React.ReactNode }> = ({
  view,
  context,
  children,
}) => (
  <div className={styles.shell}>
    <ExternalPageHeader context={context} />
    <div className={styles.state} role={view.tone === "error" ? "alert" : "status"}>
      <IconTile icon={view.tone === "info" ? LuClock : LuCircleAlert} size="lg" color={view.tone === "info" ? "#c2410c" : "#e03030"} />
      <h1 className={styles.stateTitle}>{view.title}</h1>
      <p className={styles.stateText}>{view.text}</p>
      {children}
    </div>
  </div>
);

export default ExternalStateScreen;
