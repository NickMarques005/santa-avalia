export interface FormAssignmentPairRowProps {
  // Índice do par na lista de pendentes — usado só para compor o título
  // local "Vínculo Form × Projeto N" (não é persistido, nem parte da
  // tipagem do vínculo).
  index: number;
  projectName: string;
  formTitle: string;
  onConfigure: () => void;
  onRemove: () => void;
}
