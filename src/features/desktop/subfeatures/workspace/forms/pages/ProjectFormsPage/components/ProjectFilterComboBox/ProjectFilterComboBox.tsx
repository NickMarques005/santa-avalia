import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import { ComboBoxOption } from "@/shared/types/components/dropdown.types";
import { ProjectFilterComboBoxProps } from "./types";
import styles from "./ProjectFilterComboBox.module.scss";

const ProjectFilterComboBox: React.FC<ProjectFilterComboBoxProps> = ({
  projects,
  selectedProjectIds,
  onChange,
  style,
}) => {
  const options: ComboBoxOption[] = projects.map((project) => ({
    label: project.name,
    value: project.id,
  }));

  return (
    <div className={styles.projectFilterWrapper}>
      <ComboBox
        options={options}
        placeholder="Filtrar por projeto"
        initialSelected={selectedProjectIds}
        allowMultiple
        onSearch={() => {}}
        onChange={onChange}
        style={style}
      />
    </div>
  );
};

export default ProjectFilterComboBox;
