import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { registerSnapshotRenderTarget } from "@/features/form-builder/helpers/snapshot/snapshotRenderTargetController";
import type { FormHeader, FormSection } from "@/features/form/types/form.types";
import type { FormThemeColor } from "@/features/form/types/form-theme.types";
import styles from "./FormSnapshotRenderTarget.module.scss";

const noop = () => {};

// Teto de segurança pra espera de imagens (banner/avatar do header) antes da
// captura — nunca deve travar o fluxo de publish/autosave que dispara o
// snapshot; se alguma imagem não carregar a tempo, o alvo é marcado com
// `data-images-incomplete` e a captura só vale se o form ainda não tem imagem.
const IMAGE_LOAD_TIMEOUT_MS = 2500;

interface SnapshotData {
  header?: FormHeader;
  sections: FormSection[];
  themeColor: FormThemeColor;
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
function waitForImagesToLoad(container: HTMLElement): Promise<boolean> {
  const images = Array.from(container.querySelectorAll("img"));
  const loaded = () => images.every((img) => img.complete && img.naturalWidth > 0);

  const pending = images
    .filter((img) => !img.complete)
    .map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        }),
    );

  if (pending.length === 0) return Promise.resolve(loaded());

  const timeout = new Promise<void>((resolve) => {
    setTimeout(resolve, IMAGE_LOAD_TIMEOUT_MS);
  });

  return Promise.race([Promise.all(pending), timeout]).then(loaded);
}

/**
 * Alvo real da captura de snapshot do form builder (ver
 * `captureFormSnapshot.helper.ts`). Fica montado no `RootLayout` (não no
 * builder) pra captura seguir funcionando depois que o usuário sai do
 * builder (checkpoint "leave", timers pendentes). SEM custo nenhum fora de uma captura:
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
            themeColor: state.theme.color ?? "blue",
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
              // Marca quando alguma imagem falhou/não carregou a tempo — quem captura decide (ver captureNow).
              waitForImagesToLoad(node).then((ok) => {
                node.toggleAttribute("data-images-incomplete", !ok);
                resolve(node);
              });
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
      className={clsx(styles.offscreenTarget, `theme-${data.themeColor}`)}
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
        themeColor={data.themeColor}
      />
    </div>
  );
};

export default FormSnapshotRenderTarget;
