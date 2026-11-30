import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./FormsIllustrationPlayground.module.scss";
import GoogleFormsSection from "@/features/main/pages/MainPage/components/GoogleFormsSection";
import { ILLUSTRATION_CONFIG } from "@/features/main/pages/MainPage/components/GoogleFormsSection/components/GoogleFormsIllustration/constants/illustrationConfig";
import { IllustrationConfig } from "@/features/main/pages/MainPage/components/GoogleFormsSection/components/GoogleFormsIllustration/types";

// Referência opcional: coloque a imagem aprovada em public/__dev para sobrepor (não versionar)
const REFERENCE_SRC = "/__dev/google-forms-final.png";

// Playground da ilustração do Google Forms (só em DEV): a composição aprovada fica
// por cima em opacidade ajustável e a config pode ser editada ao vivo.
// Query: ?overlay=0..1&paused=0|1&bare=1 (bare esconde os controles, para screenshots)
const FormsIllustrationPlayground = () => {
  const [params] = useSearchParams();
  const [overlay, setOverlay] = useState(Number(params.get("overlay") ?? 0));
  const [paused, setPaused] = useState(params.get("paused") !== "0");
  const [config, setConfig] = useState<IllustrationConfig>(ILLUSTRATION_CONFIG);
  const [draft, setDraft] = useState(() => JSON.stringify(ILLUSTRATION_CONFIG, null, 2));
  const [error, setError] = useState<string | null>(null);
  const isBare = params.get("bare") === "1";

  const applyDraft = () => {
    try {
      setConfig(JSON.parse(draft) as IllustrationConfig);
      setError(null);
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "JSON inválido");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <GoogleFormsSection illustrationConfig={config} paused={paused} />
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
            <input type="checkbox" checked={paused} onChange={(event) => setPaused(event.target.checked)} />
            Congelar no repouso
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

export default FormsIllustrationPlayground;
