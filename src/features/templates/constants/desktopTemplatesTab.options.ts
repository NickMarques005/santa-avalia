import { TabOption } from "@/shared/types/components/tab.types";
import images from "@/shared/utils/ui/images/images";
export type TemplatesTabType = "forms" | "disciplines" | "reports";

export const TEMPLATES_TAB_TYPES: TemplatesTabType[] = [
  "disciplines",
  "forms",
  "reports",
];

export const desktopTemplatesTabOptions: TabOption<TemplatesTabType>[] = [{
  label: "Formulários",
  value: "forms",
  illustration: images.template_images.templates_page_form_card_illustration
}, {
  label: "Disciplinas",
  value: "disciplines",
  illustration: images.template_images.templates_page_discipline_card_illustration
}, {
  label: "Relatórios",
  value: "reports",
  illustration: images.template_images.templates_page_report_card_illustration
}];