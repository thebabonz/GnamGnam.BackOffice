import {
  IconButton,
  TableBody,
  Table as MuiTable,
  Tabs,
  Tab,
  TableContainer,
  Tooltip,
  alpha,
  Stack,
  Card,
} from '@mui/material';
import Icon from '../Icon';
import Scrollbar from '../Scrollbar';
import TableSelectedAction from './TableSelectedAction';
import TableHeadCustom from './TableHeadCustom';
import TableEmptyRows from './TableEmptyRows';
import TablePaginationCustom from './TablePaginationCustom';
import TableNoData from './TableNoData';
import { emptyRows } from './utils';
import {
  BaseFilterValueType,
  BaseTableFilterType,
  ColumnDefType,
  RowActionType,
  SearchableSelectPropsType,
  SortType,
  TabTableFilterType,
  TableFilterType,
} from './types';
import TableRow from './TableRow';
import { useMemo, useState } from 'react';
import TableTabFilter from './filters/TableTabFilter';
import LoadingCmp from '../LoadingCmp';
import TableSearchFilter from './filters/TableSearchFilter';
import TableSearchableSelect from './TableSearchableSelect';
import TableLoading from './TableLoading';

type PropsType<T> = {
  columns: ColumnDefType<T>[];
  rows: T[];
  rowIdKey?: string;
  actions?: RowActionType<T>[] | ((row: T) => RowActionType<T>[]);
  loading?: boolean;
  showDenseToggle?: boolean;
  dense?: boolean;
  expandable?: boolean;
  onChangeDense: (newVal: boolean) => void;
  order?: SortType;
  orderBy?: string | undefined;
  onSort?: (id: string) => void;
  page: number;
  totalCount: number;
  rowsPerPage?: number;
  onPageChange: (page: number) => void;
  onChangeRowsPerPage: (rowsPerPage: number) => void;
  selectable?: boolean;
  selected?: unknown[];
  onSelectedRowsChanged?: (selected: unknown[]) => void;
  filters?: BaseTableFilterType[];
  filtersVal?: Record<string, BaseFilterValueType>;
  onFilterChanged?: (id: string, values: BaseFilterValueType) => void;
  hideColumnHeaders?: boolean;
  searchableSelect?: SearchableSelectPropsType<T>;
};

