import { Button, Container, useTheme } from "@mui/material";
import api from "api";
import ServerSideTable from "components/common/table/ServerSideTable";
import {
  BaseTableFilterType,
  ColumnDefType,
  RowActionType,
  TabTableFilterType,
  TableFilterType,
} from "components/common/table/types";
import useConfirm from "hooks/use-dialog";
import { t } from "i18next";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "store/authStore";
import { useToastStore } from "store/toastStore";
import { BoUserCmp } from "types/user";
import urlUtils from "utilities/urlUtils";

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

  const tableColumns: ColumnDefType<BoUserCmp>[] = [
    {
      id: "email",
      label: t("Email"),
      render: (row) => row.email,
    },
    {
      id: "role",
      label: t("Ruolo"),
      render: (row) => (row.role ? row.role : ""),
    },
  ];

  const filters: BaseTableFilterType[] = [
    {
      id: "type",
      type: TableFilterType.TAB,
      values: [],
    } as TabTableFilterType,
  ];

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const [getConfirmation, ConfirmationCmp] = useConfirm(
    t("Attenzione"),
    t("Continua")
  );

  const getActions = (row: BoUserCmp) => {
    const a: RowActionType<BoUserCmp>[] = [];

    // if (permissions.boUsers.edit(user, row)) {
    a.push({
      label: t("Modifica"),
      onClick: (row) => navigate(urlUtils.app.boUsers.edit(row.id)),
    });
    // }

    // if (permissions.boUsers.delete(user, row) && user?.id != row.id) {
    a.push({
      label: t("Elimina"),
      sx: {
        color: theme.palette.error.main,
      },
      onClick: (row) => {
        getConfirmation(t("L'operazione è irriversibile. Continuare?")).then(
          (res) => {
            if (res == true) {
              api.boUser.del(row.id).finally(() => {
                refreshTableData();
              });
            }
          }
        );
      },
    });
    // }

    return a;
  };

  return (
    <Container>
      {ConfirmationCmp}
      <ServerSideTable
        ref={tableRef}
        actions={getActions}
        columns={tableColumns}
        fetchApi={api.boUser.get}
        filters={filters}
        filtersVal={filtersVal}
        hideColumnHeaders={false}
        onFilterChanged={onFilterChanged}
        selectable={false}
        selected={selected}
        onSelectedRowsChanged={setSelected}
      />
      <>
        {/* <PermissionCmp permitted={permissions.boUsers.create(user)}>
        {USER_ROLES_ARRAY.indexOf(user?.role ?? UserRoleEnum.USER) > 0 && ( */}
        <Button variant="contained" color="primary" onClick={handleClick}>
          {t("Nuovo")}
        </Button>
        {/* )}
       </PermissionCmp> */}
      </>
    </Container>
  );
};
