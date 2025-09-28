import { Container, useTheme } from "@mui/material";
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
import {
  RecipeExtractorErrorEnum,
  RecipeExtractorErrorLabel,
  RecipeExtractTaskCmpVM,
  RecipeExtractTaskStatusEnum,
  RecipeExtractTaskStatusLabel,
} from "types/recipeExtractTasks";
import { getDateTimeString } from "utilities/funcUtils";

export default function RecipeExtractTaskTablePage() {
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

  const filters: SearchTableFilterType[] = [
    {
      id: "search",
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

  const tableColumns: ColumnDefType<RecipeExtractTaskCmpVM>[] = [
    /* {
      id: "id",
      label: t("ID"),
      render: (row) => row.id,
    }, */
    {
      id: "createdAt",
      label: t("Creato il"),
      render: (row) => getDateTimeString(row.createdAt),
    },
    {
      id: "user",
      label: t("Da"),
      render: (row) => row.author.name,
    },
    {
      id: "status",
      label: t("Stato"),
      render: (row) =>
        RecipeExtractTaskStatusLabel[
          row.status ?? RecipeExtractTaskStatusEnum.UNKNOWN
        ],
    },
    {
      id: "error",
      label: t("Errore"),
      render: (row) =>
        RecipeExtractorErrorLabel[
          row.error ?? RecipeExtractorErrorEnum.INVALID_ERROR
        ],
    },
  ];

  const [getConfirmation, ConfirmationCmp] = useConfirm(
    t("Attenzione"),
    t("Continua")
  );

  const getActions = (row: RecipeExtractTaskCmpVM) => {
    const a: RowActionType<RecipeExtractTaskCmpVM>[] = [];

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
        fetchApi={api.recipeExtractTasks.get}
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
