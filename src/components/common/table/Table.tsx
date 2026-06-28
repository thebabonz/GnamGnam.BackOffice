import type { SortType, ColumnDefType, RowActionType, TabTableFilterType, BaseFilterValueType, BaseTableFilterType, SearchableSelectPropsType } from './types';

import { useMemo, useState } from 'react';

import { Card, Stack, TableBody, TableContainer, Table as MuiTable } from 'src/design';

import { Scrollbar } from 'src/design';

import TableRow from './TableRow';
import { emptyRows } from './utils';
import TableNoData from './TableNoData';
import TableLoading from './TableLoading';
import { TableFilterType } from './types';
import TableEmptyRows from './TableEmptyRows';
import TableHeadCustom from './TableHeadCustom';
import TableTabFilter from './filters/TableTabFilter';
import TableSelectedAction from './TableSelectedAction';
import TablePaginationCustom from './TablePaginationCustom';
import TableSearchFilter from './filters/TableSearchFilter';
import TableSearchableSelect from './TableSearchableSelect';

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
  rowDisabled?: (row: T) => boolean;
  hideSelectedLabel?: boolean;
  selectable?: boolean;
  selected?: unknown[] | ((row: T) => boolean);
  onSelectedRowsChanged?: (selected: unknown[], selectedRows: T[]) => void;
  canSelectRow?: (selected: unknown, selectedRow: T, newVal: boolean) => boolean;
  multirowsActions?: RowActionType<T[]>[] | ((selectedRows: T[]) => RowActionType<T[]>[]);
  filters?: BaseTableFilterType[];
  filtersVal?: Record<string, BaseFilterValueType>;
  onFilterChanged?: (id: string, values: BaseFilterValueType) => void;
  hideColumnHeaders?: boolean;
  searchableSelect?: SearchableSelectPropsType<T>;
  noPagination?: boolean;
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
  rowDisabled,
  order,
  orderBy,
  onSort,
  showDenseToggle = false,
  dense = false,
  expandable = false,
  onChangeDense,
  selectable = false,
  hideSelectedLabel = false,
  selected = [],
  onSelectedRowsChanged,
  canSelectRow,
  multirowsActions,
  filters,
  filtersVal,
  onFilterChanged,
  hideColumnHeaders = false,
  searchableSelect,
  noPagination = false,
}: PropsType<T>) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const denseHeight = dense ? 56 : 56 + 20;

  /* const canReset =
    !!filters.name || filters.status !== 'all' || (!!filters.startDate && !!filters.endDate);

  const notFound = (!dataFiltered.length && canReset) || !dataFiltered.length; */
  const canReset = false;

  const getRowKey = (r: T) => (r != null ? (r as any)[rowIdKey] : undefined);

  const tabFilter = useMemo(() => filters?.find((o) => o.type === TableFilterType.TAB) as TabTableFilterType | undefined, [filters]);
  const otherFilters = useMemo(() => filters?.filter((o) => o.type !== TableFilterType.TAB), [filters]);

  const selectedArray = useMemo(() => (Array.isArray(selected) ? selected : rows.filter(selected).map(getRowKey)), [selected]);

  const rowDisabledArray = useMemo(() => (rowDisabled != null ? rows.filter(rowDisabled).map(getRowKey) : []), [rowDisabled]);

  const onSelectRow = (id: unknown) => {
    if (onSelectedRowsChanged != null) {
      const tmp = [...selectedArray];
      const idx = tmp.indexOf(id);

      let willBeChecked = false;
      if (idx == -1) {
        tmp.push(id);
        willBeChecked = true;
      } else {
        tmp.splice(idx, 1);
      }

      if (canSelectRow != null) {
        const row = rows.find((r) => (r as any)[rowIdKey] === id);
        if (row != null) {
          if (canSelectRow(id, row, willBeChecked)) {
            onSelectedRowsChanged(
              tmp,
              rows.filter((o) => tmp.includes(getRowKey(o)))
            );
          }
        }
      } else {
        onSelectedRowsChanged(
          tmp,
          rows.filter((o) => tmp.includes(getRowKey(o)))
        );
      }
    }
  };
  const onSelectAllRows = (checked: boolean, newSelecteds: unknown[]) => {
    if (onSelectedRowsChanged != null) {
      const tmp = [...selectedArray];
      if (checked) {
        newSelecteds.forEach((id) => {
          const idx = tmp.indexOf(id);
          if (idx == -1) {
            let pushSelect = true;
            if (canSelectRow != null) {
              pushSelect = false;
              const row = rows.find((r) => (r as any)[rowIdKey] === id);
              if (row != null) {
                if (canSelectRow(id, row, true)) {
                  pushSelect = true;
                }
              }
            }
            if (pushSelect) {
              tmp.push(id);
            }
          }
        });
      } else {
        newSelecteds.forEach((id) => {
          const idx = tmp.indexOf(id);
          if (idx > -1) {
            let spliceSelect = true;
            if (canSelectRow != null) {
              spliceSelect = false;
              const row = rows.find((r) => (r as any)[rowIdKey] === id);
              if (row != null) {
                if (canSelectRow(id, row, false)) {
                  spliceSelect = true;
                }
              }
            }

            if (spliceSelect) {
              tmp.splice(idx, 1);
            }
          }
        });
      }
      onSelectedRowsChanged(
        tmp,
        rows.filter((o) => tmp.includes(getRowKey(o)))
      );
    }
  };

  const notFound = useMemo(() => filtersVal != null && Object.keys(filtersVal).filter((k) => filtersVal[k] != null).length > 0, [filtersVal]);

  return (
    <Card>
      {/* <CardHeader title={title} subheader={subheader} sx={{ mb: 3 }} /> */}

      {tabFilter && (
        <TableTabFilter selectedVal={filtersVal?.[tabFilter.id]} tabs={tabFilter.values} onChange={(val) => onFilterChanged?.(tabFilter.id, val)} />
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
          }}
        >
          {otherFilters.map((f) => (
            <TableSearchFilter key={`search-filter-${f.id}`} selectedVal={filtersVal?.[f.id]} onChange={(val) => onFilterChanged?.(f.id, val)} />
          ))}
        </Stack>
      )}

      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        {selectable && (
          <TableSelectedAction<T>
            dense={dense}
            numSelected={selectedArray.length}
            selected={selectedArray}
            rowCount={totalCount}
            hideLabel={hideSelectedLabel}
            onSelectAllRows={(checked) =>
              onSelectAllRows?.(
                checked,
                rows.map((row) => getRowKey(row))
              )
            }
            actions={multirowsActions}
            // action={
            //   <Tooltip title='Delete'>
            //     <IconButton color='primary' onClick={() => setShowConfirmDialog(true)}>
            //       <Icon icon='solar:trash-bin-trash-bold' />
            //     </IconButton>
            //   </Tooltip>
            // }
          />
        )}

        <Scrollbar>
          <MuiTable
            size={dense ? 'small' : 'medium'}
            /* sx={{ minWidth: 960 }} */
          >
            {(selectable || !hideColumnHeaders) && (
              <TableHeadCustom
                order={order}
                orderBy={orderBy}
                columns={columns}
                rowCount={totalCount}
                numSelected={selectedArray.length}
                onSort={onSort}
                selectable={selectable}
                onSelectAllRows={(checked) =>
                  onSelectAllRows?.(
                    checked,
                    rows.map((row) => getRowKey(row))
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
                    disabled={rowDisabledArray.includes(getRowKey(row))}
                    selected={selectedArray.includes(getRowKey(row))}
                    onSelectRow={() => (onSelectRow != null ? onSelectRow(getRowKey(row)) : undefined)}
                    // onDeleteRow={() => handleDeleteRow(row.id)}
                    // onViewRow={() => handleViewRow(row.id)}
                  />
                ))
              ) : (
                <>
                  <TableEmptyRows height={denseHeight} emptyRows={emptyRows(page, rowsPerPage, totalCount)} />

                  <TableNoData notFound={notFound} />
                </>
              )}

              {searchableSelect != null && (searchableSelect.enabled == null || searchableSelect.enabled) && (
                <TableSearchableSelect rowIdKey={rowIdKey} {...searchableSelect} />
              )}
            </TableBody>
          </MuiTable>
        </Scrollbar>
      </TableContainer>

      <TablePaginationCustom
        noPagination={noPagination}
        count={totalCount}
        page={noPagination ? 0 : page}
        rowsPerPage={noPagination ? totalCount : rowsPerPage}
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
