import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuImageOff, LuImagePlus } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { uploadImage } from "@/resources/cloudinary/storage/image/uploadImage";
import { DEFAULT_REPORT_LOGO } from "@/features/reports/constants/reportBrand.constants";
import type { ReportLogoMode, ReportLogoValue } from "@/features/reports/helpers/reportLogo.helpers";
import styles from "./ReportLogoField.module.scss";

// O servidor só embute PNG e JPEG (até 2 MB) nos arquivos.
const ACCEPTED_TYPES = ["image/png", "image/jpeg"];
const MAX_LOGO_BYTES = 2 * 1024 * 1024;

interface ReportLogoFieldProps {
  value: ReportLogoValue;
  onChange: (value: ReportLogoValue) => void;
  // Rótulo de "herdar" — quem herda é o evento (na geração) ou a Santa Avalia (no evento).
  inheritLabel: string;
  // Logo que vale ao herdar; ausente = a padrão da Santa Avalia.
  inheritUrl?: string | null;
  // O que se herda é "sem logo" (o evento desligou a logo).
  inheritIsNone?: boolean;
  disabled?: boolean;
}

// Uma escolha de logo: herdar, imagem própria (upload para o storage do app) ou sem logo. Mesmo controle no
// padrão do evento, no painel de geração, no template e no agendamento.
const ReportLogoField: React.FC<ReportLogoFieldProps> = ({ value, onChange, inheritLabel, inheritUrl, inheritIsNone, disabled }) => {
  const { error } = useRequestToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<ReportLogoMode>(value.mode);
  const [uploading, setUploading] = useState(false);
  // Última imagem enviada: voltar de "Sem logo" para "Própria" não obriga a enviar de novo.
  const lastUpload = useRef<ReportLogoValue | null>(value.mode === "custom" ? value : null);

  // O pai mudou o valor por fora (ex.: "Restaurar padrão").
  const valueKey = `${value.mode}|${value.imageId ?? ""}`;
  const [seenKey, setSeenKey] = useState(valueKey);
  if (seenKey !== valueKey) {
    setSeenKey(valueKey);
    setMode(value.mode);
    if (value.mode === "custom") lastUpload.current = value;
  }

  const pickMode = (next: ReportLogoMode) => {
    setMode(next);
    if (next === "custom") {
      if (lastUpload.current) onChange(lastUpload.current);
      return;
    }
    onChange({ mode: next });
  };

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) return void error("Use uma imagem PNG ou JPG.");
    if (file.size > MAX_LOGO_BYTES) return void error("A logo pode ter no máximo 2 MB.");

    setUploading(true);
    try {
      const { url, imageId } = await uploadImage(file, "report-logo");
      const next: ReportLogoValue = { mode: "custom", imageId, url };
      lastUpload.current = next;
      onChange(next);
    } catch (err) {
      console.error("[ReportLogoField] upload falhou:", err);
      error("Não foi possível enviar a logo. Tente novamente.");
    } finally {
      setUploading(false);
    }
  };

  const customUrl = mode === "custom" ? (value.url ?? lastUpload.current?.url) : null;
  const options: { mode: ReportLogoMode; label: string }[] = [
    { mode: "inherit", label: inheritLabel },
    { mode: "custom", label: "Própria" },
    { mode: "none", label: "Sem logo" },
  ];

  return (
    <div className={styles.field}>
      <div className={styles.modes} role="radiogroup" aria-label="Logo do relatório">
        {options.map((option) => (
          <button
            key={option.mode}
            type="button"
            role="radio"
            aria-checked={mode === option.mode}
            className={clsx(styles.mode, mode === option.mode && styles.active)}
            disabled={disabled}
            onClick={() => pickMode(option.mode)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className={styles.body}>
        <span className={styles.box} aria-hidden="true">
          {mode === "none" || (mode === "inherit" && inheritIsNone) ? (
            <LuImageOff size={20} />
          ) : mode === "custom" ? (
            customUrl ? <img src={customUrl} alt="" /> : <LuImagePlus size={20} />
          ) : (
            <img src={inheritUrl || DEFAULT_REPORT_LOGO} alt="" />
          )}
        </span>

        <div className={styles.text}>
          {mode === "none" && <span className={styles.hint}>O relatório sai sem logo no cabeçalho.</span>}
          {mode === "inherit" && (
            <span className={styles.hint}>{inheritIsNone ? "O padrão do evento é sair sem logo." : `Valendo: ${inheritLabel.toLowerCase()}.`}</span>
          )}
          {mode === "custom" && (
            <>
              <input ref={inputRef} type="file" accept={ACCEPTED_TYPES.join(",")} className={styles.file} onChange={handleFile} />
              <Button
                scheme="neutral"
                variant="outline"
                size="xs"
                leftIcon={LuImagePlus}
                loading={uploading}
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
              >
                {customUrl ? "Trocar imagem" : "Enviar imagem"}
              </Button>
              <span className={styles.hint}>PNG ou JPG, até 2 MB.</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportLogoField;
