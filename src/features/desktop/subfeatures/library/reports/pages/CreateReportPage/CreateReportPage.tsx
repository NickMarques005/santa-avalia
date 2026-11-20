import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuCalendarX } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import { presetFromTemplate } from "@/features/reports/helpers/reportPreset.helpers";
import { useGetReportTemplateById } from "@/features/templates/services/report/reportTemplateApi";
import { REPORT_TEMPLATE_QUERY_PARAM } from "@/features/templates/hooks/useReportTemplateActions";
import CreateReportHero from "./components/CreateReportHero/CreateReportHero";
import CreateReportTemplateBanner from "./components/CreateReportTemplateBanner/CreateReportTemplateBanner";
import CreateReportOriginPicker from "./components/CreateReportOriginPicker/CreateReportOriginPicker";
import CreateReportWorkspace from "./components/CreateReportWorkspace/CreateReportWorkspace";
import { useFinishedEvents } from "@/features/reports/hooks/useFinishedEvents";
import { useFinishedPresentations } from "@/features/reports/hooks/useFinishedPresentations";
import { eventOriginRow, presentationOriginRow, type ReportOriginRowItem } from "./helpers/reportOriginRow.helpers";
import { useSelectedReportOrigin } from "./hooks/useSelectedReportOrigin";
import styles from "./CreateReportPage.module.scss";

const CreateReportPage: React.FC = () => {
  const finishedEvents = useFinishedEvents();
  const finishedPresentations = useFinishedPresentations();
  const [selected, setSelected] = useState<ReportOriginRowItem | null>(null);
  const sources = useMemo(
    () => ({
      event: { items: finishedEvents.events.map(eventOriginRow), isLoading: finishedEvents.isLoading, isError: finishedEvents.isError },
      presentation: {
        items: finishedPresentations.presentations.map(presentationOriginRow),
        isLoading: finishedPresentations.isLoading,
        isError: finishedPresentations.isError,
      },
    }),
    [finishedEvents, finishedPresentations],
  );
  // Cada modelo aplicado remonta o workspace com o preset novo (o estado do
  // formulário só lê os `initial*` na montagem).
  const [preset, setPreset] = useState<{ template?: ReportPreset; version: number }>({ version: 0 });

  // "Usar este modelo" da biblioteca de templates chega aqui por `?modelo=<id>`: aplica uma vez, quando carregar.
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get(REPORT_TEMPLATE_QUERY_PARAM) ?? undefined;
  const templateQuery = useGetReportTemplateById(templateId);
  const appliedTemplateId = useRef<string | null>(null);
  useEffect(() => {
    const template = templateQuery.data;
    if (!template || appliedTemplateId.current === template.id) return;
    appliedTemplateId.current = template.id;
    setPreset((current) => ({ template: presetFromTemplate(template), version: current.version + 1 }));
  }, [templateQuery.data]);

  const selectedOrigin = useSelectedReportOrigin(selected, finishedPresentations.presentations);

  const reset = () => {
    setSelected(null);
    setPreset((current) => ({ version: current.version + 1 }));
  };

  const renderBody = () => {
    if (!selected) {
      return (
        <div className={styles.picker}>
          <CreateReportOriginPicker
            key={preset.template?.context ?? "event"}
            sources={sources}
            initialContext={preset.template?.context}
            onSelect={setSelected}
          />
        </div>
      );
    }

    if (selectedOrigin.isError) {
      return (
        <EmptyStateFallback
          icon={<LuCalendarX />}
          title="Não foi possível abrir esta origem."
          description="Verifique sua conexão ou escolha outra."
          size="small"
          variant="minimal"
          cta={
            <Button scheme="primary" variant="outline" onClick={reset}>
              Escolher outra origem
            </Button>
          }
        />
      );
    }

    if (!selectedOrigin.origin) {
      return (
        <div className={styles.loading} role="status" aria-live="polite">
          <BaseLoader size={36} color="#999" />
        </div>
      );
    }

    return (
      <CreateReportWorkspace
        key={`${selected.context}-${selected.id}-${preset.version}`}
        originRow={selected}
        origin={selectedOrigin.origin}
        preset={preset.template}
        onChangeOrigin={reset}
        onApplyTemplate={(template) =>
          setPreset((current) => ({ template, version: current.version + 1 }))
        }
      />
    );
  };

  return (
    <div className={styles.page}>
      <CreateReportHero />
      {preset.template && <CreateReportTemplateBanner preset={preset.template} />}
      {renderBody()}
    </div>
  );
};

export default CreateReportPage;
