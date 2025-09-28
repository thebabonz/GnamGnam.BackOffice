import { Button, Container, useTheme } from "@mui/material";
import api from "api";
import ServerSideTable from "components/common/table/ServerSideTable";
import {
  ColumnDefType,
  FilterValueType,
  RowActionType,
  SearchTableFilterType,
  TableFilterType,
} from "components/common/table/types";
import useConfirm from "hooks/use-dialog";
import { useTranslate } from "locales";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "store/authStore";
import { Paginated } from "types/common";
import { AppUserCmp } from "types/user";
import urlUtils from "utilities/urlUtils";

export default () => {
  const { t } = useTranslate();
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  //const [filtersVal, setFiltersVal] = useState<Record<string, string[]>>({});
  const [filtersVal, setFiltersVal] = useState<Record<string, FilterValueType>>(
    {}
  );
  const [selected, setSelected] = useState<unknown[]>([]);
  const [distinctValues, setDistinctValues] = useState<
    Record<string, string[]>
  >({
    companyAgencyName: [],
    role: [],
  });

  const updateDistinctValues = (data: AppUserCmp[]) => {
    setDistinctValues((prev) => ({
      ...prev, // Keep previous values (including companies
    }));
  };

  const filters: SearchTableFilterType[] = [
    {
      id: "search",
      type: TableFilterType.SEARCH,
    } as SearchTableFilterType,
  ];

  const onFilterChanged = (id: string, value: FilterValueType) => {
    setFiltersVal((prev) => ({ ...prev, [id]: value }));
  };

  // Wrap the fetch API to intercept the response
  const wrappedFetchApi = async (
    params: any
  ): Promise<Paginated<AppUserCmp>> => {
    // Transform params if needed
    const apiParams = {
      ...params,
      companyAgencyIds: params.companyAgencyIds, // This will be the array of company IDs
    };

    const response = await api.appUser.get(apiParams);
    updateDistinctValues(response.content);
    return response;
  };

  const handleClick = () => {
    navigate(urlUtils.app.appUsers.add());
  };

  const tableRef = useRef<any>(null);
  const refreshTableData = () => tableRef.current?.refreshDataFromScratch();

  const tableColumns: ColumnDefType<AppUserCmp>[] = [
    {
      id: "name",
      label: t("Nome"),
      render: (row) => row.name,
    },
    {
      id: "surname",
      label: t("Cognome"),
      render: (row) => row.surname,
    },
    {
      id: "email",
      label: t("Email"),
      render: (row) => row.email,
    },
  ];

  const [getConfirmation, ConfirmationCmp] = useConfirm(
    t("Attenzione"),
    t("Continua")
  );

  const getActions = (row: AppUserCmp) => {
    const a: RowActionType<AppUserCmp>[] = [];

    // if (permissions.appUsers.edit(user, row)) {
    a.push({
      label: t("Modifica"),
      onClick: (row) => {
        navigate(urlUtils.app.appUsers.edit(row.id));
      },
    });
    // }

    // if (permissions.appUsers.delete(user, row)) {
    a.push({
      label: t("Elimina"),
      sx: {
        color: theme.palette.error.main,
      },
      onClick: (row) => {
        getConfirmation(t("L'operazioone è irreversibile. Continuare?")).then(
          (res) => {
            if (res == true) {
              api.appUser.del(row.id).finally(() => {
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
        fetchApi={wrappedFetchApi}
        filters={filters}
        filtersVal={filtersVal}
        hideColumnHeaders={false}
        onFilterChanged={onFilterChanged}
        selectable={false}
        selected={selected}
        onSelectedRowsChanged={setSelected}
      />
      {/* <PermissionCmp permitted={permissions.appUsers.create(user)}> */}
      <Button variant="contained" color="primary" onClick={handleClick}>
        {t("Nuovo")}
      </Button>
      {/* </PermissionCmp> */}
    </Container>
  );
};
