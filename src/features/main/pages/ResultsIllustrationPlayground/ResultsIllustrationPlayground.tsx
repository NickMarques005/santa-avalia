import { useState } from "react";
import { useSearchParams } from "react-router-dom";
// Mesmo layout do playground do Google Forms (os dois só existem em DEV)
import styles from "../FormsIllustrationPlayground/FormsIllustrationPlayground.module.scss";
import ResultsSection from "@/features/main/pages/MainPage/components/ResultsSection";
import { STAGE_CONFIG } from "@/features/main/pages/MainPage/components/ResultsSection/constants/stageConfig";
import { ArtifactId, StageConfig } from "@/features/main/pages/MainPage/components/ResultsSection/types";

// Referência opcional: coloque a imagem aprovada em public/__dev para sobrepor (não versionar)
const REFERENCE_SRC = "/__dev/results-final.png";
const STATES: ArtifactId[] = ["result", "public", "reports"];

// Playground da ilustração "Do último voto ao relatório" (só em DEV): a
// composição aprovada por cima em opacidade ajustável e a config editável.
// Query: ?overlay=0..1&active=result|public|reports&bare=1
const ResultsIllustrationPlayground = () => {
  const [params] = useSearchParams();
  const [overlay, setOverlay] = useState(Number(params.get("overlay") ?? 0));
  const [active, setActive] = useState<ArtifactId | undefined>(
    (params.get("active") as ArtifactId | null) ?? undefined,
  );
  const [config, setConfig] = useState<StageConfig>(STAGE_CONFIG);
  const [draft, setDraft] = useState(() => JSON.stringify(STAGE_CONFIG, null, 2));
  const [error, setError] = useState<string | null>(null);
  const isBare = params.get("bare") === "1";

  const applyDraft = () => {
    try {
      setConfig(JSON.parse(draft) as StageConfig);
      setError(null);
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "JSON inválido");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.frame} style={{ minHeight: "calc(100vw * 819 / 1456)" }}>
        <ResultsSection stageConfig={config} forcedActive={active} />
        {overlay > 0 && (
          <img className={styles.reference} src={REFERENCE_SRC} alt="" style={{ opacity: overlay }} />
        )}
      </div>

      {!isBare && (
        <aside className={styles.controls}>
          <label className={styles.row}>
            Referência {overlay.toFixed(2)}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={overlay}
              onChange={(event) => setOverlay(Number(event.target.value))}
            />
          </label>
          <label className={styles.row}>
            Estado
            <select
              value={active ?? ""}
              onChange={(event) => setActive((event.target.value || undefined) as ArtifactId | undefined)}
            >
              <option value="">livre (hover)</option>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </label>
          <textarea className={styles.editor} value={draft} onChange={(event) => setDraft(event.target.value)} />
          {error && <span className={styles.error}>{error}</span>}
          <button type="button" className={styles.button} onClick={applyDraft}>
            Aplicar config
          </button>
        </aside>
      )}
    </div>
  );
};

export default ResultsIllustrationPlayground;
