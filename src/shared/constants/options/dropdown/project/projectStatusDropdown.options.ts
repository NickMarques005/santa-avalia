import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { ProjectStatus } from "@/shared/types/features/project/project.types";
import { FaCircleCheck, FaFile, FaList, FaSquareXmark } from "react-icons/fa6";
import { TbPresentationFilled } from "react-icons/tb";

export type ProjectStatusDropdownOption = "all" | ProjectStatus;

export const projectStatusDropdownOptions: SelectDropdownOption<ProjectStatusDropdownOption>[] =
  [
    {
      value: "all",
      label: "Todos os status",
      icon: FaList,
    },
    {
      value: "draft",
      label: "Rascunho",
      icon: FaFile,
    },
    {
      value: "submitted",
      label: "Submetido",
      icon: FaCircleCheck,
    },
    {
      value: "presented",
      label: "Apresentado",
      icon: TbPresentationFilled,
    },
    {
      value: "not_presented",
      label: "Não Apresentado",
      icon: FaSquareXmark,
    },
  ];
