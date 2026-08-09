import { useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./DisciplineTemplatesPage.module.scss";
import { mockTemplateDisciplines } from "@/shared/mocks/templateDisciplinesMockData";
import DisciplineTemplatesToolbar from "./components/DisciplineTemplatesToolbar";
import DisciplineTemplateTable from "./components/DisciplineTemplateTable/DisciplineTemplateTable";
import { getDisciplineTemplateColumns } from "./components/DisciplineTemplateTableColumns/DisciplineTemplateTableColumns";
import { useDisciplineTemplateControls } from "./hooks/useDisciplineTemplateControls";
import { useDisciplineTemplateActions } from "./hooks/useDisciplineTemplateActions";
import { useUser } from "@/app/contexts/global/user/UserContext";

const DisciplineTemplatesPage = () => {
  const { user } = useUser();
  const { items, sort, ownership } = useDisciplineTemplateControls({
    items: mockTemplateDisciplines,
    userId: user?.id,
  });
  const { handleMenuAction } = useDisciplineTemplateActions();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const columns = getDisciplineTemplateColumns({
    onMenuAction: handleMenuAction,
  });

  return (
    <div className={styles.pageContainer}>
      <DisciplineTemplatesToolbar sort={sort} ownership={ownership} />

      <DisciplineTemplateTable
        columns={columns}
        items={items}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
    </div>
  );
};

export default DisciplineTemplatesPage;
