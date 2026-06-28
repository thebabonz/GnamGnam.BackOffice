import type { BoUserCmpType } from 'src/types/boUsers';
import type { ColumnDefType, RowActionType, TabTableFilterType, BaseTableFilterType } from 'src/components/common/table/types';

import { t } from 'i18next';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, useTheme } from 'src/design';

import useConfirm from 'src/hooks/use-dialog';

import api from 'src/api';
import { Stack } from 'src/design';
import urlUtils from 'src/utilities/urlUtils';
import { LangDictionaryEnum } from 'src/locales';
import { useAuthStore } from 'src/store/authStore';
import { useToastStore } from 'src/store/toastStore';
import { permissions } from 'src/utilities/permissionUtils';

import PermissionCmp from 'src/components/PermissionCmp';
import PageContainer from 'src/components/PageContainer';
import { TableFilterType } from 'src/components/common/table/types';
import ServerSideTable from 'src/components/common/table/ServerSideTable';

import { BoUserRoleEnum, BO_USER_ROLES_NUM, BO_USER_ROLES_LABELS } from 'src/types/boUsers';

export default () => {
  const { user } = useAuthStore();
  const { error: toastError } = useToastStore();
  const theme = useTheme();
  //const [forceFetchData, setForceFetchData] = useState<boolean>(false);
  const [filtersVal, setFiltersVal] = useState<Record<string, unknown[]>>({});
  const [selected, setSelected] = useState<unknown[]>([]);
  //const [userDeleteRequest, setitemDeleteRequest] = useState<string | undefined>();
  //const onDeleteRequest = (id: string) => {
  //  setUserDeleteRequest(id);
  //};

  const navigate = useNavigate();

  const onFilterChanged = (id: string, value: unknown[]) => {
    setFiltersVal((prev) => ({ ...prev, [id]: value }));
  };

  const handleClick = () => {
    navigate(urlUtils.app.boUsers.add());
  };

  const tableColumns: ColumnDefType<BoUserCmpType>[] = [
    {
      id: 'email',
      label: t(LangDictionaryEnum.BO_USER_FIELD_EMAIL),
      render: (row) => row.email,
    },
    {
      id: 'role',
      label: t(LangDictionaryEnum.BO_USER_FIELD_ROLE),
      render: (row) => (row.role ? t(BO_USER_ROLES_LABELS[row.role]) : ''),
    },
  ];

  const filters: BaseTableFilterType[] = [
    {
      id: 'type',
      type: TableFilterType.TAB,
      values: [],
    } as TabTableFilterType,
  ];

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const [getConfirmation, ConfirmationCmp] = useConfirm(t(LangDictionaryEnum.DIALOG_CONFIRM_ATTENTION), t(LangDictionaryEnum.DIALOG_CONFIRM_CONTINUE));

  const getActions = (row: BoUserCmpType) => {
    const a: RowActionType<BoUserCmpType>[] = [];

    if (permissions.boUsers.edit(user, row)) {
      a.push({
        label: t(LangDictionaryEnum.BO_USER_EDIT_BUTTON),
        onClick: (r) => navigate(urlUtils.app.boUsers.edit(r.id)),
      });
    }

    if (permissions.boUsers.delete(user, row) && user?.id != row.id) {
      a.push({
        label: t(LangDictionaryEnum.BO_USER_DELETE_BUTTON),
        sx: {
          color: theme.palette.error.main,
        },
        onClick: (r) => {
          getConfirmation(t(LangDictionaryEnum.IRREVERSIBLE_OPERATION_DIALOGUE)).then((res) => {
            if (res == true) {
              api.boUsers.del(r.id).finally(() => {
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
          fetchApi={api.boUsers.get}
          filters={filters}
          filtersVal={filtersVal}
          hideColumnHeaders={false}
          onFilterChanged={onFilterChanged}
          selectable={false}
          selected={selected}
          onSelectedRowsChanged={setSelected}
        />
        <Stack flexDirection="row" justifyContent="flex-end">
          <PermissionCmp permitted={permissions.boUsers.create(user)}>
            {BO_USER_ROLES_NUM[user!.role] > BO_USER_ROLES_NUM[BoUserRoleEnum.USER] && (
              <Button variant="contained" color="primary" onClick={handleClick}>
                {t(LangDictionaryEnum.BO_USER_NEW_BUTTON)}
              </Button>
            )}
          </PermissionCmp>
        </Stack>
      </Stack>
    </PageContainer>
  );
};
