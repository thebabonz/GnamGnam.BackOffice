import type { TemplateCmpType } from 'src/types/template';
import type { ColumnDefType, RowActionType, TabTableFilterType, BaseTableFilterType } from 'src/components/common/table/types';

import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from 'src/api';
import { useTranslate } from 'src/locales';
import urlUtils from 'src/utilities/urlUtils';
import { useAuthStore } from 'src/store/authStore';
import { Button, useTheme, Container } from 'src/design';

import { TableFilterType } from 'src/components/common/table/types';
import ConfirmDialog from 'src/components/common/dialogs/ConfirmDialog';
import ServerSideTable from 'src/components/common/table/ServerSideTable';

import { TEMPLATE_TYPE_OPTIONS_ARRAY } from 'src/types/template';

export default () => {
  const { t } = useTranslate();
  const theme = useTheme();
  const { user } = useAuthStore();
  //const [forceFetchData, setForceFetchData] = useState<boolean>(false);
  const [filtersVal, setFiltersVal] = useState<Record<string, unknown[]>>({});
  const [selected, setSelected] = useState<unknown[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<TemplateCmpType | null>(null);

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
      api.templates
        .remove(templateToDelete.id)
        .then(() => {
          refreshTableData();
          setDeleteDialogOpen(false);
          setTemplateToDelete(null);
        })
        .catch((error) => {
          console.error('Error deleting template:', error);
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
      id: 'type',
      label: t('Tipo'),
      render: (row) => {
        const typeOption = TEMPLATE_TYPE_OPTIONS_ARRAY.find((opt) => opt.key === row.type);
        return typeOption ? t(typeOption.value) : row.type;
      },
    },
  ];

  const getActions = (row: TemplateCmpType) => {
    const a: RowActionType<TemplateCmpType>[] = [];

    a.push({
      label: t('Modifica'),
      onClick: (r) => {
        navigate(urlUtils.app.templates.edit(r.id));
      },
    });

    a.push({
      label: t('Elimina'),
      sx: {
        color: theme.palette.error.main,
      },
      onClick: (r) => handleDeleteClick(r),
    });

    return a;
  };

  const filters: BaseTableFilterType[] = [
    {
      id: 'type',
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
        fetchApi={api.templates.get}
        filters={filters}
        filtersVal={filtersVal}
        hideColumnHeaders={false}
        onFilterChanged={onFilterChanged}
        selectable={false}
        selected={selected}
        onSelectedRowsChanged={setSelected}
      />
      <Button variant="contained" color="primary" onClick={handleClick}>
        {t('Nuovo')}
      </Button>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        title={t('Attenzione')}
        content={t('Sei sicuro di voler eliminare il template?')}
        action={
          <Button variant="contained" color="error" onClick={handleDeleteConfirm}>
            {t('Elimina')}
          </Button>
        }
      />
    </Container>
  );
};
