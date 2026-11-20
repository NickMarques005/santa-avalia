import { IconType } from "react-icons";
import { FormStatus } from "@/features/form/types/form.types";
 
// Direção só decide a seta (↑/↓); "tone" decide a cor — as duas coisas são
// independentes de propósito. "Bounce rate subiu" é ↑ mas é ruim (negative);
// "rascunhos em aberto caiu" é ↓ e é bom (positive). Derivar cor da direção
// erraria metade dos casos, então cada card declara o próprio tone.
export interface FormBuilderStatTrend {
  direction: "up" | "down";
  tone: "positive" | "negative";
  label: string;
}
 
export type FormBuilderStatTone = "red" | "violet" | "amber" | "blue";
 
// Um item de stat já pronto pra renderizar — o que o FormBuilderStatCard
// recebe. Formatar valor/label/trend a partir do dado cru vira
// responsabilidade de quem monta esse array (banner ou helper), não do
// card em si.
export interface FormBuilderStatCardData {
  icon: IconType;
  tone: FormBuilderStatTone;
  value: string;
  valueLabel: string;
  title: string;
  description: string;
  trend?: FormBuilderStatTrend;
}
 
// Stats do banner — contagens globais, não listas. "Construindo agora" é
// derivado de presença de socket (form:join/form:leave, ver
// CurrentFormStructure/useFormBuilderStats) — forms distintos com o Builder
// aberto agora, qualquer usuário; os outros dois são contagens simples.
// Trends são opcionais — nem toda métrica tem uma comparação temporal que
// faça sentido mostrar.
export interface FormBuilderBannerStats {
  buildingNowCount: number;
  buildingNowTrend?: FormBuilderStatTrend;
 
  openDraftsCount: number;
  openDraftsTrend?: FormBuilderStatTrend;
 
  popularTemplatesThisWeekCount: number;
  popularTemplatesTrend?: FormBuilderStatTrend;
}
 
// Item da seção "Continuando de onde você parou" — rascunhos DO PRÓPRIO
// usuário, ordenados por atividade recente. Não é FormOverviewItem: aqui
// só interessa o suficiente pra decidir se continua editando, não o card
// completo de gestão (status de publicação, projeto vinculado etc. viram
// irrelevantes na landing de construção).
export interface FormBuilderDraftItem {
  id: string;
  title: string;
  status: FormStatus;
  updatedAt: string;
  sectionsCount: number;
  fieldCount: number;
  formSnapshotUrl?: string;
  /** Publicado com revisão aberta — entra na lista como rascunho a retomar. */
  inRevision: boolean;
}