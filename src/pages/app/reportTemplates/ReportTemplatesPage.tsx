import { Button, Container, useTheme } from "@mui/material";
import api from "api";
import ConfirmDialog from "components/common/dialogs/ConfirmDialog";
import ServerSideTable from "components/common/table/ServerSideTable";
import {
  BaseTableFilterType,
  ColumnDefType,
  RowActionType,
  TabTableFilterType,
  TableFilterType,
} from "components/common/table/types";
import { useTranslate } from "locales";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "store/authStore";
import { TEMPLATE_TYPE_OPTIONS_ARRAY, TemplateCmpType } from "types/template";
import urlUtils from "utilities/urlUtils";

export default () => {
  const { t } = useTranslate();
  const theme = useTheme();
  const { user } = useAuthStore();
  //const [forceFetchData, setForceFetchData] = useState<boolean>(false);
  const [filtersVal, setFiltersVal] = useState<Record<string, unknown[]>>({});
  const [selected, setSelected] = useState<unknown[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] =
    useState<TemplateCmpType | null>(null);

  const navigate = useNavigate();

  const onFilterChanged = (id: string, value: unknown[]) => {
    setFiltersVal((prev) => ({ ...prev, [id]: value }));
  };

  const handleClick = () => {
    navigate(urlUtils.app.templates.add());
  };

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const handleDeleteConfirm = () => {
    if (templateToDelete) {
      api.template
        .remove(templateToDelete.id)
        .then(() => {
          refreshTableData();
          setDeleteDialogOpen(false);
          setTemplateToDelete(null);
        })
        .catch((error) => {
          console.error("Error deleting template:", error);
          // Optionally show error message
        });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setTemplateToDelete(null);
  };
  const handleDeleteClick = (row: TemplateCmpType) => {
    setTemplateToDelete(row);
    setDeleteDialogOpen(true);
  };

  const tableColumns: ColumnDefType<TemplateCmpType>[] = [
    {
      id: "type",
      label: t("Tipo"),
      render: (row) => {
        const typeOption = TEMPLATE_TYPE_OPTIONS_ARRAY.find(
          (opt) => opt.key === row.type
        );
        return typeOption ? t(typeOption.value) : row.type;
      },
    },
  ];

  const getActions = (row: TemplateCmpType) => {
    const a: RowActionType<TemplateCmpType>[] = [];

    a.push({
      label: t("Modifica"),
      onClick: (row) => {
        navigate(urlUtils.app.templates.edit(row.id));
      },
    });

    a.push({
      label: t("Elimina"),
      sx: {
        color: theme.palette.error.main,
      },
      onClick: (row) => handleDeleteClick(row),
    });

    return a;
  };

  const filters: BaseTableFilterType[] = [
    {
      id: "type",
      type: TableFilterType.TAB,
      values: [],
    } as TabTableFilterType,
  ];

  return (
    <Container>
      <ServerSideTable
        ref={tableRef}
        actions={getActions}
        columns={tableColumns}
        fetchApi={api.template.get}
        filters={filters}
        filtersVal={filtersVal}
        hideColumnHeaders={false}
        onFilterChanged={onFilterChanged}
        selectable={false}
        selected={selected}
        onSelectedRowsChanged={setSelected}
      />
      <Button variant="contained" color="primary" onClick={handleClick}>
        {t("Nuovo")}
      </Button>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        title={t("Attenzione")}
        content={t("Sei sicuro di voler eliminare il template?")}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteConfirm}
          >
            {t("Elimina")}
          </Button>
        }
      />
    </Container>
  );
};
