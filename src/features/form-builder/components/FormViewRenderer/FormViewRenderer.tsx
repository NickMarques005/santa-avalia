import React from "react";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import type { Form, FormHeader, FormSection } from "@/features/form/types/form.types";
import styles from "./FormViewRenderer.module.scss";

const noop = () => {};

// Estrutura mínima pra renderizar — satisfeita tanto por `Form` (link de
// visualização) quanto por `FormTemplate` (visualização de template), que
// não tem `header` mas tem `sections`/`theme` no mesmo shape.
interface FormViewRendererForm {
  // Template só guarda as imagens do header (sem título/descrição).
  header?: Partial<FormHeader> | null;
  sections: FormSection[];
  theme?: Form["theme"];
}

interface FormViewRendererProps {
  form: FormViewRendererForm;
}

/**
 * Visualização somente-leitura da estrutura de um form — seções, perguntas
 * e configuração, sem preenchimento nem submissão possível em nenhuma
 * hipótese (ver `progress/rdns/RDN - prompt-single-form-view-link.md`).
 *
 * Reaproveita `FormResponseRenderer` no mesmo modo estático já usado por
 * `FormSnapshotRenderTarget` (sem `ResponseFormProviderGroup`, sem
 * autosave/scoring/navegação/store) — não `FormPreviewStructure`, que é o
 * fluxo interativo de preenchimento e permitiria enviar respostas através
 * do link, o que o RDN proíbe explicitamente.
 *
 * Só o conteúdo — ações e navegação ficam no header da página
 * (`FormViewHeader` em FormViewByTokenPage, `FormTemplateViewHeader` em
 * FormTemplateDetailsPage), não aqui. `.content` é flex:1/min-height:0/
 * overflow:auto de propósito — precisa de um ancestral flex-column com
 * altura resolvida (`height:100%`, não só `min-height`) pro scroll ficar
 * só no conteúdo e o header sticky acima ficar parado; ver o wrapper de
 * cada página que usa este componente.
 */
const FormViewRenderer: React.FC<FormViewRendererProps> = ({ form }) => {
  return (
    <div className={styles.content}>
      <FormResponseRenderer
        header={(form.header ?? undefined) as FormHeader | undefined}
        sections={form.sections}
        responses={{}}
        onSubmit={noop}
        onClear={noop}
        readOnly
        showProgressBar={false}
        themeColor={form.theme?.color}
      />
    </div>
  );
};

export default FormViewRenderer;
