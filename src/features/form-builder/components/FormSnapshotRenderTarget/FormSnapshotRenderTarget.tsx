import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { registerSnapshotRenderTarget } from "@/features/form-builder/helpers/snapshot/snapshotRenderTargetController";
import type { FormHeader, FormSection } from "@/features/form/types/form.types";
import styles from "./FormSnapshotRenderTarget.module.scss";

const noop = () => {};

// Teto de segurança pra espera de imagens (banner/avatar do header) antes da
// captura — nunca deve travar o fluxo de publish/autosave que dispara o
// snapshot; se alguma imagem não carregar a tempo, segue com o layout como
// está (melhor um snapshot com uma imagem faltando do que nenhum snapshot).
const IMAGE_LOAD_TIMEOUT_MS = 2500;

interface SnapshotData {
  header?: FormHeader;
  sections: FormSection[];
}

/**
 * Espera todas as `<img>` dentro do alvo terminarem de carregar (ou falhar).
 * Sem isso, o html2canvas clona o DOM com o layout AINDA COLAPSADO de
 * imagens que não terminaram de carregar (banner/avatar do header, comuns em
 * forms `type:"event"` — avatar do projeto) — a altura real do container só
 * se estabelece depois que a imagem carrega e o navegador reflow, mas os
 * dois `requestAnimationFrame` sozinhos não esperam por isso (podem passar
 * bem antes de uma imagem de rede terminar de baixar). Resultado: canvas
 * capturado mais baixo que o conteúdo real, cortado/esticado errado no
 * `cropToOutputAspectRatio` (captureFormSnapshot.helper.ts).
 */
function waitForImagesToLoad(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll("img"));
  if (images.length === 0) return Promise.resolve();

  const pending = images
    .filter((img) => !img.complete)
    .map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        }),
    );

  if (pending.length === 0) return Promise.resolve();

  const timeout = new Promise<void>((resolve) => {
    setTimeout(resolve, IMAGE_LOAD_TIMEOUT_MS);
  });

  return Promise.race([Promise.all(pending).then(() => {}), timeout]);
}

/**
 * Alvo real da captura de snapshot do form builder (ver
 * `captureFormSnapshot.helper.ts`). Fica sempre montado dentro de
 * `FormBuilderWorkspaceLayout`, mas SEM custo nenhum fora de uma captura:
 * não assina o store (nenhum `useFormBuilderStore(selector)`), só
 * renderiza a árvore pesada do `FormResponseRenderer` quando `data` é
 * populado imperativamente por `activateSnapshotRenderTarget`.
 *
 * Por que renderizar de novo em vez de reusar o canvas de edição: aqui é
 * sempre a versão limpa (read-only, sem drag handles/toolbox) e sempre
 * nasce do topo (é um container próprio, fora do fluxo, sem scroll) —
 * elimina os dois problemas do html2canvas direto no canvas: captura no
 * meio do scroll do usuário e ruído visual de estado de edição.
 */
const FormSnapshotRenderTarget = () => {
  const [data, setData] = useState<SnapshotData | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useFormBuilderTheme();

  useEffect(() => {
    return registerSnapshotRenderTarget(
      () =>
        new Promise((resolve) => {
          // Lê o estado ATUAL do form direto do store, sem esperar
          // nenhum save — inclui alterações locais ainda não persistidas.
          const state = useFormBuilderStore.getState();
          setData({
            header: state.formData?.header,
            sections: state.sections.sections,
          });

          // Dois rAF: o 1º garante que o commit do React já pintou a nova
          // árvore, o 2º dá uma folga extra pro layout assentar antes do
          // html2canvas ler o DOM. Depois disso, espera imagens (banner/
          // avatar do header) terminarem de carregar — ver `waitForImagesToLoad`.
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              const node = containerRef.current;
              if (!node) {
                resolve(null);
                return;
              }
              waitForImagesToLoad(node).then(() => resolve(node));
            });
          });
        }),
      () => setData(null),
    );
  }, []);

  if (!data) return null;

  return (
    <div
      ref={containerRef}
      className={clsx(styles.offscreenTarget, `theme-${theme.color}`)}
      data-form-snapshot-target
    >
      <FormResponseRenderer
        header={data.header}
        sections={data.sections}
        responses={{}}
        onSubmit={noop}
        onClear={noop}
        readOnly
        showProgressBar={false}
        themeColor={theme.color}
      />
    </div>
  );
};

export default FormSnapshotRenderTarget;
