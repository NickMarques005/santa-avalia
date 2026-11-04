import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuCalendarX } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import { presetFromTemplate } from "@/features/reports/helpers/reportPreset.helpers";
import { useGetReportTemplateById } from "@/features/templates/services/report/reportTemplateApi";
import { REPORT_TEMPLATE_QUERY_PARAM } from "@/features/templates/hooks/useReportTemplateActions";
import { useGetEventById } from "@/features/events/services/useGetMyEventById.api";
import CreateReportHero from "./components/CreateReportHero/CreateReportHero";
import CreateReportTemplateBanner from "./components/CreateReportTemplateBanner/CreateReportTemplateBanner";
import CreateReportEventPicker from "./components/CreateReportEventPicker/CreateReportEventPicker";
import CreateReportWorkspace from "./components/CreateReportWorkspace/CreateReportWorkspace";
import { useFinishedEvents } from "@/features/reports/hooks/useFinishedEvents";
import styles from "./CreateReportPage.module.scss";

const CreateReportPage: React.FC = () => {
  const finished = useFinishedEvents();
  const [selected, setSelected] = useState<MyEventItem | null>(null);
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

  const eventQuery = useGetEventById(selected?.id);

  const reset = () => {
    setSelected(null);
    setPreset((current) => ({ version: current.version + 1 }));
  };

  const renderBody = () => {
    if (!selected) {
      return (
        <div className={styles.picker}>
          <CreateReportEventPicker
            events={finished.events}
            isLoading={finished.isLoading}
            isError={finished.isError}
            onSelect={setSelected}
          />
        </div>
      );
    }

    if (eventQuery.isError) {
      return (
        <EmptyStateFallback
          icon={<LuCalendarX />}
          title="Não foi possível abrir este evento."
          description="Verifique sua conexão ou escolha outro evento."
          size="small"
          variant="minimal"
          cta={
            <Button scheme="primary" variant="outline" onClick={reset}>
              Escolher outro evento
            </Button>
          }
        />
      );
    }

    if (!eventQuery.data) {
      return (
        <div className={styles.loading} role="status" aria-live="polite">
          <BaseLoader size={36} color="#999" />
        </div>
      );
    }

    return (
      <CreateReportWorkspace
        key={`${selected.id}-${preset.version}`}
        eventItem={selected}
        event={eventQuery.data}
        preset={preset.template}
        onChangeEvent={reset}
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
