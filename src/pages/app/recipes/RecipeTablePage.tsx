import type { ColumnDefType, RowActionType, FilterValueType, SearchTableFilterType } from 'src/components/common/table/types';

import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useTheme, Container } from '@mui/material';

import useConfirm from 'src/hooks/use-dialog';

import api from 'src/api';
import { useTranslate } from 'src/locales';
import { useAuthStore } from 'src/store/authStore';
import { getDateTimeString } from 'src/utilities/datetimeUtils';

import { TableFilterType } from 'src/components/common/table/types';
import ServerSideTable from 'src/components/common/table/ServerSideTable';
import { RecipeCmpType } from 'src/types/recipes';

export default function RecipeTablePage() {
  const { t } = useTranslate();
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  //const [filtersVal, setFiltersVal] = useState<Record<string, string[]>>({});
  const [filtersVal, setFiltersVal] = useState<Record<string, FilterValueType>>({});
  const [selected, setSelected] = useState<unknown[]>([]);
  const [distinctValues, setDistinctValues] = useState<Record<string, string[]>>({
    companyAgencyName: [],
    role: [],
  });

  const filters: SearchTableFilterType[] = [
    {
      id: 'search',
      type: TableFilterType.SEARCH,
    } as SearchTableFilterType,
  ];

  const onFilterChanged = (id: string, value: FilterValueType) => {
    setFiltersVal((prev) => ({ ...prev, [id]: value }));
  };

  // const handleClick = () => {
  //   navigate(urlUtils.app.addAppUser());
  // };

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const tableColumns: ColumnDefType<RecipeCmpType>[] = [
    /* {
      id: "id",
      label: t("ID"),
      render: (row) => row.id,
    }, */
    {
      id: 'recipeName',
      label: t('Nome ricetta'),
      render: (row) => row.title,
    },
    {
      id: 'createdAt',
      label: t('Creato il'),
      render: (row) => getDateTimeString(row.createdAt),
    },
    {
      id: 'user',
      label: t('Da'),
      render: (row) => row.author?.name || '',
    },
  ];

  const [getConfirmation, ConfirmationCmp] = useConfirm(t('Attenzione'), t('Continua'));

  const getActions = (row: RecipeCmpType) => {
    const a: RowActionType<RecipeCmpType>[] = [];

    // a.push({
    //   label: t("Modifica"),
    //   onClick: (row) => {
    //     navigate(urlUtils.app.editAppUser(row.id));
    //   },
    // });
    //
    // a.push({
    //   label: t("Elimina"),
    //   sx: {
    //     color: theme.palette.error.main,
    //   },
    //   onClick: (row) => {
    //     getConfirmation(t("L'operazioone è irreversibile. Continuare?")).then(
    //       (res) => {
    //         if (res == true) {
    //           api.appUser.del(row.id).finally(() => {
    //             refreshTableData();
    //           });
    //         }
    //       }
    //     );
    //   },
    // });

    return a;
  };

  return (
    <Container>
      {ConfirmationCmp}
      <ServerSideTable
        ref={tableRef}
        actions={getActions}
        columns={tableColumns}
        fetchApi={api.recipes.get}
        filters={filters}
        filtersVal={filtersVal}
        hideColumnHeaders={false}
        onFilterChanged={onFilterChanged}
        selectable={false}
        selected={selected}
        onSelectedRowsChanged={setSelected}
      />
      {/* <Button variant="contained" color="primary" onClick={handleClick}>
        {t("Nuovo")}
      </Button> */}
    </Container>
  );
}
