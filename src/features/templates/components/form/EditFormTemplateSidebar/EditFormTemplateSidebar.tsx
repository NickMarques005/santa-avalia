import React from "react";
import EditFormTemplateSidebarContent from "./EditFormTemplateSidebarContent";
import { EditFormTemplateSidebarProps } from "./types";

const EditFormTemplateSidebar: React.FC<EditFormTemplateSidebarProps> = ({
  open,
  onClose,
  template,
}) => {
  return (
    <>
      {template && (
        <EditFormTemplateSidebarContent
          key={template.id}
          template={template}
          isOpen={open}
          onClose={onClose}
        />
      )}
    </>
  );
};

export default EditFormTemplateSidebar;
