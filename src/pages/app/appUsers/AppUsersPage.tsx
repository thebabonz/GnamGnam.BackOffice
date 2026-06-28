import type { ColumnDefType, RowActionType, FilterValueType, ColumnTableFilterType, SearchTableFilterType } from 'src/components/common/table/types';

import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useConfirm from 'src/hooks/use-dialog';

import api from 'src/api';
import urlUtils from 'src/utilities/urlUtils';
import { useAuthStore } from 'src/store/authStore';
import { Stack, Button, useTheme } from 'src/design';
import { permissions } from 'src/utilities/permissionUtils';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import PermissionCmp from 'src/components/PermissionCmp';
import PageContainer from 'src/components/PageContainer';
import { TableFilterType } from 'src/components/common/table/types';
import ServerSideTable from 'src/components/common/table/ServerSideTable';

import { type AppUserCmpType } from 'src/types/appUsers';

export default () => {
  const { t } = useTranslate();
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  //const [filtersVal, setFiltersVal] = useState<Record<string, string[]>>({});
  const [filtersVal, setFiltersVal] = useState<Record<string, FilterValueType>>({});
  const [selected, setSelected] = useState<unknown[]>([]);

  const filters: (SearchTableFilterType | ColumnTableFilterType)[] = [
    {
      id: 'search',
      type: TableFilterType.SEARCH,
    } as SearchTableFilterType,
  ];

  const onFilterChanged = (id: string, value: FilterValueType) => {
    if (id === 'role' && Array.isArray(value)) {
      setFiltersVal((prev) => ({
        ...prev,
        role: value.length > 0 ? value : null,
      }));
    } else {
      setFiltersVal((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleClick = () => {
    navigate(urlUtils.app.appUsers.add());
  };

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const tableColumns: ColumnDefType<AppUserCmpType>[] = [
    {
      id: 'name',
      label: t(LangDictionaryEnum.APP_USER_ENTITY_TABLE_NAME),
      render: (row) => row.name,
    },
    // {
    //   id: 'surname',
    //   label: t(LangDictionaryEnum.APP_USER_ENTITY_TABLE_SURNAME),
    //   render: (row) => row.surname,
    // },
    {
      id: 'email',
      label: t(LangDictionaryEnum.APP_USER_ENTITY_TABLE_EMAIL),
      render: (row) => row.email,
    },
    // {
    //   id: 'role',
    //   label: t(LangDictionaryEnum.APP_USER_ENTITY_TABLE_ROLE),
    //   render: (row) => APP_USER_ROLES_LABELS[row.role],
    //   // filterable: true,
    //   // filterValues: distinctValues.role,
    // },
  ];

  const [getConfirmation, ConfirmationCmp] = useConfirm(t(LangDictionaryEnum.DIALOG_CONFIRM_ATTENTION), t(LangDictionaryEnum.DIALOG_CONFIRM_CONTINUE));

  const getActions = (row: AppUserCmpType) => {
    const a: RowActionType<AppUserCmpType>[] = [];

    if (permissions.appUsers.edit(user, row)) {
      a.push({
        label: t(LangDictionaryEnum.APP_USER_EDIT_BUTTON),
        onClick: (r) => {
          navigate(urlUtils.app.appUsers.edit(r.id));
        },
      });
    }

    if (permissions.appUsers.delete(user, row)) {
      a.push({
        label: t(LangDictionaryEnum.APP_USER_DELETE_BUTTON),
        sx: {
          color: theme.palette.error.main,
        },
        onClick: (r) => {
          getConfirmation(t(LangDictionaryEnum.IRREVERSIBLE_OPERATION_DIALOGUE)).then((res) => {
            if (res == true) {
              api.appUsers.del(r.id).finally(() => {
                refreshTableData();
              });
            }
          });
        },
      });
    }

    return a;
  };

  return (
    <PageContainer>
      {ConfirmationCmp}
      <Stack gap={2}>
        <ServerSideTable
          ref={tableRef}
          actions={getActions}
          columns={tableColumns}
          fetchApi={api.appUsers.get}
          filters={filters}
          filtersVal={filtersVal}
          hideColumnHeaders={false}
          onFilterChanged={onFilterChanged}
          selectable={false}
          selected={selected}
          onSelectedRowsChanged={setSelected}
        />
        <Stack flexDirection="row" justifyContent="flex-end">
          <PermissionCmp permitted={permissions.appUsers.create(user)}>
            <Button variant="contained" color="primary" onClick={handleClick}>
              {t(LangDictionaryEnum.APP_USER_NEW_BUTTON)}
            </Button>
          </PermissionCmp>
        </Stack>
      </Stack>
    </PageContainer>
  );
};
