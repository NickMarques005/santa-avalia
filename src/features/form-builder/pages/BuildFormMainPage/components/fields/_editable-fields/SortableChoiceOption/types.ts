import { BuilderChoiceOptionProps, ChoiceOptionType } from "../BuilderChoiceOption/types";

export interface SortableChoiceOptionProps extends BuilderChoiceOptionProps {
  sortableId: string;
  optionType?: ChoiceOptionType;
}