export default function Table<T>({
  columns,
  rows,
  rowIdKey = 'id',
  actions = [],
  loading = false,
  page,
  totalCount,
  rowsPerPage = 5,
  onPageChange,
  onChangeRowsPerPage,
  order,
  orderBy,
  onSort,
  showDenseToggle = false,
  dense = false,
  expandable = false,
  onChangeDense,
  selectable = false,
  selected = [],
  onSelectedRowsChanged,
  filters,
  filtersVal,
  onFilterChanged,
  hideColumnHeaders = false,
  searchableSelect,
}: PropsType<T>) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const denseHeight = dense ? 56 : 56 + 20;

  /* const canReset =
    !!filters.name || filters.status !== 'all' || (!!filters.startDate && !!filters.endDate);

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length; */
  const canReset = false;

  const getRowKey = (r: T) => (r != null ? (r as any)[rowIdKey] : undefined);

  const tabFilter = useMemo(() => {
    return filters?.find((o) => o.type === TableFilterType.TAB) as TabTableFilterType | undefined;
  }, [filters]);
  const otherFilters = useMemo(() => {
    return filters?.filter((o) => o.type !== TableFilterType.TAB);
  }, [filters]);

  const onSelectRow = (id: unknown) => {
    if (onSelectedRowsChanged != null) {
      const tmp = [...selected];
      const idx = tmp.indexOf(id);
      if (idx == -1) {
        tmp.push(id);
      } else {
        tmp.splice(idx, 1);
      }
      onSelectedRowsChanged(tmp);
    }
  };
  const onSelectAllRows = (checked: boolean, newSelecteds: unknown[]) => {
    if (onSelectedRowsChanged != null) {
      const tmp = [...selected];
      if (checked) {
        newSelecteds.forEach((id) => {
          const idx = tmp.indexOf(id);
          if (idx == -1) {
            tmp.push(id);
          }
        });
      } else {
        newSelecteds.forEach((id) => {
          const idx = tmp.indexOf(id);
          if (idx > -1) {
            tmp.splice(idx, 1);
          }
        });
      }
      onSelectedRowsChanged(tmp);
    }
  };

  const notFound = useMemo(() => {
    return (
      filtersVal != null && Object.keys(filtersVal).filter((k) => filtersVal[k] != null).length > 0
    );
  }, [filtersVal]);

  return (
    <Card>
      {/* <CardHeader title={title} subheader={subheader} sx={{ mb: 3 }} /> */}

      {tabFilter && (
        <TableTabFilter
          selectedVal={filtersVal?.[tabFilter.id]}
          tabs={tabFilter.values}
          onChange={(val) => onFilterChanged?.(tabFilter.id, val)}
        />
      )}

      {otherFilters != null && otherFilters.length > 0 && (
        <Stack
          spacing={2}
          alignItems={{ xs: 'flex-end', md: 'center' }}
          direction={{
            xs: 'column',
            md: 'row',
          }}
          sx={{
            p: 2.5,
            // pr: { xs: 2.5, md: 1 },
          }}>
          {otherFilters.map((f) => {
            return (
              <TableSearchFilter
                key={`search-filter-${f.id}`}
                selectedVal={filtersVal?.[f.id]}
                onChange={(val) => onFilterChanged?.(f.id, val)}
              />
            );
          })}
        </Stack>
      )}

      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        {selectable && (
          <TableSelectedAction
            dense={dense}
            numSelected={selected.length}
            rowCount={totalCount}
            onSelectAllRows={(checked) =>
              onSelectAllRows?.(
                checked,
                rows.map((row) => getRowKey(row)),
              )
            }
            action={
              <Tooltip title='Delete'>
                <IconButton color='primary' onClick={() => setShowConfirmDialog(true)}>
                  <Icon icon='solar:trash-bin-trash-bold' />
                </IconButton>
              </Tooltip>
            }
          />
        )}

        <Scrollbar>
          <MuiTable size={dense ? 'small' : 'medium'} /* sx={{ minWidth: 960 }} */>
            {(selectable || !hideColumnHeaders) && (
              <TableHeadCustom
                order={order}
                orderBy={orderBy}
                columns={columns}
                rowCount={totalCount}
                numSelected={selected.length}
                onSort={onSort}
                selectable={selectable}
                onSelectAllRows={(checked) =>
                  onSelectAllRows?.(
                    checked,
                    rows.map((row) => getRowKey(row)),
                  )
                }
              />
            )}

            <TableBody>
              {loading ? (
                <TableLoading />
              ) : rows.length > 0 ? (
                rows.map((row) => (
                  <TableRow
                    key={(row as any)[rowIdKey]}
                    rowKey={(row as any)[rowIdKey]}
                    columns={columns}
                    row={row}
                    actions={actions}
                    expandable={expandable}
                    selectable={selectable}
                    selected={selected.includes(getRowKey(row))}
                    onSelectRow={() =>
                      onSelectRow != null ? onSelectRow(getRowKey(row)) : undefined
                    }
                    // onDeleteRow={() => handleDeleteRow(row.id)}
                    // onViewRow={() => handleViewRow(row.id)}
                  />
                ))
              ) : (
                <>
                  <TableEmptyRows
                    height={denseHeight}
                    emptyRows={emptyRows(page, rowsPerPage, totalCount)}
                  />

                  <TableNoData notFound={notFound} />
                </>
              )}

              {searchableSelect != null &&
                (searchableSelect.enabled == null || searchableSelect.enabled) && (
                  <TableSearchableSelect rowIdKey={rowIdKey} {...searchableSelect} />
                )}
            </TableBody>
          </MuiTable>
        </Scrollbar>
      </TableContainer>

      <TablePaginationCustom
        count={totalCount}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(e, p) => onPageChange(p)}
        onRowsPerPageChange={(e) => onChangeRowsPerPage(Number(e.target.value))}
        //
        showDenseToggle={showDenseToggle}
        dense={dense}
        onChangeDense={() => onChangeDense(!dense)}
      />
    </Card>
  );
}
